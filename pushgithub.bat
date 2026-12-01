@echo off
setlocal EnableExtensions
title Suez 1956 - GitHub Publisher
cd /d "%~dp0"

echo.
echo ==========================================
echo   SUEZ 1956 - PUSH PROJECT TO GITHUB
echo ==========================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Git is not installed or not in PATH.
  echo Install Git for Windows: https://git-scm.com/download/win
  pause
  exit /b 1
)

set "REPO=https://github.com/4e4p/vexn-legal.git"
set "BRANCH=main"

if not exist ".git" (
  echo [INFO] Initializing local Git repository...
  git init
  if errorlevel 1 goto :fail
)

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  git remote add origin "%REPO%"
) else (
  git remote set-url origin "%REPO%"
)
if errorlevel 1 goto :fail

git branch -M "%BRANCH%"
if errorlevel 1 goto :fail

echo [INFO] Checking the GitHub repository...
git fetch origin
if errorlevel 1 (
  echo [ERROR] Could not contact GitHub. Check your internet connection and access.
  goto :fail
)

git rev-parse --verify HEAD >nul 2>nul
if errorlevel 1 (
  git show-ref --verify --quiet "refs/remotes/origin/%BRANCH%"
  if not errorlevel 1 (
    echo [INFO] Connecting this folder to the existing main branch...
    git reset --mixed "origin/%BRANCH%"
  )
)

echo [INFO] Staging project files...
git add -A
if errorlevel 1 goto :fail

git diff --cached --quiet
if not errorlevel 1 (
  echo [INFO] No new changes to commit.
) else (
  set /p "COMMIT_MESSAGE=Commit message (Enter for default): "
  if not defined COMMIT_MESSAGE set "COMMIT_MESSAGE=Update Suez 1956 website"
  git commit -m "%COMMIT_MESSAGE%"
  if errorlevel 1 goto :fail
)

echo [INFO] Pushing to GitHub...
git push -u origin "%BRANCH%"
if errorlevel 1 (
  echo.
  echo [ERROR] Push failed. If GitHub reports rejected updates, run:
  echo   git pull --rebase origin main
  echo Then run this file again.
  goto :fail
)

echo.
echo [SUCCESS] Project pushed to:
echo https://github.com/4e4p/vexn-legal
echo.
pause
exit /b 0

:fail
echo.
echo [FAILED] Nothing more was pushed. Check the error above.
pause
exit /b 1
