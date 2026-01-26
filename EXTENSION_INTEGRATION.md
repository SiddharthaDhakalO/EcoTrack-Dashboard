# Extension Integration Guide

## Overview
The EcoTrack Dashboard is now integrated with the Chrome Extension to automatically track your digital carbon footprint!

## How It Works

### 1. **Extension Tracking**
The Chrome extension ([extension/](extension/)) monitors your browsing activity and automatically detects when you visit:
- 📺 YouTube/Netflix (Streaming)
- 🎵 Spotify (Music)
- 📧 Gmail (Email)
- 💬 WhatsApp Web (Communication)
- 🌐 Google Search (Browsing)

### 2. **Data Flow**
```
Browser Activity → Extension Detects → Stores in Chrome Storage → Dashboard Reads → Displays
```

### 3. **Real-time Updates**
- Extension sends messages to the dashboard when new activities are detected
- Dashboard listens for these messages and updates in real-time
- No page refresh needed!

## Installation & Testing

### Step 1: Load the Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the `extension/` folder from this project

### Step 2: Run the Dashboard
```bash
npm run dev
```

### Step 3: Test the Integration
1. Open the dashboard in your browser
2. Keep the dashboard tab open
3. Visit tracked websites (YouTube, Netflix, Spotify, Gmail, WhatsApp, Google Search)
4. Return to the dashboard - you should see new activities appear automatically!

## Features

### Activity Sources
All activities are now tagged with their source:
- 🔌 **Auto**: Tracked automatically by the extension
- ✏️ **Manual**: Logged manually through the form

### Dashboard Stats
- **Activities Logged**: Total number of activities (manual + auto)
- **Auto-Tracked**: Activities captured by the extension
- **Highest Impact**: Activity type producing the most carbon
- **Daily Average**: Estimated daily carbon footprint

### Activity Table
The activity table now shows:
- Activity type with icon
- Duration (extension activities default to 1 min per visit)
- Carbon emissions
- Source (Auto/Manual) with visual badge

## Implementation Details

### Key Files
- [src/context/EcoContext.tsx](src/context/EcoContext.tsx) - Handles extension integration
- [extension/background.js](extension/background.js) - Extension service worker
- [src/types/index.ts](src/types/index.ts) - Activity type with source field
- [src/assets/Utility/carbonFngine.ts](src/assets/Utility/carbonFngine.ts) - Carbon calculation

### Data Structure
```typescript
interface Activity {
  id: number;
  type: string; // 'Streaming' | 'Music' | 'Email' | 'Communication' | 'Browsing'
  duration: number; // minutes
  carbonProduced: number; // kg CO2
  timestamp?: string | number;
  source?: 'manual' | 'extension';
}
```

### Storage
- **Extension**: `chrome.storage.local['ext-activities']`
- **Dashboard**: `localStorage['eco-activities']`
- Dashboard periodically syncs with extension storage

## Troubleshooting

### Extension not tracking?
- Make sure the extension is loaded and enabled
- Check `chrome://extensions/` for errors
- Open DevTools on the extension popup to see logs

### Activities not showing?
- Keep the dashboard tab open for real-time updates
- Refresh the page to load stored extension data
- Check browser console for errors

### Duplicate activities?
- The dashboard clears extension storage after reading to prevent duplicates
- Each activity has a unique ID based on timestamp

## Next Steps

Consider adding:
- Service worker for offline support
- Backend API for cross-device sync
- More detailed activity metadata (URL, page title)
- Configurable duration estimates
- Activity filtering and search
- Export functionality
