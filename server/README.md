# Levi's Wishes Backend Server

This is the backend API server that stores guest wishes/messages for Levi's invitation page.

## Features

- 📝 Store and retrieve guest wishes
- 💾 Persistent storage using JSON file
- 🔄 Real-time updates across all visitors
- 🌐 CORS enabled for frontend integration

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3001`

## API Endpoints

### GET /api/wishes
Retrieves all wishes stored in the system.

**Response:**
```json
[
  {
    "id": "wish-123456789",
    "senderName": "John Doe",
    "roleLabel": "Guest",
    "message": "Happy Birthday Levi!",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "accentBg": "#CBE4F9"
  }
]
```

### POST /api/wishes
Submits a new wish.

**Request Body:**
```json
{
  "senderName": "John Doe",
  "roleLabel": "Guest",
  "message": "Happy Birthday Levi!",
  "accentBg": "#CBE4F9"
}
```

**Response:**
```json
{
  "id": "wish-123456789",
  "senderName": "John Doe",
  "roleLabel": "Guest",
  "message": "Happy Birthday Levi!",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "accentBg": "#CBE4F9"
}
```

## Data Storage

Wishes are stored in `wishes.json` in the server directory. This file is created automatically on first run with two initial wishes from the family.

## Production Deployment

For production, consider:
1. Using a proper database (MongoDB, PostgreSQL, etc.)
2. Adding authentication/rate limiting
3. Deploying to a cloud service (Heroku, Railway, Vercel, etc.)
4. Setting up environment variables for configuration
