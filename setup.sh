#!/bin/bash

# Setup script for Media Computer Student Management System on Linux/Mac

echo ""
echo "========================================"
echo "Media Computer - Setup Script"
echo "========================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 not found. Please install Python 3.8+"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js not found. Please install Node.js 14+"
    exit 1
fi

echo "[1/4] Setting up Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
echo "Backend setup complete!"
cd ..

echo ""
echo "[2/4] Setting up Frontend..."
cd frontend
npm install
echo "Frontend setup complete!"
cd ..

echo ""
echo "[3/4] Setting up Public Website..."
cd public
npm install
echo "Website setup complete!"
cd ..

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Configure database in backend/.env"
echo "2. Open 3 terminals and run:"
echo "   - Terminal 1: cd backend && source venv/bin/activate && python main.py"
echo "   - Terminal 2: cd frontend && npm run dev"
echo "   - Terminal 3: cd public && npm run dev"
echo ""
echo "Then visit:"
echo "  - Public Website: http://localhost:3001"
echo "  - Student Portal: http://localhost:3000"
echo "  - API Docs: http://localhost:8000/docs"
echo ""
