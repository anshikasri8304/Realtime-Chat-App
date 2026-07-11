# Real-Time Chat Application

Built with React (Vite) frontend and Node.js + Express + Socket.io backend.

## Features
- Send/receive messages instantly via Socket.io
- Chat history persists after refresh (REST API)
- Message timestamps
- Username-based dummy login
- Typing indicator
- Online/offline user status

## Project Structure
chat-app/
├── backend/   (Express + Socket.io + MongoDB with in-memory fallback)
└── frontend/  (React + Vite + Socket.io-client)

## Setup Instructions

### Backend
cd backend
npm install
npm run dev       # runs on http://localhost:5000

### Frontend
cd frontend
npm install
npm run dev       # runs on http://localhost:5173

## Environment Variables

**backend/.env**
- `PORT=5000`
- `MONGO_URI` (optional — falls back to in-memory storage if not set/unreachable)
- `CLIENT_ORIGIN=http://localhost:5173`

**frontend/.env**
- `VITE_API_URL=http://localhost:5000`

## Design Decisions
- Single global chat room for simplicity
- REST + Socket.io hybrid: messages are saved via POST, then broadcast via Socket.io to all clients (including sender) to keep DB and real-time view in sync
- MongoDB with automatic in-memory fallback so the app runs without a DB setup
- Dummy username-only auth, no passwords/JWT

## Assumptions
- Usernames aren't unique/enforced (demo login only)
- Chat history capped at last 500 messages
- No message edit/delete