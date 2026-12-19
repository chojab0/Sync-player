@echo off
chcp 65001 >nul
title LG webOS TV 웹 리모컨
cd /d "%~dp0"

call :findnode
if defined NODE_EXE goto :run

echo.
echo  [안내] Node.js가 설치되어 있지 않아요.
echo  리모컨 서버를 실행하려면 Node.js LTS가 필요해요.
echo.
where winget >nul 2>nul
if errorlevel 1 goto :manual

echo  지금 winget으로 Node.js LTS를 자동 설치할게요. 잠시만 기다려 주세요...
echo.
winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
echo.
call :findnode
if defined NODE_EXE goto :run
goto :manual

:run
echo  리모컨 서버를 켜는 중... 이 창은 끄지 마세요.
echo.
"%NODE_EXE%" server.js --open
echo.
echo  리모컨 서버가 종료되었어요.
pause
exit /b 0

:manual
echo.
echo  Node.js를 찾지 못했어요. 아래 방법 중 하나로 설치한 뒤 이 파일을 다시 더블클릭해 주세요.
echo    1) https://nodejs.org 에서 LTS 버전 다운로드 후 설치
echo    2) PowerShell에서:  winget install -e --id OpenJS.NodeJS.LTS
echo.
pause
exit /b 1

:findnode
set "NODE_EXE="
for /f "delims=" %%i in ('where node 2^>nul') do if not defined NODE_EXE set "NODE_EXE=%%i"
if not defined NODE_EXE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_EXE if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles(x86)%\nodejs\node.exe"
if not defined NODE_EXE if exist "%LocalAppData%\Programs\nodejs\node.exe" set "NODE_EXE=%LocalAppData%\Programs\nodejs\node.exe"
exit /b 0
