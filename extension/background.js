const TRACKED_SERVICES = [
  { name: 'YouTube', match: 'youtube.com', type: 'Streaming' },
  { name: 'Netflix', match: 'netflix.com', type: 'Streaming' },
  { name: 'Spotify', match: 'spotify.com', type: 'Music' },
  { name: 'Gmail', match: 'mail.google.com', type: 'Email' },
  { name: 'WhatsApp', match: 'web.whatsapp.com', type: 'Communication' },
  { name: 'Google Search', match: 'google.com/search', type: 'Browsing' }
];

function broadcastToDashboard(activity) {
  // Send to all tabs running on localhost (the dashboard)
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach((tab) => {
      // Only send to localhost tabs (where dashboard is running)
      if (tab.url && (tab.url.includes('localhost') || tab.url.includes('127.0.0.1'))) {
        chrome.tabs.sendMessage(tab.id, {
          type: "NEW_ACTIVITY",
          data: activity
        }).catch(() => {
          // Ignore errors if content script not loaded yet
          console.log('Could not send to tab', tab.id);
        });
      }
    });
  });

  console.log('📤 Broadcast activity to dashboard tabs:', activity);
}

chrome.webNavigation.onCompleted.addListener((details) => {
  if (details.frameId === 0) {
    const service = TRACKED_SERVICES.find(s => details.url.includes(s.match));
    if (service) {
      console.log('🎯 Service detected:', service.name, 'on', details.url);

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
        chrome.storage.local.set({ 'ext-activities': list }, () => {
          console.log('💾 Activity saved to storage:', activity);
          console.log('📊 Total activities in storage:', list.length + 1);
        });

        // Tell the dashboard immediately
        broadcastToDashboard(activity);
      });
    }
  }
});