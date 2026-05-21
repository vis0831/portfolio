@echo off
REM Portfolio Setup Script for Windows

echo.
echo ======================================
echo   Portfolio Setup - Windows
echo ======================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org/
    pause
    exit /b 1
)

echo [1/5] Python found!
python --version

REM Create virtual environment
echo.
echo [2/5] Creating virtual environment...
cd backend
python -m venv venv
call venv\Scripts\activate.bat

REM Install dependencies
echo.
echo [3/5] Installing dependencies...
pip install -r requirements.txt

REM Initialize database
echo.
echo [4/5] Initializing database...
python app.py

REM Create uploads folder
echo.
echo [5/5] Creating upload directories...
if not exist uploads mkdir uploads
cd ..

echo.
echo ======================================
echo   Setup Complete!
echo ======================================
echo.
echo Next steps:
echo.
echo 1. Backend:
echo    cd backend
echo    venv\Scripts\activate
echo    python app.py
echo.
echo 2. Frontend (in another terminal):
echo    cd frontend
echo    python -m http.server 8000
echo.
echo 3. Open in browser:
echo    Portfolio: http://localhost:8000
echo    Admin: http://localhost:5000/admin/login
echo    Default credentials: admin / admin@1234
echo.
echo ======================================
echo.
pause
