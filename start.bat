@echo off
REM Modern Clock App - Quick Start Script for Windows

echo.
echo 🕐 Modern Clock App - Quick Start
echo ==================================
echo.

REM Check for Python 3
where python >nul 2>nul
if %errorlevel% equ 0 (
    echo ✓ Python found
    echo Starting server on http://localhost:8000
    echo Press Ctrl+C to stop
    echo.
    python -m http.server 8000
    goto :end
)

REM Check for Node.js
where node >nul 2>nul
if %errorlevel% equ 0 (
    echo ✓ Node.js found
    echo Starting server on http://localhost:8000
    echo Press Ctrl+C to stop
    echo.
    npx http-server -p 8000
    goto :end
)

REM Check for PHP
where php >nul 2>nul
if %errorlevel% equ 0 (
    echo ✓ PHP found
    echo Starting server on http://localhost:8000
    echo Press Ctrl+C to stop
    echo.
    php -S localhost:8000
    goto :end
)

REM No server found
echo ❌ No suitable server found
echo.
echo Please install one of the following:
echo   - Python 3: https://www.python.org/downloads/
echo   - Node.js: https://nodejs.org/
echo   - PHP: https://www.php.net/downloads
echo.
echo Or use VS Code with the 'Live Server' extension
pause
exit /b 1

:end
