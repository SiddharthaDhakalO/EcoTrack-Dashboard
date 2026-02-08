const TRACKED_SERVICES = [
  { name: 'YouTube', match: 'youtube.com', type: 'Streaming' },
  { name: 'Netflix', match: 'netflix.com', type: 'Streaming' },
  { name: 'Spotify', match: 'spotify.com', type: 'Music' },
  { name: 'Gmail', match: 'mail.google.com', type: 'Email' },
  { name: 'WhatsApp', match: 'web.whatsapp.com', type: 'Communication' },
  { name: 'Google Search', match: 'google.com/search', type: 'Browsing' }
];

let startTime = null;
let currentService = null;
let currentTabId = null;

// Helper to sync to Database
async function syncToDatabase(activityData) {
    const API_URL = "http://localhost:5046/api/activities";
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(activityData)
        });
        if (response.ok) {
            console.log("✅ Synced to SQL Server");
        } else {
            console.error("❌ Sync failed - Status:", response.status);
        }
    } catch (err) {
        console.error("❌ Sync failed", err);
    }
}

// Helper to broadcast activity to dashboard (localhost tabs)
function broadcastToDashboard(activity) {
    chrome.tabs.query({}, (tabs) => {
        tabs.forEach((tab) => {
            if (tab.url && (tab.url.includes('localhost:5173') || tab.url.includes('localhost:5174'))) {
                chrome.tabs.sendMessage(tab.id, {
                    type: "NEW_ACTIVITY",
                    data: activity
                }).catch(() => {
                    // Ignore errors for tabs without content script
                });
            }
        });
    });
}

// Logic to end a session and calculate duration
async function endSession() {
    if (startTime && currentService) {
        const endTime = Date.now();
        const durationMinutes = (endTime - startTime) / 1000 / 60;

        if (durationMinutes > 0.05) { // Log if spent more than 3 seconds
            const finalActivity = {
                userId: "demo-user-123", // Replace with real ID later
                type: currentService.type,
                serviceName: currentService.name,
                duration: parseFloat(durationMinutes.toFixed(2)),
                timestamp: new Date().toISOString(),
                source: 'extension'
            };

            console.log(`⏱️ Ending session for ${currentService.name}. Duration: ${durationMinutes.toFixed(2)}m`);

            // Sync to database
            await syncToDatabase(finalActivity);

            // Broadcast to dashboard for real-time updates
            broadcastToDashboard(finalActivity);
        }
    }
    startTime = null;
    currentService = null;
}

// Logic to start a new tracking session
function startSession(url, tabId) {
    const service = TRACKED_SERVICES.find(s => url.includes(s.match));
    if (service) {
        currentService = service;
        startTime = Date.now();
        currentTabId = tabId;
        console.log(`🚀 Starting session for ${service.name}`);
    }
}

// 1. Listen for Tab Switches
chrome.tabs.onActivated.addListener(async (activeInfo) => {
    await endSession();
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) startSession(tab.url, activeInfo.tabId);
});

// 2. Listen for URL changes in the SAME tab
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.url) {
        await endSession();
        startSession(changeInfo.url, tabId);
    }
});

// 3. Listen for Window/Tab closure
chrome.tabs.onRemoved.addListener(async (tabId) => {
    if (tabId === currentTabId) {
        await endSession();
    }
});