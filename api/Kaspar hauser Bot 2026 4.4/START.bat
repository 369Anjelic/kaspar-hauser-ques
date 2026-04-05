@echo off
cls
color 0A
echo.
echo ========================================================
echo   KASPAR HAUSER BOT - STARTER
echo ========================================================
echo.
echo [1] Starte Backend Server
echo.

cd /d "%~dp0"

REM Prüfe ob .env existiert
if not exist .env (
    echo.
    echo ❌ FEHLER: .env Datei nicht gefunden!
    echo.
    echo Bitte verwende AUTO_FIX.bat um die .env zu erstellen
    echo ODER kopiere .env.template zu .env und trage deinen API-Key ein
    echo.
    pause
    exit
)

echo ✅ .env gefunden
echo.
echo [2] Node Module prüfen...

if not exist node_modules (
    echo.
    echo ⚙️  Installiere Dependencies...
    call npm install
    echo.
)

echo ✅ Dependencies OK
echo.
echo [3] Starte Server auf Port 3000...
echo.
echo ========================================================
echo   SERVER LÄUFT!
echo ========================================================
echo.
echo ➡️  Öffne jetzt index_NEU.html im Browser
echo.
echo Zum Stoppen: Strg+C
echo ========================================================
echo.

npm start
