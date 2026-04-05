@echo off
cls
echo.
echo ========================================================
echo   GITHUB PUSH - Kaspar Hauser Bot
echo ========================================================
echo.

cd /d "%~dp0"

REM Git Config
git config user.name "369Anjelic"
git config user.email "dev@unwritten.studio"

echo [1/5] Pruefe Git Status...
git status
echo.

REM Commit Message
set /p message="Commit Message (Enter fuer 'Update Bot'): "
if "%message%"=="" set message=Update Bot

echo.
echo [2/5] Staging Changes...
git add -A
echo.

echo [3/5] Committing mit Message: "%message%"
git commit -m "%message%"
echo.

echo [4/5] Pushing to GitHub...
git push origin main
echo.

if %errorlevel% equ 0 (
    echo.
    echo ========================================================
    echo   ✅ ERFOLGREICH GEPUSHT!
    echo ========================================================
    echo.
    echo GitHub Repository:
    echo https://github.com/369Anjelic/KasparHauserBot
    echo.
    echo GitHub Pages (ca. 2-3 Min):
    echo https://369anjelic.github.io/KasparHauserBot/
    echo.
) else (
    echo.
    echo ========================================================
    echo   ❌ PUSH FEHLGESCHLAGEN
    echo ========================================================
    echo.
    echo Moegliche Loesungen:
    echo 1. git pull origin main
    echo 2. Pruefe GitHub Credentials
    echo 3. Pruefe Internetverbindung
    echo.
)

pause
