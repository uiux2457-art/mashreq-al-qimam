@echo off
setlocal
title Mashreq Al Qimam - Website
pushd "%~dp0" || goto failed
if not exist "launcher.cjs" goto missing
if not exist "package-lock.json" goto missing
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=16)?0:1)" >nul 2>&1
if errorlevel 1 goto node
if exist "node_modules\.bin\next.cmd" goto launch
echo First run: installing packages. Please stay connected to the internet.
call npm.cmd ci --no-audit --no-fund
if errorlevel 1 goto failed
:launch
node launcher.cjs
if errorlevel 1 goto failed
popd
exit /b 0
:missing
echo Please extract the entire ZIP first, then run Open Website.bat inside mashreq.
goto failed
:node
echo Install Node.js LTS 22.16 or newer from https://nodejs.org and try again.
:failed
echo Website could not start. Check the message above.
pause
exit /b 1
