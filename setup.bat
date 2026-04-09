@echo off
REM Setup script for Media Computer Student Management System on Windows

echo.
echo ========================================
echo Media Computer - Setup Script (Windows)
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found. Please install Python 3.8+
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js not found. Please install Node.js 14+
    pause
    exit /b 1
)

echo [1/4] Setting up Backend...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
pip install -r requirements.txt
copy .env.example .env
echo Backend setup complete!
cd ..

echo.
echo [2/4] Setting up Frontend...
cd frontend
call npm install
echo Frontend setup complete!
cd ..

echo.
echo [3/4] Setting up Public Website...
cd public
call npm install
echo Website setup complete!
cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Configure database in backend/.env
echo 2. Open 3 terminals and run:
echo    - Terminal 1: cd backend ^& python main.py
echo    - Terminal 2: cd frontend ^& npm run dev
echo    - Terminal 3: cd public ^& npm run dev
echo.
echo Then visit:
echo   - Public Website: http://localhost:3001
echo   - Student Portal: http://localhost:3000
echo   - API Docs: http://localhost:8000/docs
echo.
pause
