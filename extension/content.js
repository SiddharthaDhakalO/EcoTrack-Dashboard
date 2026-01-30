// Content script - bridges extension background and webpage
// This script runs in the context of web pages and can communicate with both
// the extension background script and the webpage's JavaScript

console.log('🔌 EcoTrack content script loaded');

// Listen for messages from the extension background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('📨 Content script received from background:', message);

  if (message.type === 'NEW_ACTIVITY') {
    // Forward the message to the webpage using window.postMessage
    // This crosses the extension/webpage boundary
    window.postMessage({
      source: 'ecotrack-extension',
      type: 'NEW_ACTIVITY',
      data: message.data
    }, '*');

    console.log('✅ Message forwarded to webpage');
  }

  return true;
});

// Listen for messages from the webpage
window.addEventListener('message', (event) => {
  // Only accept messages from the same window
  if (event.source !== window) return;

  // Only process messages from our dashboard
  if (event.data.source === 'ecotrack-dashboard') {
    console.log('📨 Content script received from dashboard:', event.data);

    // Forward to extension background if needed
    chrome.runtime.sendMessage(event.data, (response) => {
      console.log('✅ Message forwarded to extension background');
    });
  }
});

console.log('✅ EcoTrack content script ready');
