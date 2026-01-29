# 🔧 EcoTrack Extension Troubleshooting Guide

## 🎯 Quick Fix Steps

### Step 1: Reload the Extension
After making code changes, you MUST reload the extension:

1. Open `chrome://extensions/`
2. Find "EcoTrack Tracker"
3. Click the **🔄 Reload** button (circular arrow icon)
4. ✅ You should see "Service Worker" appear under the extension name

### Step 2: Restart the Dashboard
```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```

### Step 3: Hard Refresh the Browser
- **Windows/Linux:** `Ctrl + Shift + R`
- **Mac:** `Cmd + Shift + R`

---

## 🔍 Testing the Data Flow

### Test 1: Check Extension Installation

1. Go to `chrome://extensions/`
2. Verify:
   - ✅ "EcoTrack Tracker" is listed
   - ✅ Toggle is ON (blue)
   - ✅ "Service Worker" is shown
   - ✅ No error messages

### Test 2: Check Service Worker Console

1. Go to `chrome://extensions/`
2. Click **"service worker"** link under "EcoTrack Tracker"
3. A DevTools window opens
4. Keep this console open

### Test 3: Visit a Tracked Website

With the service worker console still open:

1. Visit `https://youtube.com` in a new tab
2. Check the service worker console for:
   ```
   🎯 Service detected: YouTube on https://youtube.com/...
   💾 Activity saved to storage: {...}
   📊 Total activities in storage: 1
   📤 Broadcast activity to dashboard tabs: {...}
   ```

**If you see these logs:** ✅ Extension tracking is working!
**If you DON'T see these logs:** ❌ Extension not tracking - see troubleshooting below

### Test 4: Check Dashboard Console

1. Open your dashboard (`http://localhost:5173`)
2. Open DevTools Console (F12)
3. You should see:
   ```
   🔌 EcoTrack content script loaded
   ✅ EcoTrack content script ready
   ```

### Test 5: Visit YouTube Again (With Dashboard Open)

1. Keep dashboard tab open with console visible
2. Visit `https://youtube.com` in another tab
3. Return to dashboard tab
4. Check console for:
   ```
   📨 Content script received from background: {...}
   ✅ Message forwarded to webpage
   📨 Dashboard received activity from extension: {...}
   ✅ New activity added to dashboard: {...}
   ```

### Test 6: Verify Dashboard Display

1. On the dashboard page, you should see:
   - **Auto-Tracked** stat increases
   - New activity appears in the "Recent Activity" table
   - Activity has a 🔌 badge or "Auto" label
   - Charts update automatically

---

## ❌ Common Issues & Solutions

### Issue 1: "Extension Not Detected" in Dashboard

**Symptoms:**
- Dashboard shows "⚠️ Extension Not Detected"
- Extension Monitor page shows installation instructions

**Causes:**
1. Extension not installed
2. Dashboard not running in Chrome
3. Dashboard running on different port

**Solutions:**
- ✅ Verify extension is installed at `chrome://extensions/`
- ✅ Make sure you're using **Google Chrome** (not Edge, Firefox, Safari)
- ✅ Check dashboard is running on `http://localhost:5173`

---

### Issue 2: Extension Installed but No Console Logs

**Symptoms:**
- Extension shows as installed
- No logs appear in service worker console when visiting tracked sites

**Debugging Steps:**

1. **Check Service Worker Status:**
   - Go to `chrome://extensions/`
   - Look for "Service Worker" under "EcoTrack Tracker"
   - Click it - if it says "Inactive", click to start it

2. **Check Permissions:**
   - Click "Details" on the extension
   - Scroll to "Permissions"
   - Should include: "Access browsing history", "Modify data on all sites", "Storage"

3. **Check manifest.json:**
   - Verify permissions include: `"webNavigation"`, `"storage"`, `"tabs"`
   - Check if content_scripts section exists

4. **Reinstall Extension:**
   - Remove the extension
   - Reload it from the `extension/` folder
   - Hard refresh all pages

---

### Issue 3: Extension Tracking but Dashboard Not Receiving

**Symptoms:**
- Service worker console shows activities being tracked
- Dashboard console shows NO messages

**Debugging Steps:**

1. **Check Content Script Loaded:**
   - Open dashboard DevTools console
   - Look for: `🔌 EcoTrack content script loaded`
   - If NOT present, content script didn't load

2. **Verify URL Pattern Match:**
   - In `manifest.json`, check `content_scripts.matches`
   - Should include your dashboard URL
   - Default: `["http://localhost:*/*", ...]`

3. **Check for Content Script Errors:**
   - Dashboard DevTools → Console
   - Look for red errors related to content script
   - Common error: "chrome.runtime is not defined"

4. **Verify Message Forwarding:**
   - Service worker should log: `📤 Broadcast activity to dashboard tabs:`
   - If missing, `broadcastToDashboard()` isn't being called

---

### Issue 4: Content Script Loaded but Still No Messages

**Symptoms:**
- Content script logs appear: `🔌 EcoTrack content script loaded`
- But NO: `📨 Content script received from background`

**Solutions:**

1. **Check Tab Query:**
   - Service worker might not find the dashboard tab
   - Ensure dashboard URL contains "localhost"

2. **Try Manual Tab Communication:**
   - In service worker console, run:
     ```javascript
     chrome.tabs.query({url: "*://localhost:*/*"}, (tabs) => {
       console.log('Found tabs:', tabs);
     });
     ```
   - Should list your dashboard tab

3. **Check sendMessage Error Handling:**
   - Service worker should handle errors gracefully
   - Look for: `Could not send to tab [ID]`

---

### Issue 5: Messages Sent but Dashboard Not Processing

**Symptoms:**
- Content script receives message: `📨 Content script received from background`
- Content script forwards: `✅ Message forwarded to webpage`
- But NO: `📨 Dashboard received activity from extension`

**Debugging:**

1. **Check window.postMessage:**
   - In dashboard console, run:
     ```javascript
     window.addEventListener('message', (e) => console.log('Message received:', e.data));
     ```
   - Visit tracked site and check if messages appear

2. **Verify Event Source:**
   - Dashboard only processes messages with `event.data.source === 'ecotrack-extension'`
   - Check if message has correct source field

3. **Check EcoContext:**
   - Ensure `useEffect` for message listener is running
   - Look for: `Dashboard received activity from extension:`

---

### Issue 6: Duplicate Activities

**Symptoms:**
- Same activity appears multiple times
- Console shows: `⚠️ Duplicate activity ignored`

**Causes:**
- Extension broadcasts to multiple tabs
- Activity synced from Extension Monitor AND real-time

**Solutions:**
- ✅ Dashboard now prevents duplicates by ID
- If still happening, clear localStorage:
  ```javascript
  localStorage.clear();
  ```

---

### Issue 7: Activities Only Show After Manual Sync

**Symptoms:**
- Extension Monitor shows activities
- Dashboard doesn't update automatically
- Clicking "Sync to Dashboard" works

**This means:**
- Real-time communication is broken
- Polling fallback is working

**Solutions:**
- Follow "Issue 3" and "Issue 4" troubleshooting above
- Check all console logs for errors
- Verify content script is injected

---

## 🧪 Advanced Debugging

### Enable Verbose Logging

Add to [background.js:1](extension/background.js#L1):
```javascript
const DEBUG = true;

function log(...args) {
  if (DEBUG) console.log('[BG]', ...args);
}
```

Replace all `console.log` with `log()`

### Manually Trigger Test Activity

In service worker console:
```javascript
const testActivity = {
  id: Date.now(),
  type: 'Streaming',
  serviceName: 'Test Service',
  timestamp: new Date().toISOString()
};

chrome.storage.local.get(['ext-activities'], (result) => {
  const list = result['ext-activities'] || [];
  list.push(testActivity);
  chrome.storage.local.set({ 'ext-activities': list }, () => {
    console.log('Test activity added');
  });
});
```

### Check Message Path

1. **Service Worker → Content Script:**
   ```javascript
   // In service worker console
   chrome.tabs.query({url: "*://localhost:*/*"}, (tabs) => {
     tabs.forEach(tab => {
       chrome.tabs.sendMessage(tab.id, { type: 'TEST', data: 'Hello' });
     });
   });
   ```

2. **Content Script → Dashboard:**
   ```javascript
   // In dashboard console, check if content.js is running
   console.log('Content script test');
   ```

### Monitor All Chrome Messages

In dashboard console:
```javascript
window.addEventListener('message', (event) => {
  console.log('ALL MESSAGES:', event.data);
});
```

---

## ✅ Expected Data Flow

```
1. User visits YouTube
        ↓
2. Extension background.js detects navigation
   Console: "🎯 Service detected: YouTube"
        ↓
3. Activity saved to chrome.storage.local
   Console: "💾 Activity saved to storage"
        ↓
4. broadcastToDashboard() called
   Console: "📤 Broadcast activity to dashboard tabs"
        ↓
5. Message sent to content script (content.js)
   Content Console: "📨 Content script received from background"
        ↓
6. Content script forwards via window.postMessage
   Content Console: "✅ Message forwarded to webpage"
        ↓
7. Dashboard receives message
   Dashboard Console: "📨 Dashboard received activity from extension"
        ↓
8. Activity added to state
   Dashboard Console: "✅ New activity added to dashboard"
        ↓
9. UI updates automatically
   - Activity appears in table
   - Stats update
   - Charts refresh
```

---

## 📊 Verification Checklist

Before reporting an issue, verify:

- [ ] Extension installed and enabled
- [ ] Extension reloaded after code changes
- [ ] Dashboard restarted (npm run dev)
- [ ] Browser hard refreshed (Ctrl+Shift+R)
- [ ] Service worker console shows tracking logs
- [ ] Content script console logs appear
- [ ] Dashboard console shows message reception
- [ ] No red errors in any console
- [ ] Using Google Chrome (not other browsers)
- [ ] Dashboard running on localhost:5173

---

## 🆘 Still Not Working?

If you've tried everything above and it's still not working:

1. **Check Browser Version:**
   - Chrome must be v88+ for Manifest V3
   - Run: `chrome://version/`

2. **Try Different Port:**
   - Dashboard might be on different port
   - Check Vite console for actual port
   - Update manifest.json content_scripts matches

3. **Clean Install:**
   ```bash
   # Remove extension from Chrome
   # Delete extension build files
   rm -rf extension/

   # Rebuild extension
   npm run build-extension  # if you have this script

   # Reload in Chrome
   ```

4. **Check File Permissions:**
   - Ensure all files in `extension/` are readable
   - Windows: Right-click → Properties → Security

5. **Open GitHub Issue:**
   - Include all console logs
   - Mention Chrome version
   - Describe exact steps taken

---

## 📝 Common Console Output

### ✅ Everything Working:
```
Service Worker Console:
🎯 Service detected: YouTube on https://youtube.com/...
💾 Activity saved to storage: {...}
📊 Total activities in storage: 1
📤 Broadcast activity to dashboard tabs: {...}

Dashboard Console:
🔌 EcoTrack content script loaded
✅ EcoTrack content script ready
📨 Content script received from background: {...}
✅ Message forwarded to webpage
📨 Dashboard received activity from extension: {...}
✅ New activity added to dashboard: {...}
```

### ❌ Extension Not Tracking:
```
Service Worker Console:
(empty - no logs)
```
**Solution:** Check manifest permissions and reload extension

### ❌ Content Script Not Loaded:
```
Dashboard Console:
(no "🔌 EcoTrack content script loaded")
```
**Solution:** Check manifest.json content_scripts configuration

### ❌ Messages Not Reaching Dashboard:
```
Dashboard Console:
🔌 EcoTrack content script loaded
✅ EcoTrack content script ready
(but no "📨 Content script received")
```
**Solution:** Check broadcastToDashboard() in background.js

---

## 🔗 Useful Chrome URLs

- **Extensions:** `chrome://extensions/`
- **Service Workers:** `chrome://serviceworker-internals/`
- **Storage:** `chrome://inspect/#service-workers`
- **Tabs:** `chrome://inspect/#pages`

---

**Last Updated:** January 29, 2026
**Version:** 2.0 (Fixed Message Passing)
