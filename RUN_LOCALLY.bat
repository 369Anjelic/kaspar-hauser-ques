@echo off
REM Kaspar Hauser Quest - Local Development Startup Script

setlocal enabledelayedexpansion

echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║     🎭 KASPAR HAUSER QUEST - LOCAL DEVELOPMENT               ║
echo ║     GPS Geofencing + Bot Integration                         ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.

REM Check if bot server .env file exists
if not exist "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4\.env" (
    echo.
    echo ❌ ERROR: Bot server .env file not found!
    echo.
    echo 📋 Setup required:
    echo   1. Navigate to bot directory:
    echo      cd "C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4"
    echo.
    echo   2. Copy template:
    echo      copy .env.template .env
    echo.
    echo   3. Edit .env and add your API key:
    echo      CLAUDE_API_KEY=sk-ant-xxxxxxxxxxxxx
    echo      PORT=3000
    echo.
    echo   4. Run npm install:
    echo      npm install
    echo.
    echo   5. Then run this script again
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Prerequisites check passed!
echo.
echo 📝 Starting bot server in new window...
echo.
start cmd /k "cd \"C:\Users\Anjel\Desktop\Kaspar Hauser Projekt\Kaspar hauser Bot 2026 4.4\" && npm start"

timeout /t 2

echo ✅ Bot server window opened (should show "Server läuft auf Port 3000")
echo.
echo 📝 Starting homepage server in new window...
echo.
start cmd /k "cd \"C:\Users\Anjel\Kaspar Hauser Homepage\" && python -m http.server 8080"

timeout /t 2

echo ✅ Homepage server window opened
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                 🚀 SERVERS STARTED!                           ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
echo 🌐 Open in browser:
echo    http://localhost:8080
echo.
echo 📍 Bot Server:
echo    Port 3000 (localhost:3000/chat)
echo.
echo 🔧 What to do:
echo    1. Allow browser to access your location
echo    2. Click "📍 Standort ermitteln" button
echo    3. Grant location permission when asked
echo    4. Map will appear showing Nürnberg
echo    5. When within 100m of Unschlittplatz, chat activates
echo.
echo 🧪 To test without moving:
echo    1. Press F12 in browser (DevTools)
echo    2. Go to Console tab
echo    3. Type: userLocation = {lat: 49.4521, lng: 11.0767};
echo    4. Type: triggerGeofence();
echo    5. Chat interface appears!
echo.
echo ⏹️  To stop:
echo    Close both command windows
echo.
echo 📚 For detailed guides:
echo    - QUICK_START.txt (fast reference)
echo    - README.md (complete overview)
echo    - SETUP.md (detailed setup)
echo    - GEOFENCING_GUIDE.md (technical)
echo.
echo ═══════════════════════════════════════════════════════════════
echo Keep both windows open while testing. Happy developing! 🎭
echo ═══════════════════════════════════════════════════════════════
echo.
