@echo off
echo ===================================
echo    FarmDirect - Starting up...
echo ===================================
echo.
echo Starting Backend Server...
start cmd /k "cd backend && npm install && npm start"
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak
echo.
echo Starting Frontend...
start cmd /k "cd frontend && set HOST=localhost && set DANGEROUSLY_DISABLE_HOST_CHECK=true && npm start"
echo.
echo ===================================
echo  FarmDirect is starting!
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo  Admin:    admin@farmdirect.com / admin123
echo  Demo:     demo@store.com / 1234
echo ===================================
pause
