#!/bin/bash
echo "==================================="
echo "   FarmDirect - Starting up..."
echo "==================================="
echo ""

# Start backend
echo "Starting Backend Server..."
cd backend
npm install
npm start &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 5

# Start frontend
echo "Starting Frontend..."
cd ../frontend
npm install
npm start &
FRONTEND_PID=$!

echo ""
echo "==================================="
echo " FarmDirect is running!"
echo " Backend:  http://localhost:5000"
echo " Frontend: http://localhost:3000"
echo " Admin:    admin@farmdirect.com / admin123"
echo " Demo:     demo@store.com / 1234"
echo "==================================="
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for both
wait $BACKEND_PID $FRONTEND_PID
