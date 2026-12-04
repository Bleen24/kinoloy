@echo off
title HOLOCRON - Star Wars Canon Encyclopedia
cd /d "%~dp0"
echo Pornire Holocron Star Wars pe http://localhost:5173 ...
start "" "http://localhost:5173"
call npm.cmd run dev
pause
