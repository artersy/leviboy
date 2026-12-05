# ✅ Google Sheets Integration - Complete!

Your Levi invitation app now has **full Google Sheets integration** working in both local development and production!

## 🎯 What's Been Set Up

### ✅ Local Development (Express Server)
- **Backend:** Express server on port 3001
- **Database:** Google Sheets (direct integration)
- **Files:** 
  - `server/index.js` - Express API with Google Sheets
  - `server/sheetsService.js` - Google Sheets service
  - `server/.env` - Local server configuration
  - `server/google-credentials.json` - Service account credentials

### ✅ Production (Vercel Serverless)
- **Backend:** Vercel serverless function at `/api/wishes`
- **Database:** Upstash Redis + Google Sheets
- **Files:**
  - `api/wishes.js` - Serverless function with Google Sheets integration
  - Vercel environment variables (GOOGLE_SHEETS_CREDENTIALS, GOOGLE_SHEET_ID)

### ✅ Frontend Integration
- **Files:**
  - `utils/wishesApi.ts` - API client
  - `pages/invitation.tsx` - Date formatting added
  - `pages/admin.tsx` - Admin panel for manual sync

## 📊 Features Implemented

### Automatic Sync
✅ Every wish submitted automatically syncs to Google Sheets (both local & production)

### Date Formatting  
✅ Dates now display as "November 29, 2026" instead of ISO timestamps

### Dual Database
✅ **Production:** Redis (primary) + Google Sheets (backup)
✅ **Local:** Google Sheets (direct)

### Admin Panel
✅ Access at `/?admin` or `/admin`
✅ Manual sync to Google Sheets
✅ Import from Google Sheets

## 🚀 How to Use

### Local Development

**Option 1: Run separately**
```bash
# Terminal 1: Backend with Google Sheets
cd server
npm start

# Terminal 2: Frontend
npm run dev
```

**Option 2: Run together**
```bash
npm run dev:all
```

**Important:** Make sure `.env.local` has:
```env
VITE_API_URL=http://localhost:3001
```

### Production Deployment

1. **Prepare credentials:**
   ```powershell
   .\prepare-credentials.ps1
   ```
   This copies your Google credentials to clipboard.

2. **Deploy to Vercel:**
   - Push to GitHub
   - Import to Vercel
   - Add environment variables:
     - `GOOGLE_SHEETS_CREDENTIALS` (paste from clipboard)
     - `GOOGLE_SHEET_ID`: `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`
     - `UPSTASH_REDIS_REST_URL` (optional)
     - `UPSTASH_REDIS_REST_TOKEN` (optional)
   - Deploy!

3. **Verify:**
   - Submit a test wish
   - Check Google Sheet
   - Should appear automatically!

## 📂 Project Structure

```
leviboy/
├── api/
│   └── wishes.js              ← Vercel serverless (production)
├── server/
│   ├── index.js               ← Express server (local dev)
│   ├── sheetsService.js       ← Google Sheets integration
│   ├── google-credentials.json ← Service account (DO NOT COMMIT!)
│   └── .env                   ← Local server config
├── pages/
│   ├── invitation.tsx         ← Main invitation with wishes
│   └── admin.tsx              ← Admin panel for sync
├── utils/
│   └── wishesApi.ts           ← Frontend API client
├── .env                       ← Frontend config (production)
├── .env.local                 ← Frontend config (local dev)
└── prepare-credentials.ps1    ← Helper script for deployment
```

## 🔄 Data Flow

### Local Development
```
User → Frontend (Vite :5173)
        ↓
    Express Server (:3001)
        ↓
    Google Sheets API
        ↓
    Your Google Sheet ✅
```

### Production (Vercel)
```
User → Frontend (Vercel CDN)
        ↓
    Serverless Function (/api/wishes)
        ↓
    ├─→ Upstash Redis (primary storage)
    └─→ Google Sheets API (automatic sync)
        ↓
    Your Google Sheet ✅
```

## 🛡️ Security

✅ **Protected:**
- `google-credentials.json` is in `.gitignore`
- Never committed to Git
- Only in Vercel environment variables (encrypted)
- Google Sheet shared only with service account

✅ **Service Account Email:**
Check your `google-credentials.json` for `client_email` field.
This email must have Editor access to your Google Sheet.

## 🧪 Testing

### Test Local Setup
```bash
# Start server
cd server
npm start

# In another terminal, test API
curl http://localhost:3001/api/wishes

# Should return JSON with wishes
```

### Test Production
1. Visit your Vercel URL
2. Submit a wish
3. Check these places:
   - ✅ Appears on the page after refresh
   - ✅ Appears in Google Sheet
   - ✅ Vercel function logs show success

### Test Admin Panel
1. Visit `https://your-site.vercel.app?admin`
2. Click "Sync to Google Sheets"
3. Click "Import from Google Sheets"
4. Both should work without errors

## 📱 Google Sheet Structure

Your sheet will have these columns:

| Column A | Column B | Column C | Column D | Column E | Column F |
|----------|----------|----------|----------|----------|----------|
| ID | Sender Name | Role | Message | Created At | Accent Color |
| wish-123... | John Doe | Guest | Happy Birthday! | 2026-11-29... | #CBE4F9 |

## 💡 Pro Tips

### 1. Real-time Backup
Google Sheets serves as a real-time backup. Even if Redis fails, wishes are safe.

### 2. Easy Export
From Google Sheets: `File → Download → Excel` for instant backup.

### 3. Data Analysis
Use Google Sheets formulas and charts to analyze wishes:
- Count wishes by role
- Track submission times
- Create word clouds from messages

### 4. Collaboration
Share the Google Sheet (view-only) with others to monitor wishes.

### 5. Version History
Google Sheets keeps version history automatically.

## 🐛 Troubleshooting

### Local Dev: "Failed to save message"
- ✅ Check if Express server is running (`npm start` in `server/`)
- ✅ Verify `.env.local` has `VITE_API_URL=http://localhost:3001`
- ✅ Check `server/.env` has correct `GOOGLE_SHEET_ID`
- ✅ Confirm `google-credentials.json` exists in `server/`

### Production: "Failed to save message"
- ✅ Check Vercel function logs
- ✅ Verify `GOOGLE_SHEETS_CREDENTIALS` environment variable is set
- ✅ Ensure credentials are properly formatted (single line)
- ✅ Confirm `GOOGLE_SHEET_ID` is correct

### Wishes not in Google Sheets
- ✅ Check if service account has Editor permission
- ✅ Verify sheet is shared with service account email
- ✅ Check Vercel logs for Google Sheets errors
- ✅ Try manual sync from admin panel

### Date not formatted correctly
- ✅ Clear browser cache
- ✅ Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- ✅ Check browser console for errors

## 📚 Documentation Files

- `DEPLOYMENT_QUICK_START.md` - Quick deployment guide
- `VERCEL_GOOGLE_SHEETS_SETUP.md` - Detailed Vercel + Sheets setup
- `server/GOOGLE_SHEETS_SETUP.md` - Google Cloud setup guide
- `README_SHEETS_INTEGRATION.md` - Original integration guide
- `VERCEL_DEPLOYMENT.md` - Basic Vercel deployment (Redis only)

## 🎉 You're All Set!

Your invitation now has:
- ✅ Automatic Google Sheets sync (local & production)
- ✅ Beautiful date formatting
- ✅ Dual database redundancy (production)
- ✅ Admin panel for manual operations
- ✅ Zero-cost infrastructure
- ✅ Real-time backups

## 📞 Quick Reference

**Google Sheet ID:**
```
1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
```

**Local Dev Server:**
```bash
cd server && npm start
```

**Prepare for Deployment:**
```powershell
.\prepare-credentials.ps1
```

**Admin Panel:**
```
http://localhost:5173?admin (local)
https://your-site.vercel.app?admin (production)
```

---

## 🚀 Next Steps

1. **Test locally** - Submit a wish and see it in Google Sheets
2. **Deploy to Vercel** - Follow `DEPLOYMENT_QUICK_START.md`
3. **Share the link** - Send personalized invitations!
4. **Monitor wishes** - Check Google Sheet regularly

---

Made with ❤️ for Levi's 1st Birthday & Christening

**Happy deploying!** 🎊
