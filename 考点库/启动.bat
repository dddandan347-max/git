@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 考研数学考点库

set "PY=C:\Users\duanduan\.workbuddy\binaries\python\versions\3.13.12\python.exe"
if not exist "%PY%" set "PY=python"

"%PY%" server.py
if errorlevel 1 (
  echo.
  echo 启动失败，请检查 Python 是否可用。
  pause
)
