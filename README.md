# 🎭 Kaspar Hauser Quest Homepage

A sophisticated interactive website featuring a GPS-based location game that connects to an AI-powered chatbot. Users navigate to historical locations in Nürnberg to unlock dialogue with Kaspar Hauser (via Claude AI).

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- Python 3 (for local server)
- Modern browser with Geolocation support
- Claude API key from [Anthropic Console](https://console.anthropic.com/)

### Installation

**1. Homepage Setup**
```bash
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
npm install  # If using npm instead of Python
```

**2. Bot Server Setup**
```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
npm install
cp .env.template .env
# Edit .env and add: CLAUDE_API_KEY=sk-ant-xxxxx
```

### Running

**Terminal 1 - Bot Server:**
```bash
cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
npm start
```

**Terminal 2 - Homepage:**
```bash
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
npm start
# OR use Python if npm not available:
python -m http.server 8080
```

**Then open:** http://localhost:8080 (or 3000 if npm start)

---

## 📖 Features

### Homepage Sections
1. **Header** - Navigation + Login button
2. **Hero** - Main CTA with iOS/Android buttons
3. **Interactive Map** ⭐ NEW - GPS-based geofencing system
4. **How It Works** - 6-step game flow explanation
5. **Features** - 6 key game features
6. **Story** - Historical context about Kaspar Hauser
7. **Testimonials** - User reviews
8. **Download CTA** - Call-to-action buttons
9. **FAQ** - Accordion with common questions
10. **Footer** - Links and copyright

### Interactive Map Section
- **Leaflet.js map** showing Nürnberg
- **Real-time GPS tracking** of user location
- **Geofence visualization** (100m radius around Unschlittplatz)
- **Distance counter** that updates every second
- **Auto-trigger chat** when user enters geofence
- **Bot dialogue interface** with message history
- **Claude AI responses** using Kaspar Hauser persona

---

## 🗺️ Map & Geofencing

### Unschlittplatz Location
- **Coordinates:** 49.4521°N, 11.0767°E
- **Historical Significance:** Where Kaspar Hauser appeared on May 26, 1828
- **Geofence Radius:** 100 meters
- **Trigger:** Chat activates when user enters radius

### How Geofencing Works
1. User clicks "📍 Standort ermitteln" button
2. Browser requests location permission
3. Real-time tracking begins via `watchPosition()`
4. Distance calculated using Haversine formula
5. When distance < 100m:
   - ✅ Geofence triggers
   - 💬 Chat interface appears
   - 🤖 Initial Kaspar greeting sent

---

## 🤖 Bot Integration

### Frontend → Backend
```
User Types Message
    ↓
POST to /chat endpoint
    ↓
Bot Server (Node.js/Express)
    ↓
Claude API (Anthropic)
    ↓
Kaspar Hauser Persona Response
    ↓
Backend returns JSON
    ↓
Frontend displays in Chat UI
```

### Chat Features
- Maintains conversation history
- Sends previous messages for context
- Supports up to ~50 message history
- Kaspar speaks poetically about:
  - The dark dungeon/lock-up
  - His mysterious origins
  - Philosophical questions
  - Nature and horses

---

## 📁 File Structure

```
C:\Users\Anjel\Kaspar Hauser Homepage\
├── index.html                  (Main page + map section)
├── styles.css                  (All styling + map UI)
├── script.js                   (All JS + geofencing logic)
├── package.json                (Dependencies)
├── vercel.json                 (Deployment config)
├── README.md                   (This file)
├── SETUP.md                    (Installation guide)
├── GEOFENCING_GUIDE.md         (Technical reference)
└── INTEGRATION_COMPLETE.md     (Integration summary)

C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4\
├── server.js                   (Express server + Claude API)
├── package.json                (Bot dependencies)
├── .env.template               (API key template)
├── .env.example                (Configuration example)
└── .env                        (Create from template)
```

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Responsive design (Grid, Flexbox)
- **JavaScript (Vanilla)** - No frameworks
- **Leaflet.js** - Interactive maps
- **OpenStreetMap** - Map tiles

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Claude API** - AI responses
- **CORS** - Cross-origin requests

### Browser APIs
- **Geolocation API** - GPS coordinates
- **Fetch API** - HTTP requests
- **LocalStorage** - Could be added for persistence

---

## 🎨 Design System

### Color Palette
- **Primary:** #1a3a52 (Dark Blue)
- **Secondary:** #3987b8 (Medium Blue)
- **Accent:** #d4af37 (Gold)
- **Background:** #ffffff (White)
- **Light Gray:** #f5f5f5

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Plus Jakarta Sans (sans-serif)
- **Responsive:** clamp() for fluid scaling

### Responsive Breakpoints
- **Desktop:** 1200px+ (2-column map layout)
- **Tablet:** 768px - 1199px (single column)
- **Mobile:** < 768px (optimized for touch)

---

## 🧪 Testing

### Manual Testing
1. Open http://localhost:8080
2. Scroll to "STARTEN SIE IHR ABENTEUER"
3. Click "📍 Standort ermitteln"
4. Allow location permission
5. Map should appear
6. Distance should update

### Geofence Testing (Without GPS)
```javascript
// In browser console:
userLocation = {lat: 49.4521, lng: 11.0767};
triggerGeofence();
```

### Bot Testing
```bash
# From command line:
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hallo Kaspar!","history":[]}'
```

---

## 🐛 Troubleshooting

### "Map not loading"
- Check browser console for errors
- Verify Leaflet CDN is accessible
- Ensure JavaScript enabled

### "Bot not responding"
- Verify bot server running: `ps aux | grep node`
- Check CLAUDE_API_KEY in .env
- Look at bot server console for errors

### "Location not working"
- Verify permission granted
- Check HTTPS (required in production)
- Use localhost for testing

### "Port already in use"
- Use different port: `python -m http.server 8081`
- Kill existing process: `lsof -i :3000`

---

## 📱 Mobile & HTTPS

### HTTPS Requirements
- **Local:** http://localhost works fine
- **Production:** HTTPS required for Geolocation
- **Mobile:** iOS requires HTTPS for any location access

### Mobile Optimization
- Touch-friendly buttons and inputs
- Responsive map height (350px on mobile)
- Single-column layout on small screens
- Optimized font sizes for readability

---

## 🚀 Deployment

### Option 1: Vercel
```bash
cd "C:\Users\Anjel\Kaspar Hauser Homepage"
npm install -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: Custom Server
- Upload files to your server
- Ensure HTTPS enabled
- Bot server must be accessible via API endpoint

---

## 📊 Performance

### Page Load
- Minified CSS: 13KB
- Minified JS: 13KB
- HTML: 11KB
- **Total (gzipped):** ~15KB

### Runtime
- Geolocation updates: ~1-5s intervals
- API response time: ~1-2s
- Chat message overhead: <500 bytes

---

## 🔐 Privacy & Security

### Data Collected
- User location (GPS coordinates)
- Chat messages (sent to Claude API)
- No personal data stored locally

### Security Measures
- CORS enabled for safe API calls
- No sensitive data in frontend code
- API key stored server-side only
- Chat history cleared on page reload

### GDPR Compliance
- Location permission requested
- No tracking to third parties
- No cookies or local storage of PII
- User can deny location access

---

## 📚 Documentation

- **SETUP.md** - Installation and configuration
- **GEOFENCING_GUIDE.md** - Complete technical reference
- **INTEGRATION_COMPLETE.md** - Feature summary
- **README.md** - This file

---

## 🎯 Future Enhancements

- [ ] Multiple location spots in Nürnberg
- [ ] Voice input/output (Deepgram + ElevenLabs)
- [ ] Achievement system
- [ ] User profiles & leaderboards
- [ ] Offline map support
- [ ] AR historical overlays
- [ ] Multi-language support

---

## 📞 Support

### Common Questions

**Q: Do I need GPS hardware?**
A: No, browser geolocation works with GPS, WiFi, or cellular.

**Q: Can I test without moving?**
A: Yes, use browser DevTools to spoof location.

**Q: What's the cost?**
A: Homepage is free. Bot uses Claude API (pay per request).

**Q: Can I deploy this?**
A: Yes! See deployment section above.

---

## 📝 License

MIT License - Free to use and modify

---

## 👨‍💻 Built By

**Unwritten Studio**
- Contact: contact@unwritten.de
- Created: April 2026

---

**Ready to start?** Run the Quick Start commands above and open http://localhost:8080!

For detailed technical info, see **GEOFENCING_GUIDE.md**
For setup help, see **SETUP.md**
