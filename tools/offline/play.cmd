@echo off
setlocal
rem Pixies: offline launcher. Saves live in %LOCALAPPDATA%\Pixies
set "HOME_DIR=%LOCALAPPDATA%\Pixies"
if not exist "%~dp0game\pixies.html" goto unzip
if not exist "%HOME_DIR%" mkdir "%HOME_DIR%"
copy /y "%~dp0game\pixies.html" "%HOME_DIR%\pixies.html" >nul
set "B="
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "B=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "B=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" set "B=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "B=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
rem the first browser that was used keeps the saves, so remember it
set "R="
if exist "%HOME_DIR%\browser.txt" set /p R=<"%HOME_DIR%\browser.txt"
if defined R if exist "%R%" set "B=%R%"
if not defined B goto plain
>"%HOME_DIR%\browser.txt" echo %B%
set "PAGE=%HOME_DIR:\=/%/pixies.html"
start "" "%B%" "--app=file:///%PAGE%" "--user-data-dir=%HOME_DIR%\saves" --no-first-run --no-default-browser-check --window-size=1180,880
exit /b 0
:plain
start "" "%HOME_DIR%\pixies.html"
exit /b 0
:unzip
echo Please unpack the whole archive first, then run this file again.
pause
