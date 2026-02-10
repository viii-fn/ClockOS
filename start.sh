#!/bin/bash

# Modern Clock App - Quick Start Script
# This script helps you quickly run the clock app locally

echo "🕐 Modern Clock App - Quick Start"
echo "=================================="
echo ""

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "✓ Python 3 found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✓ Python found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    echo ""
    python -m SimpleHTTPServer 8000
# Check if Node.js is available
elif command -v node &> /dev/null; then
    echo "✓ Node.js found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    echo ""
    npx http-server -p 8000
# Check if PHP is available
elif command -v php &> /dev/null; then
    echo "✓ PHP found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    echo ""
    php -S localhost:8000
else
    echo "❌ No suitable server found"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo "  - PHP: https://www.php.net/downloads"
    echo ""
    echo "Or use VS Code with the 'Live Server' extension"
    exit 1
fi
