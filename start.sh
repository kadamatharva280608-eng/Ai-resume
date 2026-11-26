#!/bin/bash
# AI Resume Enhancement Assistant Startup Script

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

echo "========================================================"
echo " Starting AI Resume Pro - Full Stack Application"
echo "========================================================"

# Start backend
echo "Starting FastAPI Backend on http://127.0.0.1:8000..."
cd "$DIR/backend"
"$DIR/backend/venv/bin/uvicorn" app.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Start frontend
echo "Starting React Frontend on http://localhost:5173..."
cd "$DIR/frontend"
npm run dev -- --host &
FRONTEND_PID=$!

echo "========================================================"
echo " Applications Running:"
echo " - Frontend: http://localhost:5173"
echo " - Backend API: http://127.0.0.1:8000/docs"
echo " Press Ctrl+C to stop both processes"
echo "========================================================"

cleanup() {
    echo "Stopping servers..."
    kill $BACKEND_PID
    kill $FRONTEND_PID
    exit
}

trap cleanup INT TERM

wait
