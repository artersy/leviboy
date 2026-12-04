# 📋 Quick Reference Card

## 🎯 Access Points

| What | URL | Purpose |
|------|-----|---------|
| **Main App** | `http://localhost:5173` | Birthday invitation site |
| **Admin Panel** | `http://localhost:5173?admin` | Sync controls |
| **API Server** | `http://localhost:3001` | Backend server |

---

## ⚡ Common Commands

### Start the App
```powershell
# Terminal 1 - Backend
cd c:\Users\Lea\Levi\leviboy\server
npm start

# Terminal 2 - Frontend
cd c:\Users\Lea\Levi\leviboy
npm run dev
```

### Test Google Sheets
```powershell
cd c:\Users\Lea\Levi\leviboy\server
node test-sheets.js
```

### Install Dependencies
```powershell
# Frontend
cd c:\Users\Lea\Levi\leviboy
npm install

# Backend
cd c:\Users\Lea\Levi\leviboy\server
npm install
```

---

## 📁 Important File Locations

```
c:\Users\Lea\Levi\leviboy\
│
├── 📄 GET_STARTED.md                     ← START HERE!
├── 📄 SETUP_SUMMARY.md                   ← What was added
├── 📄 README_SHEETS_INTEGRATION.md       ← Full guide
│
└── server/
    ├── 📄 .env                           ← Your config (create this!)
    ├── 🔐 google-credentials.json        ← Service account (download!)
    ├── 📄 wishes.json                    ← Local database
    ├── 📄 GOOGLE_SHEETS_SETUP.md         ← Google Cloud guide
    └── 📄 test-sheets.js                 ← Test script
```

---

## 🔧 Configuration Template

### `.env` file (create in `server/` folder)
```env
PORT=3001
GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
```

---

## 🌐 API Endpoints

### GET /api/wishes
```bash
curl http://localhost:3001/api/wishes
```
Returns all wishes as JSON.

### POST /api/wishes
```bash
curl -X POST http://localhost:3001/api/wishes \
  -H "Content-Type: application/json" \
  -d '{
    "senderName": "John Doe",
    "roleLabel": "Friend",
    "message": "Happy Birthday!",
    "accentBg": "#CBE4F9"
  }'
```
Creates a new wish (auto-syncs to sheets).

### POST /api/sync-to-sheets
```bash
curl -X POST http://localhost:3001/api/sync-to-sheets
```
Push all wishes from JSON to Google Sheets.

### POST /api/import-from-sheets
```bash
curl -X POST http://localhost:3001/api/import-from-sheets
```
Pull wishes from Google Sheets to JSON.

---

## 🔍 Troubleshooting Quick Checks

### Is Google Sheets enabled?
```powershell
cd server
npm start
# Look for: "📊 Google Sheets: Enabled"
```

### Does credentials file exist?
```powershell
Test-Path c:\Users\Lea\Levi\leviboy\server\google-credentials.json
```

### Is .env configured?
```powershell
Get-Content c:\Users\Lea\Levi\leviboy\server\.env
```

### Test the integration
```powershell
cd server
node test-sheets.js
```

---

## 🎨 Admin Panel Features

### Sync to Google Sheets
- Pushes all local wishes to Google Sheets
- Replaces all data in sheet
- Use for: Initial setup, backups

### Import from Google Sheets
- Pulls wishes from Google Sheets
- Merges without duplicates
- Use for: After manual edits, syncing devices

---

## 🗄️ Data Structure

```typescript
interface Wish {
  id: string;           // "wish-1234567890123"
  senderName: string;   // "John Doe"
  roleLabel: string;    // "Friend", "Family", or "Guest"
  message: string;      // The birthday wish
  createdAt: string;    // ISO timestamp
  accentBg: string;     // Hex color code
}
```

---

## 🔐 Security Checklist

- ✅ `google-credentials.json` in `.gitignore`
- ✅ `.env` in `.gitignore`
- ✅ Service account has minimal permissions
- ✅ Google Sheet shared only with service account
- ✅ No credentials in code

---

## 🚨 Error Messages & Solutions

### "Google credentials file not found"
**Solution:** Place `google-credentials.json` in `server/` folder

### "The caller does not have permission"
**Solution:** Share Google Sheet with service account email (Editor access)

### "Cannot find module 'googleapis'"
**Solution:** `cd server && npm install`

### "GOOGLE_SHEET_ID is not defined"
**Solution:** Create `.env` file with correct spreadsheet ID

---

## 📊 Google Sheet Structure

```
Row 1: | ID | Sender Name | Role | Message | Created At | Accent Color |
Row 2: | wish-123... | John Doe | Friend | Happy B-day! | 2024-... | #CBE4F9 |
```

---

## 🎯 Workflow Examples

### First Time Setup
1. Follow `GET_STARTED.md`
2. Run `node test-sheets.js`
3. Start servers
4. Visit `localhost:5173?admin`
5. Click "Sync to Google Sheets"

### Daily Use
- Wishes auto-sync when submitted
- Optionally sync manually for backup

### Manual Editing
1. Edit Google Sheet directly
2. Go to admin panel
3. Click "Import from Google Sheets"

### Multiple Devices
1. Device A: Edit wishes
2. Device A: Click "Sync to Google Sheets"
3. Device B: Click "Import from Google Sheets"

---

## 📚 Documentation Index

| Document | Use When |
|----------|----------|
| `GET_STARTED.md` | Setting up for first time |
| `GOOGLE_SHEETS_SETUP.md` | Google Cloud configuration |
| `SETUP_SUMMARY.md` | Understanding what was added |
| `README_SHEETS_INTEGRATION.md` | Learning how to use features |
| `ARCHITECTURE.md` | Understanding technical details |
| `QUICK_REFERENCE.md` | Quick lookup (this file!) |

---

## 💾 Backup Strategy

### Automatic Backups
- New wishes → Both JSON and Sheets

### Manual Backups
- Click "Sync to Google Sheets" in admin panel
- Download Google Sheet as Excel/CSV

### Restore
- If JSON lost: Click "Import from Google Sheets"
- If Sheet lost: Click "Sync to Google Sheets"

---

## 🎉 Success Indicators

| Indicator | Meaning |
|-----------|---------|
| `📊 Google Sheets: Enabled` | Integration working |
| `✅ Synced wish X to Google Sheets` | Auto-sync working |
| Green success message | Manual sync completed |
| Data in Google Sheet | Everything working! |

---

## 🔗 Important Links

- [Google Cloud Console](https://console.cloud.google.com/)
- [Google Sheets](https://sheets.google.com)
- [Google Sheets API Docs](https://developers.google.com/sheets/api)

---

## 📞 Get Help

1. Check the error message
2. Look it up in this reference
3. Read the relevant documentation
4. Run `node test-sheets.js`
5. Check server logs

---

## 🎊 Tips & Tricks

💡 **Pro Tip:** Bookmark the admin panel for quick access
💡 **Pro Tip:** Share view-only access to Google Sheet with family
💡 **Pro Tip:** Use Google Sheets formulas to count wishes by role
💡 **Pro Tip:** Export Google Sheet to Excel for offline viewing
💡 **Pro Tip:** Set up a weekly "Sync to Sheets" reminder

---

**Last Updated:** 2024
**Made with ❤️ for Levi's Special Day**
