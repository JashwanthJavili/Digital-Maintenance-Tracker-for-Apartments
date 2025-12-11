#!/bin/bash
# Bash script to start both backend and frontend
# Usage: ./start-dev.sh

echo "Starting Maintenance Tracking System..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "Warning: .env file not found!"
    echo "Please copy env.example to .env and configure it."
    echo ""
fi

# Start backend in background
echo "Starting Backend Server (Port 3000)..."
npm run dev &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 3

# Start frontend in background
echo "Starting Frontend Server (Port 4200)..."
cd angular-maintenance-app
npm start &
FRONTEND_PID=$!

echo ""
echo "Both servers are starting..."
echo "Backend:  http://localhost:3000"
echo "Frontend: http://localhost:4200"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM
wait

