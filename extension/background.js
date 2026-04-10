const TRACKED_SERVICES = [
  { name: 'YouTube', match: 'youtube.com', type: 'Streaming' },
  { name: 'Netflix', match: 'netflix.com', type: 'Streaming' },
  { name: 'Spotify', match: 'spotify.com', type: 'Music' },
  { name: 'Gmail', match: 'mail.google.com', type: 'Email' },
  { name: 'WhatsApp', match: 'web.whatsapp.com', type: 'Communication' },
  { name: 'Google Search', match: 'google.com/search', type: 'Browsing' }
];

// Carbon emission rates (kg CO2e per minute) - must match frontend carbonEngine
const CARBON_RATES = {
  'Streaming': 0.013,
  'Music': 0.002,
  'Email': 0.001,
  'Communication': 0.0012,
  'Browsing': 0.002
};

// ========== PERSISTENT STATE (survives service worker restarts) ==========
// In Manifest V3, service workers can be terminated after ~30s of inactivity.
// We use chrome.storage.local to persist tracking state.

async function getSessionState() {
    const result = await chrome.storage.local.get(['eco_startTime', 'eco_currentService', 'eco_currentTabId']);
    return {
        startTime: result.eco_startTime || null,
        currentService: result.eco_currentService || null,
        currentTabId: result.eco_currentTabId || null
    };
}

async function setSessionState(startTime, currentService, currentTabId) {
    await chrome.storage.local.set({
        eco_startTime: startTime,
        eco_currentService: currentService,
        eco_currentTabId: currentTabId
    });
}

async function clearSessionState() {
    await chrome.storage.local.set({
        eco_startTime: null,
        eco_currentService: null,
        eco_currentTabId: null
    });
}

// ========== HELPERS ==========

// Calculate carbon produced based on activity type and duration
function calculateCarbon(type, durationMinutes) {
    const rate = CARBON_RATES[type] || 0.0002;
    return parseFloat((rate * durationMinutes).toFixed(6));
}

// Step A: Buffer activity locally even without userId (waiting room for unsigned data)
async function bufferActivity(activity) {
    const result = await chrome.storage.local.get(['ext-pending-activities']);
    const buffered = result['ext-pending-activities'] || [];
    const timestampedActivity = {
        ...activity,
        bufferedAt: Date.now()  // Track when it was buffered locally
    };
    buffered.push(timestampedActivity);
    await chrome.storage.local.set({ 'ext-pending-activities': buffered });
    console.log(`⏳ Buffered activity (${buffered.length} pending). User ID: ${activity.userId || 'none'}`);
}

// Store completed activity in chrome.storage for immediate dashboard updates
async function storeActivity(activity) {
    // Always buffer the activity (Step A)
    await bufferActivity(activity);

    // Always keep a local copy for popup/dashboard visibility.
    const result = await chrome.storage.local.get(['ext-activities']);
    const existing = result['ext-activities'] || [];
    existing.push({ ...activity, synced: Boolean(activity.userId) });
    await chrome.storage.local.set({ 'ext-activities': existing });

    if (activity.userId) {
        console.log(`💾 Stored for real-time sync (${existing.length} local activities)`);
    } else {
        console.log(`💾 Stored locally while logged out (${existing.length} local activities)`);
    }
}

// Broadcast activity to dashboard tabs for real-time updates
function broadcastToDashboard(activity) {
    chrome.tabs.query({}, (tabs) => {
        tabs.forEach((tab) => {
            if (tab.url && (tab.url.includes('localhost:5173') || tab.url.includes('localhost:5174'))) {
                chrome.tabs.sendMessage(tab.id, {
                    type: "NEW_ACTIVITY",
                    data: activity
                }).catch(() => {});
            }
        });
    });
}

// Step C: Silent Sync - flush buffered activities to API when user is identified
async function syncBufferedActivities(userId, token) {
    const result = await chrome.storage.local.get(['ext-pending-activities']);
    const buffered = result['ext-pending-activities'] || [];

    if (buffered.length === 0) {
        console.log("✅ Buffer is empty - nothing to sync");
        return;
    }

    console.log(`🔄 Syncing ${buffered.length} buffered activities to API...`);

    try {
        // Assign userId to all buffered activities that don't have one
        const activitiesToSync = buffered.map(activity => ({
            ...activity,
            userId: activity.userId || userId,
            // Remove the local buffering timestamp before sending to API
            bufferedAt: undefined
        }));

        // POST to the C# API
        const response = await fetch('http://localhost:5046/api/activities/bulk', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ activities: activitiesToSync })
        });

        if (!response.ok) {
            throw new Error(`API responded with status ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log(`✅ Successfully synced ${buffered.length} activities. API response:`, data);

        // Clear the buffer after successful sync
        await chrome.storage.local.set({ 'ext-pending-activities': [] });
        console.log("🧹 Buffer cleared successfully");
    } catch (error) {
        console.error("❌ Sync failed:", error.message);
        console.log("⚠️ Will retry on next login or manual trigger");
    }
}

// ========== SESSION MANAGEMENT ==========

async function getActiveUserId() {
    const result = await chrome.storage.local.get("current_eco_user");
    return result.current_eco_user ? result.current_eco_user.id : null;
}

// End current tracking session and log the activity
async function endSession() {
    const userId = await getActiveUserId();
    const state = await getSessionState();

    if (!state.startTime || !state.currentService) {
        await clearSessionState();
        return;
    }

    const endTime = Date.now();
    const durationMinutes = (endTime - state.startTime) / 1000 / 60;

    console.log(`⏱️ Raw duration for ${state.currentService.name}: ${durationMinutes.toFixed(4)} minutes`);

    if (durationMinutes >= 0.05) { // Log if spent more than 3 seconds
        const duration = parseFloat(durationMinutes.toFixed(2));
        const carbonProduced = calculateCarbon(state.currentService.type, duration);

        const finalActivity = {
            userId: userId || null,
            type: state.currentService.type,
            serviceName: state.currentService.name,
            duration: duration,
            carbonProduced: carbonProduced,
            timestamp: new Date().toISOString(),
            source: 'extension'
        };

        if (userId) {
            console.log(`✅ Logged for user ${userId}: ${state.currentService.name} | ${duration}m | ${carbonProduced} kg CO₂e`);
        } else {
            console.warn(`⚠️ Logged activity while logged out: ${state.currentService.name} | ${duration}m | ${carbonProduced} kg CO₂e`);
        }

        // 1. Store in chrome.storage (persists even if dashboard is closed)
        await storeActivity(finalActivity);

        // 2. Broadcast to dashboard for real-time updates only if user is logged in
        if (userId) {
            broadcastToDashboard(finalActivity);
        }
    } else {
        console.log(`⏭️ Skipping ${state.currentService.name} - too short (${durationMinutes.toFixed(4)}m)`);
    }

    await clearSessionState();
}

// Start a new tracking session
async function startSession(url, tabId) {
    const service = TRACKED_SERVICES.find(s => url.includes(s.match));
    if (!service) return;

    const state = await getSessionState();
    if (state.currentTabId === tabId && state.currentService?.name === service.name) {
        // Already tracking the same service in the same tab; ignore reloads or redundant updates
        return;
    }

    await setSessionState(Date.now(), service, tabId);
    console.log(`🚀 Tracking started: ${service.name} (${service.type})`);
}

// ========== MESSAGE LISTENER (from content script /dashboard) ==========


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.source === 'ecotrack-dashboard') {
        if (message.type === 'USER_LOGIN') {
            // Step B: Authentication Handshake
            const { userId, token, email } = message.data;
            chrome.storage.local.set({ 
                "current_eco_user": { id: userId, email, token } 
            }, () => {
                console.log("✅ User logged in (synced to extension):", email);
                // Step C: Trigger silent sync of buffered activities
                syncBufferedActivities(userId, token);
            });
        } else if (message.type === 'USER_LOGOUT') {
            chrome.storage.local.remove("current_eco_user", () => {
                console.log("✅ User logged out (cleared from extension)");
                // Note: Buffered activities remain in storage for next login
            });
        } else if (message.type === 'MANUAL_SYNC') {
            // Allow dashboard to trigger sync manually if needed
            const { userId, token } = message.data;
            console.log("🔔 Manual sync requested from dashboard");
            syncBufferedActivities(userId, token);
        }
    }
    return true;
});

// ========== EVENT LISTENERS ==========

// 1. Tab switches
chrome.tabs.onActivated.addListener(async (activeInfo) => {
    const state = await getSessionState();
    if (state.currentTabId === activeInfo.tabId) {
        return;
    }

    await endSession();
    try {
        const tab = await chrome.tabs.get(activeInfo.tabId);
        if (tab.url) await startSession(tab.url, activeInfo.tabId);
    } catch (err) {
        console.log("Tab not found:", err.message);
    }
});

// 2. URL changes within the same tab
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.url) {
        const state = await getSessionState();
        const service = TRACKED_SERVICES.find(s => changeInfo.url.includes(s.match));

        if (state.currentTabId === tabId && state.currentService && service && state.currentService.name === service.name) {
            return;
        }

        await endSession();
        if (service) {
            await startSession(changeInfo.url, tabId);
        }
    }
});

// 3. Tab closed
chrome.tabs.onRemoved.addListener(async (tabId) => {
    const state = await getSessionState();
    if (tabId === state.currentTabId) {
        await endSession();
    }
});

// 4. Keep-alive alarm to prevent service worker from sleeping during active tracking
chrome.alarms.create('keepAlive', { periodInMinutes: 0.5 });
chrome.alarms.create('periodicSync', { periodInMinutes: 5 }); // Sync buffered activities every 5 minutes

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'keepAlive') {
        getSessionState().then(state => {
            if (state.startTime && state.currentService) {
                const elapsed = ((Date.now() - state.startTime) / 1000 / 60).toFixed(1);
                console.log(`🔄 Still tracking: ${state.currentService.name} (${elapsed}m elapsed)`);
            }
        });
    } else if (alarm.name === 'periodicSync') {
        // Periodically attempt to sync if user is logged in
        chrome.storage.local.get(['current_eco_user'], (result) => {
            if (result.current_eco_user) {
                const { id: userId, token } = result.current_eco_user;
                chrome.storage.local.get(['ext-pending-activities'], (storageResult) => {
                    const buffered = storageResult['ext-pending-activities'] || [];
                    if (buffered.length > 0) {
                        console.log(`🔄 Periodic sync triggered (${buffered.length} pending activities)`);
                        syncBufferedActivities(userId, token);
                    }
                });
            }
        });
    }
});

console.log("🌱 EcoTrack Extension loaded - tracking digital carbon footprint");
