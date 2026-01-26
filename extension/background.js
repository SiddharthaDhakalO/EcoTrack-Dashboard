const TRACKED_SERVICES = [
  { name: 'YouTube', match: 'youtube.com', type: 'Streaming' },
  { name: 'Netflix', match: 'netflix.com', type: 'Streaming' },
  { name: 'Spotify', match: 'spotify.com', type: 'Music' },
  { name: 'Gmail', match: 'mail.google.com', type: 'Email' },
  { name: 'WhatsApp', match: 'web.whatsapp.com', type: 'Communication' },
  { name: 'Google Search', match: 'google.com/search', type: 'Browsing' }
];

function broadcastToDashboard(activity) {
  // Send to any active tabs running our EcoTrack Dashboard
  chrome.runtime.sendMessage({
    type: "NEW_ACTIVITY",
    data: activity
  });
}

chrome.webNavigation.onCompleted.addListener((details) => {
  if (details.frameId === 0) {
    const service = TRACKED_SERVICES.find(s => details.url.includes(s.match));
    if (service) {
      const activity = {
        id: Date.now(),
        type: service.type,
        serviceName: service.name,
        carbonProduced: 0, // We will calculate this in the engine
        timestamp: new Date().toISOString()
      };

      // Save to storage
      chrome.storage.local.get(['ext-activities'], (result) => {
        const list = result['ext-activities'] || [];
        list.push(activity);
        chrome.storage.local.set({ 'ext-activities': list });
        
        // NEW: Tell the dashboard immediately
        broadcastToDashboard(activity);
      });
    }
  }
});