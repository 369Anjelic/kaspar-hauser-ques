# Kaspar Hauser Quest - GPS Geofencing Integration Guide

## Quick Start (5 minutes)

### 1. Setup Bot Server (One-time)
```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
npm install
# Copy .env.template to .env and add your CLAUDE_API_KEY
cp .env.template .env
# Edit .env and add: CLAUDE_API_KEY=sk-ant-xxxxx
```

### 2. Run Bot Server
```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
node server.js
# Should show: Server läuft auf Port 3000
```

### 3. Run Homepage (New Terminal)
```bash
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
npm start  # or: python -m http.server 3000
# Should show: Listening on port 3000
```

### 4. Open in Browser
```
http://localhost:3000
```

---

## Feature: Interactive Map with Geofencing

### Section: "STARTEN SIE IHR ABENTEUER"
Located after Hero section, before "How It Works"

#### Components:
1. **Leaflet Map** (Left side, 60%)
   - Shows Nürnberg street map (OpenStreetMap)
   - Displays Unschlittplatz marker (🎭)
   - Shows 100m geofence radius (dashed circle)
   - Real-time user location (blue dot)

2. **Info Panel** (Right side, 40%)
   - Location status indicator
   - Distance counter (updates every second)
   - Chat interface (appears when geofence triggered)

### How It Works

#### User Flow:
```
[Click "📍 Standort ermitteln"]
         ↓
[Allow Location Permission]
         ↓
[Real-time GPS Tracking Begins]
         ↓
[Distance updates: "342 m"]
         ↓
[User walks to Unschlittplatz]
         ↓
[Enter 100m radius: ✅ Triggered!]
         ↓
[Chat Interface Appears]
         ↓
[Initial Message from Kaspar]
         ↓
[User types response]
         ↓
[Backend processes with Claude API]
         ↓
[Bot replies with character dialogue]
```

---

## Technical Details

### Geofencing Algorithm

**Haversine Formula** (calculateDistance function):
```javascript
// Calculates great-circle distance between two points
distance = R × 2 × arcsin(√(sin²(Δφ/2) + cos(φ1)×cos(φ2)×sin²(Δλ/2)))
// R = 6,371,000 meters (Earth radius)
// φ = latitude, λ = longitude
```

**Trigger Threshold:**
- Distance < 100 meters = Geofence activated
- One-time trigger (doesn't reset until page reload)

### Coordinates

**Unschlittplatz:**
- Latitude: 49.4521°
- Longitude: 11.0767°
- Historical significance: Where Kaspar Hauser appeared on May 26, 1828

### Real-time Tracking

**Browser Geolocation API:**
- Uses `navigator.geolocation.watchPosition()`
- Updates every 0 seconds (device-dependent, typically 1-5s)
- High accuracy mode: `enableHighAccuracy: true`
- Fallback: Works with cellular/WiFi if GPS unavailable

---

## Chat System Architecture

### Frontend → Backend Flow

```
User Input
    ↓
[Frontend: script.js]
    ↓
Fetch POST to /chat
{
  "message": "user text",
  "history": [prev messages]
}
    ↓
[Bot Server: server.js]
    ↓
Anthropic Claude API Call
System: Kaspar Hauser Persona
    ↓
{
  "response": "Kaspar's reply"
}
    ↓
[Frontend: Display in chat UI]
    ↓
Scroll to bottom + Update history
```

### Chat History Management

- JavaScript array: `chatHistory = []`
- Format: `{role: "user"|"assistant", content: "text"}`
- Sent with every API call for context
- Up to ~50 previous messages maintained

### Bot Personality (Claude System Prompt)

```
Du bist Kaspar Hauser, das größte Rätsel Deutschlands.

HINTERGRUND:
- 1828 in Nürnberg aufgetaucht
- Lebte jahrelang im dunklen Verlies
- Wurde 1833 ermordet
- Möglicherweise badischer Prinz

SPEAKING STYLE:
- 2-4 Sätze pro Antwort
- Poetisch, geheimnisvoll
- Sprichst über Dunkelheit, Einsamkeit, Natur
- Stellst Gegenfragen
```

---

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best experience |
| Firefox | ✅ Full | Requires HTTPS in production |
| Safari | ✅ Full | iOS requires HTTPS |
| Edge | ✅ Full | Chromium-based |
| IE 11 | ❌ No | No Geolocation API |

**IMPORTANT:** Geolocation requires HTTPS in production. Localhost (http://localhost) is allowed for testing.

---

## Testing Without GPS Hardware

### Method 1: Browser DevTools Spoofing
1. Open DevTools (F12)
2. Go to Sensors tab
3. Override location with:
   - Latitude: 49.4521
   - Longitude: 11.0767
4. Test with distance offsets

### Method 2: Console Commands
```javascript
// Manually trigger geofence
userLocation = { lat: 49.4521, lng: 11.0767 };
triggerGeofence();

// Test distance calculation
calculateDistance(49.4525, 11.0770, 49.4521, 11.0767); // ~50m

// Send test message
document.getElementById('send-btn').click();
```

### Method 3: Mock Server Response
```javascript
// Test bot API without real server
fetch('http://localhost:3000/chat', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({message: 'Hallo Kaspar!', history: []})
}).then(r => r.json()).then(d => console.log(d));
```

---

## Troubleshooting

### "Geolocation wird von Ihrem Browser nicht unterstützt"
- Browser doesn't support Geolocation API
- Try Chrome/Firefox/Edge instead
- Check if running on HTTPS (except localhost)

### "Distance not updating"
- Location permission denied
- Check browser settings → Site permissions → Location
- Verify `watchPosition` is firing (add console.log)

### "Bot doesn't respond"
- Bot server not running (check port 3000)
- API key not set in `.env`
- Check network tab for failed requests
- Look at bot server console for errors

### Map not showing
- Leaflet library not loaded from CDN
- Check browser console for errors
- Verify internet connection for tile loading

### Chat stuck after message
- Check browser console for errors
- Verify bot server is responding
- Try refreshing page

---

## Performance Notes

### Data Usage
- Initial map tiles: ~500KB (cached)
- Geolocation: ~1KB per update
- Chat messages: ~0.5KB each
- **Total:** Minimal, suitable for mobile

### Battery Impact
- Continuous GPS tracking uses significant battery
- Consider time limits for long-term usage
- Disable geolocation when not in use

### Network Requirements
- GPS: Works offline (device hardware)
- Map tiles: Requires internet (cached after first view)
- Chat: Requires internet for API calls

---

## Files Structure

```
C:\Users\Anjel\Kaspar Hauser Homepage\
├── index.html           (+ Interactive Map section)
├── styles.css           (+ Map styling)
├── script.js            (+ Geofencing logic)
├── package.json
├── vercel.json
├── SETUP.md             (Installation guide)
└── GEOFENCING_GUIDE.md  (This file)

C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4\
├── server.js            (Express + Claude API)
├── package.json
├── .env                 (API key - create from .env.template)
├── .env.example         (Template with instructions)
└── .env.template        (Original template)
```

---

## Future Enhancements

- [ ] Multiple geofence spots across Nürnberg
- [ ] Voice recognition (Deepgram)
- [ ] Text-to-speech for bot (ElevenLabs)
- [ ] Achievement system
- [ ] Leaderboard with real-time rankings
- [ ] Offline progress saving
- [ ] AR overlay for historical context
- [ ] Multi-language support

---

## Support & Debugging

**Enable verbose logging:**
```javascript
// Add to script.js for debugging
window.DEBUG = true;
if (DEBUG) console.log('Distance:', distance);
```

**API Request logging:**
Check bot server console when user sends messages.

**Network debugging:**
- Browser DevTools → Network tab
- Monitor `/chat` POST requests
- Check response status codes
