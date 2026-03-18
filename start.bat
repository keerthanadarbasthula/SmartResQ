echo Starting SmartResQ Project...
echo.

REM Start backend in a new window
echo Starting Backend Server on port 5000...
start cmd /k "cd BACKEND && node server.js"

REM Wait a moment for backend to start
timeout /t 2 /nobreak

REM Start frontend server
echo Starting Frontend Server on port 8000...
start cmd /k "python -m http.server 8000"

echo.
echo SmartResQ is starting!
echo Frontend: http://localhost:5000
echo Backend: http://localhost:5000
