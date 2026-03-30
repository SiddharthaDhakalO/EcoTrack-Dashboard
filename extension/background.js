const TRACKED_SERVICES = [
  { name: 'YouTube', match: 'youtube.com', type: 'Streaming' },
  { name: 'Netflix', match: 'netflix.com', type: 'Streaming' },
  { name: 'Spotify', match: 'open.spotify.com', type: 'Music' },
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

// Store completed activity in chrome.storage for dashboard to pick up
async function storeActivity(activity) {
    const result = await chrome.storage.local.get(['ext-activities']);
    const existing = result['ext-activities'] || [];
    existing.push(activity);
    await chrome.storage.local.set({ 'ext-activities': existing });
    console.log(`💾 Stored in chrome.storage (${existing.length} total pending)`);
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

// ========== SESSION MANAGEMENT ==========

async function getActiveUserId() {
    const result = await chrome.storage.local.get("current_eco_user");
    return result.current_eco_user ? result.current_eco_user.id : null;
}

// End current tracking session and log the activity
async function endSession() {
    const userId = await getActiveUserId();

    if (!userId) {
        console.warn("⚠️ No user logged in. Tracking paused.");
        await clearSessionState();
        return;
    }

    const state = await getSessionState();

    if (state.startTime && state.currentService) {
        const endTime = Date.now();
        const durationMinutes = (endTime - state.startTime) / 1000 / 60;

        console.log(`⏱️ Raw duration for ${state.currentService.name}: ${durationMinutes.toFixed(4)} minutes`);

        if (durationMinutes >= 0.05) { // Log if spent more than 3 seconds
            const duration = parseFloat(durationMinutes.toFixed(2));
            const carbonProduced = calculateCarbon(state.currentService.type, duration);

            const finalActivity = {
                userId: userId,
                type: state.currentService.type,
                serviceName: state.currentService.name,
                duration: duration,
                carbonProduced: carbonProduced,
                timestamp: new Date().toISOString(),
                source: 'extension'
            };

            console.log(`✅ Logged: ${state.currentService.name} | ${duration}m | ${carbonProduced} kg CO₂e`);

            // 1. Store in chrome.storage (persists even if dashboard is closed)
            await storeActivity(finalActivity);

            // 2. Broadcast to dashboard for real-time updates
            broadcastToDashboard(finalActivity);
        } else {
            console.log(`⏭️ Skipping ${state.currentService.name} - too short (${durationMinutes.toFixed(4)}m)`);
        }
    }

    await clearSessionState();
}

// Start a new tracking session
async function startSession(url, tabId) {
    const service = TRACKED_SERVICES.find(s => url.includes(s.match));
    if (service) {
        await setSessionState(Date.now(), service, tabId);
        console.log(`🚀 Tracking started: ${service.name} (${service.type})`);
    }
}

// ========== MESSAGE LISTENER (from content script / dashboard) ==========

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.source === 'ecotrack-dashboard') {
        if (message.type === 'USER_LOGIN') {
            chrome.storage.local.set({ "current_eco_user": message.data }, () => {
                console.log("✅ User logged in (synced to extension):", message.data.email);
            });
        } else if (message.type === 'USER_LOGOUT') {
            chrome.storage.local.remove("current_eco_user", () => {
                console.log("✅ User logged out (cleared from extension)");
            });
        }
    }
    return true;
});

// ========== EVENT LISTENERS ==========

// 1. Tab switches
chrome.tabs.onActivated.addListener(async (activeInfo) => {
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
        if (state.currentTabId === tabId || !state.currentService) {
            await endSession();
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
chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'keepAlive') {
        getSessionState().then(state => {
            if (state.startTime && state.currentService) {
                const elapsed = ((Date.now() - state.startTime) / 1000 / 60).toFixed(1);
                console.log(`🔄 Still tracking: ${state.currentService.name} (${elapsed}m elapsed)`);
            }
        });
    }
});

console.log("🌱 EcoTrack Extension loaded - tracking digital carbon footprint");
