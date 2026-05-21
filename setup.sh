#!/bin/bash

# Portfolio Setup Script for macOS/Linux

echo ""
echo "======================================"
echo "  Portfolio Setup - macOS/Linux"
echo "======================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "Error: Python 3 is not installed"
    echo "Please install Python 3.8+ from https://www.python.org/"
    exit 1
fi

echo "[1/5] Python found!"
python3 --version

# Create virtual environment
echo ""
echo "[2/5] Creating virtual environment..."
cd backend
python3 -m venv venv
source venv/bin/activate

# Install dependencies
echo ""
echo "[3/5] Installing dependencies..."
pip install -r requirements.txt

# Initialize database
echo ""
echo "[4/5] Initializing database..."
python3 app.py

# Create uploads folder
echo ""
echo "[5/5] Creating upload directories..."
mkdir -p uploads
cd ..

echo ""
echo "======================================"
echo "  Setup Complete!"
echo "======================================"
echo ""
echo "Next steps:"
echo ""
echo "1. Backend:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python3 app.py"
echo ""
echo "2. Frontend (in another terminal):"
echo "   cd frontend"
echo "   python3 -m http.server 8000"
echo ""
echo "3. Open in browser:"
echo "   Portfolio: http://localhost:8000"
echo "   Admin: http://localhost:5000/admin/login"
echo "   Default credentials: admin / admin@1234"
echo ""
echo "======================================"
echo ""
