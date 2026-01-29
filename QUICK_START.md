# 🚀 Quick Start - Fixed Extension

## 📝 What I Fixed

Your extension **was tracking** activities, but the dashboard **couldn't receive them** because Chrome extensions and webpages are isolated. I added a **content script bridge** to connect them.

## ⚡ Quick Setup (3 Steps)

### 1️⃣ Reload Extension
```
1. Open chrome://extensions/
2. Find "EcoTrack Tracker"
3. Click 🔄 RELOAD button
4. Click "service worker" to open console (keep it open)
```

### 2️⃣ Restart Dashboard
```bash
# Stop current server (Ctrl+C)
npm run dev
# Opens at http://localhost:5173
```

### 3️⃣ Open Dashboard & Test
```
1. Open http://localhost:5173
2. Press F12 (open console - keep it open)
3. Open NEW TAB → Visit https://youtube.com
4. Go back to dashboard → Activity appears automatically! ✨
```

## ✅ Success Check

You should see these logs:

**Service Worker Console** (from chrome://extensions):
```
🎯 Service detected: YouTube on https://youtube.com/...
💾 Activity saved to storage
📤 Broadcast activity to dashboard tabs
```

**Dashboard Console** (F12):
```
🔌 EcoTrack content script loaded
📨 Content script received from background
📨 Dashboard received activity from extension
✅ New activity added to dashboard
```

**Dashboard UI:**
- "Auto-Tracked" number increases ⬆️
- New row in "Recent Activity" table
- Activity shows service name (YouTube)

## 🐛 Not Working?

### Check 1: Extension Loaded?
- Go to `chrome://extensions/`
- "EcoTrack Tracker" should be ON (blue toggle)
- Should see "Service Worker" text

### Check 2: Dashboard Console Shows Content Script?
- Open dashboard
- Press F12 → Console
- Should see: `🔌 EcoTrack content script loaded`
- If NO: Reload extension, then hard refresh browser (Ctrl+Shift+R)

### Check 3: Service Worker Tracking Sites?
- Open service worker console
- Visit YouTube
- Should see: `🎯 Service detected: YouTube`
- If NO: Extension permissions issue - try reinstalling

## 📊 How It Works Now

```
┌─────────────────────────────────────────────────────────┐
│  1. You visit YouTube                                   │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  2. Extension Background (background.js)                │
│     - Detects navigation                                │
│     - Saves to chrome.storage                           │
│     - Sends message to content script                   │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  3. Content Script Bridge (content.js) ← NEW!           │
│     - Receives from extension                           │
│     - Forwards to dashboard webpage                     │
└────────────────┬────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────┐
│  4. Dashboard (EcoContext.tsx)                          │
│     - Listens via window.addEventListener               │
│     - Adds activity to state                            │
│     - UI updates automatically                          │
└─────────────────────────────────────────────────────────┘
```

## 📁 Files Changed

- ✨ **NEW:** `extension/content.js` - Bridge script
- 🔧 **Modified:** `extension/manifest.json` - Added content script config
- 🔧 **Modified:** `extension/background.js` - Fixed message routing
- 🔧 **Modified:** `src/context/EcoContext.tsx` - Fixed message listening

## 🎯 Tracked Websites

Extension automatically tracks:
- 📺 **YouTube** (youtube.com)
- 🎬 **Netflix** (netflix.com)
- 🎵 **Spotify** (spotify.com)
- 📧 **Gmail** (mail.google.com)
- 💬 **WhatsApp Web** (web.whatsapp.com)
- 🔍 **Google Search** (google.com/search)

## 📚 Documentation

- **Complete fix explanation:** [EXTENSION_FIX_SUMMARY.md](EXTENSION_FIX_SUMMARY.md)
- **Troubleshooting guide:** [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md)
- **Integration details:** [EXTENSION_INTEGRATION.md](EXTENSION_INTEGRATION.md)

## 💡 Pro Tips

1. **Keep consoles open** while testing to see real-time logs
2. **Visit Extension Monitor** (🔌 Extension tab) to see raw data
3. **Hard refresh** (Ctrl+Shift+R) if things seem stuck
4. **Check both consoles** (service worker + dashboard) for errors

## 🆘 Still Having Issues?

Read the detailed [TROUBLESHOOTING_GUIDE.md](TROUBLESHOOTING_GUIDE.md) which covers:
- Step-by-step debugging
- Common error messages
- Console log interpretation
- Advanced debugging techniques

---

**Ready to test? Follow the 3 steps above! 🚀**
