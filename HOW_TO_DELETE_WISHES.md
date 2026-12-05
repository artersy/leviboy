# 🗑️ How to Delete Wishes

## 📊 Where Are Wishes Stored?

### Production (Vercel):
- **Primary:** Upstash Redis
- **Backup:** Google Sheets (if credentials are configured)

### Local Development:
- **Primary:** Google Sheets
- **Backup:** `server/wishes.json` file

---

## 🗑️ How to Delete All Wishes

### Option 1: Delete from Upstash Redis (Production)

This is where your production wishes are actually stored.

**Steps:**
1. Go to: https://console.upstash.com
2. Sign in with your account
3. Click on your database (probably named something like `levi-wishes`)
4. Go to **"Data Browser"** or **"CLI"** tab
5. Run this command:
   ```
   DEL levi_wishes
   ```
6. Click "Execute" or press Enter

**Result:** All wishes deleted from production. Next visitor will see the initial 2 wishes (The Llames Family & Tita Lea).

---

### Option 2: Delete from Google Sheets

**Steps:**
1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
2. Select all rows with data (not the header)
3. Right-click → Delete rows
4. Or clear the sheet: Select all → Edit → Clear values

**Note:** This only deletes from Google Sheets. If wishes are in Redis, they'll still show on the website.

---

### Option 3: Delete Both (Complete Clean)

To completely remove all wishes:

1. **Delete from Redis** (see Option 1)
2. **Delete from Google Sheets** (see Option 2)
3. **Clear local file** (if working locally):
   ```powershell
   # Delete local wishes file
   Remove-Item "server\wishes.json" -ErrorAction SilentlyContinue
   ```

---

## 🗑️ How to Delete Individual Wishes

### From Upstash Redis:

Upstash stores wishes as a JSON array, so you need to:

1. Get all wishes:
   ```
   GET levi_wishes
   ```
2. Copy the JSON
3. Edit it in a text editor (remove the wish you don't want)
4. Set it back:
   ```
   SET levi_wishes '{"your":"edited_json_here"}'
   ```

**This is tedious.** Better to delete all and let users re-submit.

---

### From Google Sheets:

1. Open the sheet
2. Find the row with the wish
3. Right-click on the row number → Delete row

Easy! But remember, if wishes are in Redis, they'll still show on the website.

---

## ✅ How to Check Where Wishes Are Stored

### Check Upstash Redis:

1. Go to: https://console.upstash.com
2. Click your database
3. Go to **Data Browser** or **CLI**
4. Run:
   ```
   GET levi_wishes
   ```
5. You'll see all wishes in JSON format

### Check Google Sheets:

1. Open: https://docs.google.com/spreadsheets/d/1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
2. See if there are any rows with data

If wishes show on website but NOT in Sheets:
- They're only in Redis
- Google Sheets sync is not working

---

## 🔄 How to Sync Existing Wishes to Google Sheets

If wishes are in Redis but NOT in Google Sheets, you can manually sync them:

### Option 1: Using Admin Panel (Local Dev Only)

1. Run the backend server locally:
   ```powershell
   cd server
   npm start
   ```
2. In another terminal:
   ```powershell
   npm run dev
   ```
3. Visit: http://localhost:5173?admin
4. Click **"Sync to Google Sheets"**

**Note:** This only works with the Express server, not Vercel production.

### Option 2: Export from Upstash, Import to Sheets

1. **Export from Upstash:**
   - Go to Upstash Console
   - Run: `GET levi_wishes`
   - Copy the JSON output
   - Save as `wishes-backup.json`

2. **Parse and add to Google Sheets manually:**
   - Open the JSON
   - For each wish, add a row in Google Sheets:
     - Column A: `id`
     - Column B: `senderName`
     - Column C: `roleLabel`
     - Column D: `message`
     - Column E: `createdAt`
     - Column F: `accentBg`

---

## 🛡️ Backup Before Deleting

Always backup before deleting:

### Backup from Upstash Redis:

```powershell
# Using curl or Invoke-WebRequest
Invoke-WebRequest -Uri "https://your-site.vercel.app/api/wishes" -OutFile "wishes-backup-$(Get-Date -Format 'yyyy-MM-dd').json"
```

Or just visit: `https://your-site.vercel.app/api/wishes` in browser and save the JSON.

### Backup from Google Sheets:

1. File → Download → CSV or Excel

---

## 💡 Quick Reference

| Task | Where | How |
|------|-------|-----|
| Delete all wishes (production) | Upstash Redis | `DEL levi_wishes` |
| Delete all wishes (sheets) | Google Sheets | Delete all rows |
| View wishes (production) | Browser | Visit `/api/wishes` |
| Backup wishes | Browser/Upstash | Save JSON output |
| Check if syncing works | Google Sheets | Submit wish, check if appears |

---

## 🔧 Troubleshooting

### "I deleted from Redis but wishes still show"
- Clear browser cache (Ctrl+Shift+R)
- Vercel might be caching the response
- Wait a few minutes

### "I deleted from Sheets but wishes still show"
- Wishes are probably in Redis, not Sheets
- Delete from Redis (see Option 1)

### "I want to reset everything"
1. Delete from Redis
2. Delete from Sheets  
3. Wait a few minutes
4. First visitor will see the 2 initial wishes

---

## 📞 Quick Commands

### Upstash Commands:
```redis
GET levi_wishes          # View all wishes
DEL levi_wishes          # Delete all wishes
EXISTS levi_wishes       # Check if key exists
```

### PowerShell Commands:
```powershell
# View wishes from production
Invoke-WebRequest -Uri "https://your-site.vercel.app/api/wishes" | Select-Object -ExpandProperty Content

# Save backup
Invoke-WebRequest -Uri "https://your-site.vercel.app/api/wishes" -OutFile "backup.json"
```

---

Made with ❤️ for Levi's 1st Birthday & Christening
