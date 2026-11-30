# 🎉 Levi Amsthrven's 1st Birthday & Christening Invitation

A beautiful, interactive digital invitation for Levi's first birthday and christening celebration with a persistent guest wishes feature.

## ✨ Features

- 🎨 Beautiful pastel sports-themed design
- 📅 Live countdown to the event
- 📸 12-month milestone photo gallery
- 💬 **Guest wishes/messages that persist across all visitors**
- 📍 Venue information with Google Maps integration
- 📆 Add to Google Calendar functionality
- 👔 Dress code information
- 📱 Fully responsive design

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm

### Option 1: Run with PowerShell Script (Easiest)

1. Open PowerShell in the project folder
2. Run:
   ```powershell
   .\start-dev.ps1
   ```

This will automatically start both the backend API and frontend dev server in separate windows.

### Option 2: Manual Setup

1. **Install dependencies for the main project:**
   ```bash
   npm install
   ```

2. **Install dependencies for the backend server:**
   ```bash
   cd server
   npm install
   cd ..
   ```

3. **Start the backend server (in one terminal):**
   ```bash
   cd server
   npm run dev
   ```

4. **Start the frontend (in another terminal):**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## 📁 Project Structure

```
leviboy/
├── pages/
│   └── invitation.tsx          # Main invitation page
├── server/
│   ├── index.js               # Backend API server
│   ├── package.json           # Server dependencies
│   ├── wishes.json            # Persistent wishes storage (auto-created)
│   └── README.md              # Server documentation
├── utils/
│   └── wishesApi.ts           # API client utilities
├── assets/                    # Images and static assets
├── .env                       # Environment configuration
├── start-dev.ps1             # PowerShell startup script
└── package.json              # Main project dependencies
```

## 🔧 Configuration

The `.env` file contains the API URL configuration:

```env
VITE_API_URL=http://localhost:3001
```

For production, update this to your deployed backend URL.

## 💾 Guest Wishes Backend

Guest wishes are now stored persistently on the backend server instead of localStorage. This means:

- ✅ All visitors see the same messages
- ✅ Messages persist even after clearing browser data
- ✅ Real-time updates across all users
- ✅ Messages are stored in `server/wishes.json`

### API Endpoints

- **GET /api/wishes** - Retrieve all wishes
- **POST /api/wishes** - Submit a new wish

See `server/README.md` for detailed API documentation.

## 🎨 Customization

### Personalized Invites

You can personalize invites with URL parameters:

```
http://localhost:5173/?&John-Doe&2
```

Format: `?&{Name}&{Number-of-Seats}`

For godparents, prefix with "ninong" or "ninang":
```
http://localhost:5173/?&ninongJohn-Doe&2
http://localhost:5173/?&ninangJane-Smith&1
```

## 🚀 Production Deployment

### Frontend (Vite)

Deploy to Vercel, Netlify, or any static hosting:

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder

3. Update `.env` with your production API URL

### Backend (Express)

Deploy to Railway, Render, Heroku, or any Node.js hosting:

1. Push the `server/` folder to your hosting service
2. Set environment variable `PORT` if required
3. Update frontend's `VITE_API_URL` to point to deployed backend

### Recommended: Use a Database for Production

For production, consider replacing `wishes.json` with a proper database:
- MongoDB (with Mongoose)
- PostgreSQL (with Prisma)
- Supabase
- Firebase Firestore

## 📝 License

Personal project for Levi Amsthrven's celebration.

## 🎊 Event Details

- **Date:** December 12, 2026 (Saturday)
- **Time:** 1:00 PM onwards
- **Venue:** Kenny Rogers Roasters, Shaw Boulevard, Pasig City
- **Dress Code:** Pastel Paradise

---

Made with ❤️ for Levi's special day
