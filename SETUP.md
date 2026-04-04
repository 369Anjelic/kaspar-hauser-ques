# Kaspar Hauser Quest - Bot Integration Setup

## Overview
This homepage now includes an interactive map section with GPS-based geofencing that triggers the Kaspar Hauser bot dialogue when users reach Unschlittplatz.

## Architecture

### Frontend (Homepage)
- **Location:** `C:\Users\Anjel\Kaspar Hauser Homepage\`
- **Files:**
  - `index.html` - Interactive map section added
  - `styles.css` - Map UI styling
  - `script.js` - Geofencing & map logic

### Backend (Bot Server)
- **Location:** `C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4\`
- **File:** `server.js`
- **API Endpoint:** `POST http://localhost:3000/chat`

## How It Works

1. **User clicks "📍 Standort ermitteln"**
   - Browser requests geolocation permission
   - Real-time GPS tracking begins

2. **Map displays**
   - User location (blue circle)
   - Unschlittplatz target (marker)
   - 100m geofence radius (dashed circle)

3. **Geofence Trigger**
   - When user enters 100m radius: ✅ Dialog activates
   - Chat panel appears
   - Initial greeting from Kaspar

4. **Bot Interaction**
   - User types message → Frontend sends to bot
   - Bot server (Claude API) generates response
   - Response displayed in chat UI

## Setup Instructions

### Step 1: Start Bot Server
```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
npm install  # First time only
node server.js
```

Expected output:
```
╔════════════════════════════════════════╗
║   🎭 KASPAR HAUSER BOT BACKEND         ║
║   Server läuft auf Port 3000           ║
╚════════════════════════════════════════╝
```

### Step 2: Start Frontend Server
```bash
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
npm start  # or: python -m http.server 3000
```

Then open: `http://localhost:3000`

### Step 3: Testing
1. Scroll to "STARTEN SIE IHR ABENTEUER" section
2. Click "📍 Standort ermitteln"
3. Allow location permission
4. For testing without moving:
   - Browser DevTools (F12)
   - Console: Test geofence manually
   - Distance updates in real-time

## Coordinates
- **Unschlittplatz:** 49.4521°N, 11.0767°E
- **Geofence Radius:** 100 meters
- **Historical Note:** Where Kaspar Hauser was found on May 26, 1828

## Files Modified

### index.html
- Added Leaflet.js library links
- Added new "INTERACTIVE MAP" section with:
  - Map container (id: `leaflet-map`)
  - Location status panel
  - Chat interface (hidden until geofence triggered)

### styles.css
- New `.interactive-map` section styling
- `.map-container` grid layout (2fr 1fr on desktop, 1fr on mobile)
- `.bot-chat-panel` with message history
- Responsive media queries for tablets/phones

### script.js
- Geolocation API integration
- Haversine formula for distance calculation
- Leaflet map initialization
- Geofence trigger logic (100m radius)
- Bot API communication
- Chat UI updates

## Key Functions

### `calculateDistance(lat1, lon1, lat2, lon2)`
Uses Haversine formula to calculate distance between two GPS coordinates in meters.

### `initializeMap()`
Creates Leaflet map, adds markers, geofence circle, and OSM tiles.

### `triggerGeofence()`
Activates bot chat panel and sends initial greeting when user enters geofence.

### `addChatMessage(text, sender)`
Adds message to chat UI (user or bot).

## Environment Variables
The bot server uses `.env` file:
```
CLAUDE_API_KEY=your_api_key_here
PORT=3000
```

## Browser Compatibility
- ✅ Chrome/Edge (Full support)
- ✅ Firefox (Full support)
- ✅ Safari (Full support, requires HTTPS for geolocation)
- ⚠️ HTTP localhost (OK for testing)
- ❌ Production requires HTTPS for geolocation

## Testing Without GPS Movement

In browser console, to simulate being within geofence:
```javascript
// Simulate user location at Unschlittplatz
userLocation = { lat: 49.4521, lng: 11.0767 };
triggerGeofence();
```

Or modify within 100m:
```javascript
userLocation = { lat: 49.4525, lng: 11.0770 };
const dist = calculateDistance(49.4525, 11.0770, 49.4521, 11.0767);
console.log(dist); // Should be ~50m
```

## Troubleshooting

### Map not loading
- Check browser console for CORS errors
- Verify Leaflet CDN is accessible
- Ensure `leaflet-map` div exists in HTML

### Bot not responding
- Verify bot server running on port 3000
- Check `CLAUDE_API_KEY` in `.env`
- Look at bot server console for API errors
- Check browser Network tab for API calls

### Geolocation not working
- Ensure site served over HTTPS (except localhost)
- Check browser permissions for location
- Verify `navigator.geolocation` support
- Check browser console for permission errors

### Distance not updating
- Verify geolocation permission granted
- Check that `watchPosition` callback is firing
- Monitor Network tab for location updates
- Verify Haversine calculation in console

## Future Enhancements
- [ ] Multiple location spots with unique dialogues
- [ ] Voice input/output integration
- [ ] Achievement system for reaching spots
- [ ] Persistent progress tracking
- [ ] Offline map support
- [ ] Leaderboard functionality
