# 📊 Google Sheets Database Integration

Your Levi wishes app now has Google Sheets integration! This allows you to:
- ✅ Automatically sync new wishes to Google Sheets
- ✅ Manually export all wishes to Google Sheets
- ✅ Import wishes from Google Sheets
- ✅ Use Google Sheets as a live database backup
- ✅ Edit wishes directly in Google Sheets and import them

## 🚀 Quick Start

### 1. Set Up Google Sheets (One-time setup)

Follow the detailed guide: `server/GOOGLE_SHEETS_SETUP.md`

**Quick summary:**
1. Create a Google Cloud project
2. Enable Google Sheets API
3. Create a service account
4. Download the credentials JSON file
5. Create a Google Sheet and share it with the service account

### 2. Configure Your Server

Create `server/.env` file:
```env
PORT=3001
GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
```

### 3. Place Your Credentials

Move the downloaded `google-credentials.json` file to the `server/` folder.

### 4. Start the Server

```bash
cd server
npm start
```

You should see:
```
🎉 Wishes API running on http://localhost:3001
✅ Google Sheets integration initialized
📊 Google Sheets: Enabled
```

## 🎯 How It Works

### Automatic Sync
Every time someone submits a new wish through your app, it's automatically added to both:
- Local `wishes.json` file
- Google Sheets (if configured)

### Manual Sync via Admin Panel
Access the admin panel at: **http://localhost:5173?admin** (or `/admin`)

You can:
- **Sync to Google Sheets**: Push all local wishes to Google Sheets
- **Import from Google Sheets**: Pull wishes from Google Sheets to local database

### API Endpoints

```bash
# Sync all wishes to Google Sheets
POST http://localhost:3001/api/sync-to-sheets

# Import wishes from Google Sheets
POST http://localhost:3001/api/import-from-sheets

# Normal wish endpoints (auto-sync to sheets)
GET  http://localhost:3001/api/wishes
POST http://localhost:3001/api/wishes
```

## 📋 Google Sheets Format

Your Google Sheet will have these columns:

| ID | Sender Name | Role | Message | Created At | Accent Color |
|----|-------------|------|---------|------------|--------------|
| wish-123... | John Doe | Friend | Happy Birthday! | 2024-... | #CBE4F9 |

## 🔧 Usage Scenarios

### Scenario 1: Initial Setup
You have existing wishes in `wishes.json` and want to push them to Google Sheets:
1. Set up Google Sheets integration
2. Go to admin panel
3. Click "Sync to Google Sheets"

### Scenario 2: Manual Edits
You want to edit wishes directly in Google Sheets:
1. Edit the Google Sheet
2. Go to admin panel
3. Click "Import from Google Sheets"
4. New/updated wishes will be merged (no duplicates)

### Scenario 3: Backup
You want to keep Google Sheets as a live backup:
- Just let it run! New wishes auto-sync
- Periodically click "Sync to Google Sheets" to ensure everything is backed up

### Scenario 4: Multiple Devices
You're updating the app from different places:
- Each device syncs to the same Google Sheet
- Use "Import from Google Sheets" to get the latest wishes

## ⚙️ Configuration Options

### Environment Variables

```env
# Required for Google Sheets
GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json

# Optional
PORT=3001
```

### Frontend Configuration

Add to your `.env` file in the root:
```env
VITE_API_URL=http://localhost:3001
```

## 🛡️ Security

**Important:**
- ✅ `google-credentials.json` is in `.gitignore`
- ✅ Never commit credentials to version control
- ✅ Only share the sheet with the service account
- ✅ Keep your service account email private

## 🐛 Troubleshooting

### "Google Sheets: Disabled" in console
- Check if `google-credentials.json` exists in `server/` folder
- Verify `.env` file has correct `GOOGLE_SHEET_ID`
- Make sure credentials file path in `.env` is correct

### "The caller does not have permission"
- Share the Google Sheet with your service account email
- Give it **Editor** permissions
- Service account email is in the credentials JSON file

### Wishes not syncing
- Check server console for errors
- Verify the sheet exists and is accessible
- Make sure the API endpoints are working (test with curl/Postman)

### Cannot access admin panel
- Make sure you're using the correct URL: `?admin` or `/admin`
- Check if the frontend is running
- Verify imports in `App.tsx`

## 📦 Dependencies Added

```json
{
  "googleapis": "^140.0.0"
}
```

## 🎨 Files Created/Modified

### New Files:
- `server/sheetsService.js` - Google Sheets integration service
- `server/GOOGLE_SHEETS_SETUP.md` - Setup guide
- `server/.env.example` - Environment template
- `server/.gitignore` - Security
- `pages/admin.tsx` - Admin panel UI
- `README_SHEETS_INTEGRATION.md` - This file

### Modified Files:
- `server/index.js` - Added Google Sheets endpoints and auto-sync
- `src/App.tsx` - Added admin route

## 💡 Tips

1. **Regular Backups**: Click "Sync to Google Sheets" daily/weekly
2. **Collaboration**: Multiple people can view the Google Sheet
3. **Data Analysis**: Use Google Sheets formulas and charts on your wishes data
4. **Export**: Download the Google Sheet as Excel/CSV anytime
5. **History**: Google Sheets keeps version history

## 🚀 Next Steps

1. Set up Google Sheets following the guide
2. Test the integration locally
3. Access admin panel at `localhost:5173?admin`
4. When deploying, set environment variables on your hosting platform

## 📞 Support

If you run into issues:
1. Check the troubleshooting section above
2. Review `server/GOOGLE_SHEETS_SETUP.md`
3. Check server console logs for specific errors
4. Verify Google Cloud Console settings

---

Made with ❤️ for Levi's 1st Birthday & Christening
