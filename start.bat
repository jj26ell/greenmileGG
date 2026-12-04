@echo off
chcp 65001 > nul
cd /d "%~dp0"
echo ========================================================
echo   그린마일커피 (GREEN MILE COFFEE) 풀스택 서버 실행
echo   접속 주소: http://localhost:3000
echo   종료하려면 이 창을 닫거나 Ctrl+C를 누르세요.
echo ========================================================
echo.
start "" http://localhost:3000
node server/index.js
pause
