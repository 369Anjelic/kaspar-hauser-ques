@echo off
cls
color 0A
echo.
echo ========================================================
echo   KASPAR BOT - AUTO FIX
echo ========================================================
echo.
echo Dieses Script repariert ALLES automatisch.
echo.
echo Du brauchst nur deinen Claude API-Key!
echo.
pause

cd /d "%~dp0"

echo.
echo [1/4] Stoppe alte Server...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo [2/4] Loesche alte .env Dateien...
del .env 2>nul
del .env.txt 2>nul
del env 2>nul

echo.
echo ========================================================
echo   WICHTIG: Gib deinen Claude API-Key ein
echo   (Der Key beginnt mit: sk-ant-api03-...)
echo ========================================================
echo.
set /p apikey="Fuege API-Key ein (Strg+V dann Enter): "

echo.
echo [3/4] Erstelle neue .env mit deinem Key...
(
echo CLAUDE_API_KEY=%apikey%
echo PORT=3000
) > .env

echo.
echo Pruefe .env Datei:
type .env
echo.

echo [4/4] Starte Server...
echo.
npm start

pause
