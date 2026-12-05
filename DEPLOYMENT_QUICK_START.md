# 🚀 Quick Deployment Guide

## 🎯 Goal
Deploy your Levi invitation to Vercel with Google Sheets integration so wishes are automatically saved to your spreadsheet.

## ⚡ Quick Steps (5 minutes)

### 1️⃣ Prepare Google Credentials

Run this script in PowerShell:
```powershell
.\prepare-credentials.ps1
```

This will:
- ✅ Format your Google credentials for Vercel
- ✅ Copy them to your clipboard
- ✅ Show you the Sheet ID to use

### 2️⃣ Push to GitHub

```bash
git add .
git commit -m "Add Google Sheets integration"
git push
```

### 3️⃣ Deploy to Vercel

1. Go to **https://vercel.com**
2. Click **"Add New Project"**
3. Import your GitHub repository
4. **Before deploying**, add these environment variables:

**Required:**
- `GOOGLE_SHEETS_CREDENTIALS` = (paste from clipboard)
- `GOOGLE_SHEET_ID` = `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`

**Optional (for extra backup):**
- `UPSTASH_REDIS_REST_URL` = (your Upstash URL)
- `UPSTASH_REDIS_REST_TOKEN` = (your Upstash token)

5. Click **"Deploy"**

### 4️⃣ Test

1. Visit your deployed site
2. Submit a test wish
3. Check your Google Sheet - it should appear!

## 📊 How It Works

### Production (Vercel)
```
Wish submitted → Vercel Function → Redis + Google Sheets
```

### Local Development
```
Wish submitted → Express Server (port 3001) → Google Sheets
```

## 🔄 Local Development

To work locally with Google Sheets:

```bash
# Terminal 1: Start backend
cd server
npm start

# Terminal 2: Start frontend
npm run dev
```

Or use the combined command:
```bash
npm run dev:all
```

**Important:** For local dev, set in `.env.local`:
```
VITE_API_URL=http://localhost:3001
```

For production deployment, make sure `.env` has:
```
VITE_API_URL=
```

## 🛠️ Environment Variables Summary

### Local Development (`.env.local`)
```env
VITE_API_URL=http://localhost:3001
```

### Production (Vercel Dashboard)
```env
GOOGLE_SHEETS_CREDENTIALS=(single-line JSON)
GOOGLE_SHEET_ID=1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
UPSTASH_REDIS_REST_URL=(optional)
UPSTASH_REDIS_REST_TOKEN=(optional)
```

### Backend Server (`server/.env`)
```env
PORT=3001
GOOGLE_SHEET_ID=1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
```

## 📱 Sharing Links

Base URL:
```
https://your-site.vercel.app
```

Personalized invites:
```
https://your-site.vercel.app/?&John-Doe&2
https://your-site.vercel.app/?&ninong-Mike-Santos&1
https://your-site.vercel.app/?&ninang-Maria-Cruz&2
```

Format: `?&Name-With-Hyphens&NumberOfSeats`

## ✅ Verification Checklist

After deployment, verify:

- [ ] Site loads correctly
- [ ] Can submit a wish
- [ ] Wish appears on the page after refresh
- [ ] Wish appears in Google Sheet
- [ ] No console errors (F12)
- [ ] Personalized links work (test with `?&Test-Name&1`)

## 🐛 Common Issues

### "Failed to save your message"
- Check Vercel function logs
- Verify environment variables are set
- Make sure Google Sheet is shared with service account

### Wishes don't appear in Google Sheets
- Check if `GOOGLE_SHEETS_CREDENTIALS` is properly formatted (single line)
- Verify Sheet ID is correct
- Confirm service account has Editor permission on the sheet

### Local development not working
- Make sure Express server is running (`cd server && npm start`)
- Verify `.env.local` has `VITE_API_URL=http://localhost:3001`
- Check `server/.env` has correct credentials

## 📚 Detailed Guides

- **Full Vercel Setup:** `VERCEL_GOOGLE_SHEETS_SETUP.md`
- **Google Sheets Setup:** `server/GOOGLE_SHEETS_SETUP.md`
- **Redis Only Deployment:** `VERCEL_DEPLOYMENT.md`

## 💰 Cost

**$0 per month** - Everything is free tier!

- Vercel: Free hosting + serverless functions
- Google Sheets: Free forever
- Upstash Redis: Free tier (10k commands/day)

## 🎉 That's It!

Your invitation is now live with automatic Google Sheets integration!

Wishes will be saved to both:
1. ✅ Upstash Redis (if configured)
2. ✅ Google Sheets (automatic backup)

---

Made with ❤️ for Levi's 1st Birthday & Christening
