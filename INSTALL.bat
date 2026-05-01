@echo off
echo ========================================
echo Developer Productivity MVP - Installation
echo ========================================
echo.
echo Installing dependencies...
echo This may take a few minutes.
echo.

echo [1/3] Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install root dependencies
    pause
    exit /b %errorlevel%
)

echo.
echo [2/3] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b %errorlevel%
)
cd ..

echo.
echo [3/3] Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b %errorlevel%
)
cd ..

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo To start the application, run: START.bat
echo Or use: npm run dev
echo.
pause
