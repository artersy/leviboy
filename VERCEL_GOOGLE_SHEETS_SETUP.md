# 🚀 Vercel + Google Sheets Deployment Guide

Complete guide to deploy your Levi invitation with Google Sheets integration on Vercel.

## 📋 What You'll Need

- Vercel account (free)
- Google Cloud account (free)
- Your Google Sheets credentials JSON file
- Your Google Sheet ID

## 🎯 Step-by-Step Setup

### Step 1: Prepare Your Google Sheets Credentials

You should already have:
1. `server/google-credentials.json` file
2. Your Google Sheet ID: `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`

If you don't have these, follow the setup guide in `server/GOOGLE_SHEETS_SETUP.md` first.

### Step 2: Convert Credentials to Single Line

Vercel environment variables need to be on a single line. We'll convert the JSON file:

**Option A: Using PowerShell (Windows)**
```powershell
$json = Get-Content "server\google-credentials.json" -Raw | ConvertFrom-Json | ConvertTo-Json -Compress
Write-Output $json
```

**Option B: Using Online Tool**
1. Open your `server/google-credentials.json` file
2. Copy all the content
3. Go to: https://onlinetexttools.com/json-stringify-text
4. Paste your JSON
5. Copy the output (it will be one long line with escaped quotes)

**Option C: Manual**
Copy the content of `server/google-credentials.json` and remove all line breaks, keeping it as one line.

### Step 3: Deploy to Vercel

#### 3.1: Push to GitHub

```bash
cd c:\Users\Lea\Levi\leviboy
git add .
git commit -m "Add Google Sheets integration to Vercel"
git push
```

#### 3.2: Create Vercel Project

1. Go to https://vercel.com
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects settings:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Don't deploy yet!** Click **"Environment Variables"** first

### Step 4: Configure Environment Variables

Add these environment variables in Vercel:

#### Required Variables:

**1. GOOGLE_SHEET_ID**
- **Name:** `GOOGLE_SHEET_ID`
- **Value:** `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`
- **Environments:** ✅ Production, ✅ Preview, ✅ Development

**2. GOOGLE_SHEETS_CREDENTIALS**
- **Name:** `GOOGLE_SHEETS_CREDENTIALS`
- **Value:** (Paste the single-line JSON from Step 2)
- **Environments:** ✅ Production, ✅ Preview, ✅ Development

#### Optional (For Upstash Redis Backup):

**3. UPSTASH_REDIS_REST_URL** (optional)
- **Name:** `UPSTASH_REDIS_REST_URL`
- **Value:** Your Upstash Redis URL
- **Environments:** ✅ Production, ✅ Preview, ✅ Development

**4. UPSTASH_REDIS_REST_TOKEN** (optional)
- **Name:** `UPSTASH_REDIS_REST_TOKEN`
- **Value:** Your Upstash Redis token
- **Environments:** ✅ Production, ✅ Preview, ✅ Development

### Step 5: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (2-3 minutes)
3. Click **"Visit"** to see your live site!

Your site will be at: `https://leviboy-yourname.vercel.app`

## ✅ Testing the Integration

### Test 1: Submit a Wish

1. Visit your deployed site
2. Scroll to the bottom
3. Submit a test wish
4. Check your Google Sheet - it should appear there!

### Test 2: Verify API

Visit: `https://your-site.vercel.app/api/wishes`

You should see JSON with your wishes.

### Test 3: Check Logs

1. Go to Vercel dashboard → Your project
2. Click **"Functions"** tab
3. Click on the `api/wishes` function
4. Check logs for "✅ Google Sheets integration initialized"

## 🔧 How It Works

### Production Architecture

```
User submits wish
    ↓
Vercel Serverless Function (/api/wishes)
    ↓
├─→ Upstash Redis (primary storage)
└─→ Google Sheets (automatic sync & backup)
```

### Automatic Sync

Every new wish is:
1. ✅ Saved to Upstash Redis (instant)
2. ✅ Automatically synced to Google Sheets (backup)
3. ✅ Both happen on every submission

### Fallback Behavior

- If Redis fails → Wishes still work with initial data
- If Google Sheets fails → Wishes still save to Redis
- Both systems work independently for reliability

## 📊 Data Flow

### Local Development (using `npm run dev:all`)
```
Frontend → http://localhost:3001 → Express Server → Google Sheets
```

### Production (Vercel)
```
Frontend → /api/wishes → Vercel Function → Redis + Google Sheets
```

## 🔄 Making Updates

After deployment, any code changes:

```bash
git add .
git commit -m "Updated features"
git push
```

Vercel automatically rebuilds and redeploys!

## 🛡️ Security Notes

✅ **Safe:**
- Environment variables are encrypted in Vercel
- Credentials never exposed in frontend code
- Google Sheets only accessible by service account

❌ **Don't:**
- Never commit `google-credentials.json` to GitHub
- Never expose credentials in client-side code
- Keep `.gitignore` as is

## 🐛 Troubleshooting

### Wishes Not Syncing to Google Sheets

**Check 1: Verify Environment Variables**
1. Vercel Dashboard → Settings → Environment Variables
2. Make sure `GOOGLE_SHEETS_CREDENTIALS` and `GOOGLE_SHEET_ID` are set
3. Check for extra spaces or formatting issues

**Check 2: View Function Logs**
1. Vercel Dashboard → Functions → `api/wishes`
2. Look for errors in recent logs
3. Should see "✅ Google Sheets integration initialized"

**Check 3: Google Sheet Permissions**
1. Make sure the sheet is shared with your service account email
2. Email is in your credentials: `client_email` field
3. Permission must be **Editor**

**Check 4: Sheet Structure**
1. The sheet should auto-create "Wishes" tab
2. Check if headers exist: ID, Sender Name, Role, Message, Created At, Accent Color

### Build Errors

**Error: "Cannot find module 'googleapis'"**
- Run `npm install` locally
- Commit `package.json` and `package-lock.json`
- Push to trigger rebuild

**Error: "Invalid credentials"**
- Check if JSON is properly formatted
- Make sure it's on ONE line with escaped quotes
- Try re-copying from `google-credentials.json`

### API Returns 500 Error

1. Check Vercel function logs
2. Common causes:
   - Invalid Google credentials format
   - Sheet not shared with service account
   - Missing environment variables

### Local Dev Not Working

For local development with Google Sheets:
```bash
# Use the Express server, not Vercel function
npm run dev:all
```

This runs both frontend and backend Express server with Google Sheets.

## 📱 Sharing Your Invite

Your deployed URL:
```
https://your-site.vercel.app
```

Personalized invites:
```
https://your-site.vercel.app/?&John-Doe&2
https://your-site.vercel.app/?&ninong-Mike-Santos&1
https://your-site.vercel.app/?&ninang-Maria-Cruz&2
```

## 💾 Managing Wishes

### View All Wishes

**Option 1: Google Sheets**
- Open your Google Sheet
- All wishes appear in real-time

**Option 2: API Endpoint**
- Visit: `https://your-site.vercel.app/api/wishes`
- Returns JSON with all wishes

**Option 3: Upstash Console** (if using Redis)
- Login to Upstash
- Click your database
- Run: `GET levi_wishes`

### Export Wishes

**From Google Sheets:**
1. File → Download → CSV or Excel
2. All wishes downloaded instantly

**From API:**
```bash
curl https://your-site.vercel.app/api/wishes > wishes-backup.json
```

### Backup Strategy

✅ **Automatic:** Google Sheets = live backup
✅ **On-demand:** Download Google Sheet as Excel
✅ **Upstash:** Redis provides additional redundancy

## 💰 Cost

| Service | Free Tier | Usage |
|---------|-----------|-------|
| Vercel | Unlimited bandwidth | Hosting + API |
| Google Sheets | Free forever | Database |
| Google Cloud | Free (Sheets API) | Integration |
| Upstash (optional) | 10k commands/day | Redis backup |
| **Total** | **$0/month** | Everything! ✨ |

## 🎉 You're Done!

Your invitation is now live with:
- ✅ Automatic Google Sheets sync
- ✅ Persistent wish storage
- ✅ Global CDN delivery
- ✅ HTTPS security
- ✅ Real-time updates

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Google Sheets API: https://developers.google.com/sheets/api
- Check server logs for detailed errors

---

Made with ❤️ for Levi's 1st Birthday & Christening

