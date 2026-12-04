# 🎂 Levi's 1st Birthday & Christening - Wishes App

A beautiful interactive web app for collecting birthday wishes, now with Google Sheets integration for easy data management and backup.

## 🌟 Features

- 🎨 Beautiful, animated UI
- 💌 Interactive envelope opening animation
- 📝 Guest wish submission with custom styling
- 📊 **Google Sheets integration** - Auto-sync and backup
- 🎛️ Admin panel for data management
- 📱 Fully responsive design
- 🔄 Real-time wish display

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```powershell
# Clone or navigate to the project
cd c:\Users\Lea\Levi\leviboy

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### Running Locally

```powershell
# Terminal 1 - Start Backend
cd server
npm start

# Terminal 2 - Start Frontend
npm run dev
```

Access the app at:
- **Main site:** http://localhost:5173
- **Admin panel:** http://localhost:5173?admin
- **API:** http://localhost:3001

## 📊 Google Sheets Integration (Optional)

### Why Google Sheets?
- ✅ Automatic cloud backup of all wishes
- ✅ Easy data export to Excel/CSV
- ✅ Share with family in real-time
- ✅ Use Google Sheets formulas for analysis
- ✅ View and edit wishes from anywhere

### Setup Google Sheets (20 minutes)

**📖 Detailed Guide:** See [`GET_STARTED.md`](GET_STARTED.md)

**Quick Steps:**
1. Create Google Cloud project
2. Enable Google Sheets API
3. Create service account & download credentials
4. Create a Google Sheet and share with service account
5. Configure `.env` file in `server/` folder
6. Run `node server/test-sheets.js` to verify

**Without Google Sheets:**
The app works perfectly fine without it! Wishes are saved to `server/wishes.json`.

## 📁 Project Structure

```
leviboy/
├── 📄 README.md                          # This file
├── 📄 GET_STARTED.md                     # Google Sheets setup guide
├── 📄 QUICK_REFERENCE.md                 # Command reference
├── 📄 package.json                       # Frontend dependencies
│
├── pages/                                # React pages
│   ├── landing.tsx                       # Landing page
│   ├── envelope.tsx                      # Interactive envelope
│   ├── invitation.tsx                    # Main invitation & wishes
│   └── admin.tsx                         # Admin panel (NEW!)
│
├── src/
│   ├── App.tsx                           # Main app router
│   ├── main.tsx                          # Entry point
│   └── index.css                         # Global styles
│
└── server/                               # Backend API
    ├── index.js                          # Express server
    ├── sheetsService.js                  # Google Sheets integration (NEW!)
    ├── wishes.json                       # Local database
    ├── .env                              # Configuration (create this)
    ├── .env.example                      # Configuration template
    ├── google-credentials.json           # Service account (download)
    ├── test-sheets.js                    # Test script (NEW!)
    ├── GOOGLE_SHEETS_SETUP.md            # Detailed setup guide (NEW!)
    └── package.json                      # Backend dependencies
```

## 🎯 Usage

### For Guests
1. Visit the main site
2. Click through the envelope animation
3. View the invitation
4. Submit a birthday wish
5. See all wishes from other guests

### For Admins
1. Visit `?admin` route
2. **Sync to Google Sheets**: Push all wishes to cloud
3. **Import from Google Sheets**: Pull wishes from cloud
4. Use for backups and data management

## 🔧 Configuration

### Environment Variables

Create `server/.env`:

```env
PORT=3001
GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
```

### Frontend Environment (Optional)

Create `.env` in root:

```env
VITE_API_URL=http://localhost:3001
```

## 📡 API Endpoints

### Wishes
- `GET /api/wishes` - Get all wishes
- `POST /api/wishes` - Create a new wish (auto-syncs to sheets)

### Google Sheets Sync
- `POST /api/sync-to-sheets` - Push all wishes to Google Sheets
- `POST /api/import-from-sheets` - Import wishes from Google Sheets

## 🛠️ Development

### Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** JSON file (local) + Google Sheets (cloud)
- **Animations:** Lucide React icons, CSS animations

### Scripts

```json
{
  "dev": "vite",                    // Start dev server
  "build": "vite build",            // Build for production
  "preview": "vite preview"         // Preview production build
}
```

**Backend scripts:**
```json
{
  "start": "node index.js",         // Start API server
  "test-sheets": "node test-sheets.js"  // Test Google Sheets
}
```

## 🧪 Testing

### Test Google Sheets Integration
```powershell
cd server
node test-sheets.js
```

### Test API Endpoints
```powershell
# Get all wishes
curl http://localhost:3001/api/wishes

# Create a wish
curl -X POST http://localhost:3001/api/wishes \
  -H "Content-Type: application/json" \
  -d '{"senderName":"Test","roleLabel":"Friend","message":"Hello!"}'
```

## 🚢 Deployment

### Deploy to Vercel (Frontend)
```powershell
npm run build
vercel deploy
```

### Deploy to Heroku (Backend)
```powershell
cd server
heroku create levi-wishes-api
git push heroku main
```

**Environment Variables for Production:**
- Set `GOOGLE_SHEET_ID` in your hosting platform
- Upload `google-credentials.json` securely
- Set `VITE_API_URL` to your production API URL

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **[GET_STARTED.md](GET_STARTED.md)** | Step-by-step Google Sheets setup |
| **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** | Commands and API reference |
| **[SETUP_SUMMARY.md](SETUP_SUMMARY.md)** | What was added for Google Sheets |
| **[README_SHEETS_INTEGRATION.md](README_SHEETS_INTEGRATION.md)** | Detailed integration guide |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | Technical architecture |
| **[server/GOOGLE_SHEETS_SETUP.md](server/GOOGLE_SHEETS_SETUP.md)** | Google Cloud setup |

## 🔐 Security

- ✅ Credentials in `.gitignore`
- ✅ Service account with minimal permissions
- ✅ CORS enabled for specific origins
- ✅ Input validation on all endpoints
- ✅ No sensitive data in code

**Never commit:**
- `google-credentials.json`
- `.env` files

## 🐛 Troubleshooting

### Google Sheets not working?
1. Run: `node server/test-sheets.js`
2. Check server logs for "Google Sheets: Enabled"
3. Verify credentials file exists
4. Confirm spreadsheet is shared with service account

### Admin panel not loading?
1. Try: `http://localhost:5173/?admin`
2. Check browser console (F12)
3. Verify `pages/admin.tsx` exists
4. Restart dev server

### API errors?
1. Check if server is running: `http://localhost:3001/api/wishes`
2. Verify CORS settings
3. Check server console logs

## 🤝 Contributing

This is a personal project for Levi's birthday, but feel free to fork and adapt for your own events!

## 📝 License

Personal use only. Made with ❤️ for Levi's special day.

## 🎉 Acknowledgments

- Built with React, Express, and Google Sheets API
- Icons by Lucide React
- Styled with Tailwind CSS

---

## 🎊 Celebration Details

**Event:** Levi's 1st Birthday & Christening
**Date:** [Your event date]
**Made with love by:** Tita Lea and family

---

## 📞 Support

For technical issues:
1. Check the documentation files listed above
2. Run the test scripts
3. Review server logs
4. Check the troubleshooting sections

---

**Happy Birthday, Levi! 🎂🎈**

May your first year be filled with joy, love, and wonderful memories!
