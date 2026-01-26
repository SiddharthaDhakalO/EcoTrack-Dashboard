# 🔌 Extension Testing Guide

## Quick Start

### Step 1: Install the Extension
1. Open Google Chrome
2. Navigate to `chrome://extensions/`
3. Toggle **"Developer mode"** ON (top-right corner)
4. Click **"Load unpacked"**
5. Select the `extension/` folder from this project
6. You should see "EcoTrack Tracker" appear in your extensions list

### Step 2: Start the Dashboard
```bash
npm run dev
```

### Step 3: Access Extension Monitor
1. Open the dashboard in Chrome (usually `http://localhost:5173`)
2. Click on **"🔌 Extension"** in the navigation bar
3. You should see "✅ Extension Connected" message

### Step 4: Test Extension Tracking
Visit any of these websites:
- 📺 **YouTube** - https://youtube.com
- 🎬 **Netflix** - https://netflix.com
- 🎵 **Spotify** - https://spotify.com
- 📧 **Gmail** - https://mail.google.com
- 💬 **WhatsApp Web** - https://web.whatsapp.com
- 🔍 **Google Search** - https://google.com/search?q=test

### Step 5: Check Extension Monitor
1. Return to the Extension tab in your dashboard
2. The page auto-refreshes every 3 seconds
3. You should see tracked activities appear in the table
4. Click **"⬇️ Sync to Dashboard"** to merge them with manual logs

## Troubleshooting

### ⚠️ "Extension Not Detected" Error

**Possible Causes:**
1. Extension not installed
2. Extension disabled
3. Dashboard not running in Chrome

**Solutions:**
- Verify extension is loaded at `chrome://extensions/`
- Ensure "EcoTrack Tracker" toggle is ON (blue)
- Make sure you're using Chrome, not Firefox/Edge/Safari
- Try refreshing the dashboard page

### 🔍 Extension Installed but Not Tracking

**Check Extension Background Script:**
1. Go to `chrome://extensions/`
2. Find "EcoTrack Tracker"
3. Click **"service worker"** under "Inspect views"
4. This opens DevTools for the extension
5. Visit a tracked website and check the Console for logs

**Expected Console Output:**
```
Service detected: YouTube
Activity logged: {id: ..., type: "Streaming", serviceName: "YouTube", ...}
```

### 📊 No Activities Showing in Extension Monitor

**Debug Steps:**
1. Open the Extension Monitor page
2. Scroll down and expand **"🔧 Debug Info"**
3. Check the debug information:
   - **Chrome API Available:** Should be "Yes"
   - **Chrome Storage Available:** Should be "Yes"
   - **Raw Data Count:** Should show number > 0 after visiting sites
   - **Raw Data:** Should show JSON array of activities

**If Raw Data is empty:**
- The extension isn't tracking (see above troubleshooting)
- Or data was already synced to dashboard

**If Raw Data exists but table is empty:**
- This is a rendering issue - check browser console for errors

## Features of Extension Monitor

### Real-time Monitoring
- Auto-refreshes every 3 seconds
- Shows all activities stored in extension storage
- Displays service name, type, timestamp, and emissions

### Sync to Dashboard
- Merges extension activities with manual logs
- Clears extension storage after sync
- Activities appear on Dashboard and History pages
- Tagged with 🔌 "Auto" badge

### Clear Extension Data
- Removes all extension-tracked activities
- Does NOT affect manually logged activities
- Useful for testing or clearing temporary data

### Debug Information
- Shows Chrome API availability
- Displays raw storage data
- Helps diagnose connection issues

## Data Flow Diagram

```
User visits YouTube
       ↓
Extension detects → Stores in chrome.storage.local
       ↓
Extension Monitor polls every 3s → Displays in table
       ↓
User clicks "Sync to Dashboard"
       ↓
Data merged with localStorage → Shows in Dashboard/History
       ↓
Extension storage cleared
```

## Testing Checklist

- [ ] Extension installed and enabled
- [ ] Extension Monitor shows "Connected" status
- [ ] Visiting YouTube adds Streaming activity
- [ ] Visiting Spotify adds Music activity
- [ ] Visiting Gmail adds Email activity
- [ ] Activities show in Extension Monitor table
- [ ] "Sync to Dashboard" merges activities
- [ ] Synced activities appear on Dashboard
- [ ] Activities have 🔌 "Auto" badge
- [ ] "Clear Extension Data" removes extension activities only

## Advanced Testing

### Test Extension Popup
1. Click the EcoTrack extension icon in Chrome toolbar
2. Should show a popup with activity summary
3. (Currently shows basic HTML - can be enhanced)

### Test Real-time Updates (Optional Enhancement)
Currently the dashboard polls extension storage. For instant updates:
- Extension sends message: `chrome.runtime.sendMessage()`
- Dashboard listens: `chrome.runtime.onMessage.addListener()`
- This is already implemented in EcoContext.tsx

### Test Cross-tab Sync
1. Open dashboard in Tab 1
2. Open dashboard in Tab 2
3. Visit YouTube
4. Both tabs should sync (via polling)

## Common Issues

### Extension icon not showing
- Extension might not have an icon configured
- Check `manifest.json` for `icons` field

### Activities duplicating
- Don't sync the same activities twice
- Use "Clear Extension Data" before re-syncing
- Extension storage is cleared automatically after sync

### Timestamps showing as "N/A"
- Extension might not be setting timestamp
- Check `background.js` line 27: `timestamp: new Date().toISOString()`

## Next Steps

Consider implementing:
- [ ] Configurable polling interval
- [ ] Filter by date range
- [ ] Export extension activities to CSV
- [ ] More detailed activity metadata (URL, duration)
- [ ] Activity notifications
- [ ] Weekly/monthly summaries
