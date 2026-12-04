# 🚀 Get Started with Google Sheets Integration

## ⏱️ Quick Setup (20 minutes)

Follow this checklist to get Google Sheets working with your app.

---

## ✅ Step-by-Step Checklist

### Part 1: Google Cloud Setup (~15 min)

#### ☐ 1. Create Google Cloud Project
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Click "New Project"
- [ ] Name it: "levi-wishes" (or any name)
- [ ] Click "Create"

#### ☐ 2. Enable Google Sheets API
- [ ] In your project, go to "APIs & Services" → "Library"
- [ ] Search for "Google Sheets API"
- [ ] Click on it and press "Enable"
- [ ] Wait for it to be enabled (takes a few seconds)

#### ☐ 3. Create Service Account
- [ ] Go to "APIs & Services" → "Credentials"
- [ ] Click "Create Credentials" → "Service Account"
- [ ] Enter name: `levi-wishes-sync`
- [ ] Enter description: `Syncs wishes to Google Sheets`
- [ ] Click "Create and Continue"
- [ ] Skip optional steps, click "Done"

#### ☐ 4. Download Credentials
- [ ] Click on the service account you just created
- [ ] Go to "Keys" tab
- [ ] Click "Add Key" → "Create new key"
- [ ] Choose "JSON" format
- [ ] Click "Create"
- [ ] File downloads automatically
- [ ] **Rename it to**: `google-credentials.json`
- [ ] **Move it to**: `c:\Users\Lea\Levi\leviboy\server\`

#### ☐ 5. Note Your Service Account Email
- [ ] Look in the credentials JSON file
- [ ] Find the email (looks like: `name@project.iam.gserviceaccount.com`)
- [ ] Copy it (you'll need it next)

---

### Part 2: Google Sheets Setup (~3 min)

#### ☐ 6. Create Your Spreadsheet
- [ ] Go to [Google Sheets](https://sheets.google.com)
- [ ] Click "Blank" to create new spreadsheet
- [ ] Name it: "Levi Birthday Wishes"

#### ☐ 7. Get Spreadsheet ID
- [ ] Look at the URL in your browser
- [ ] Copy the ID from the URL:
  ```
  https://docs.google.com/spreadsheets/d/[COPY_THIS_PART]/edit
  ```
- [ ] Save this ID somewhere (you'll need it in the next step)

#### ☐ 8. Share with Service Account
- [ ] In Google Sheets, click the "Share" button
- [ ] Paste your service account email
- [ ] Change permission to "Editor"
- [ ] Uncheck "Notify people"
- [ ] Click "Share"

---

### Part 3: Local Configuration (~2 min)

#### ☐ 9. Create .env File
In `c:\Users\Lea\Levi\leviboy\server\`, create `.env`:

```env
PORT=3001
GOOGLE_SHEET_ID=paste_your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
```

Replace `paste_your_spreadsheet_id_here` with your actual ID from step 7.

#### ☐ 10. Verify Files
Check that these files exist in `server/` folder:
- [ ] `.env` (you just created)
- [ ] `google-credentials.json` (you downloaded)

---

### Part 4: Test It (~1 min)

#### ☐ 11. Run Test Script
```powershell
cd c:\Users\Lea\Levi\leviboy\server
node test-sheets.js
```

You should see:
```
✅ Google Sheets initialized!
✅ Test wish synced!
✅ Found X wishes in Google Sheets
✅ All tests passed!
```

If you see errors, check the troubleshooting section below.

---

### Part 5: Run Your App

#### ☐ 12. Start Backend
```powershell
cd c:\Users\Lea\Levi\leviboy\server
npm start
```

You should see:
```
🎉 Wishes API running on http://localhost:3001
✅ Google Sheets integration initialized
📊 Google Sheets: Enabled
```

#### ☐ 13. Start Frontend (in new terminal)
```powershell
cd c:\Users\Lea\Levi\leviboy
npm run dev
```

#### ☐ 14. Test Admin Panel
- [ ] Open browser: `http://localhost:5173?admin`
- [ ] Click "Sync to Google Sheets"
- [ ] Check your Google Sheet - wishes should appear!

---

## 🎉 You're Done!

Your app now:
- ✅ Auto-syncs new wishes to Google Sheets
- ✅ Has an admin panel for manual sync
- ✅ Keeps local backup in `wishes.json`

---

## 🐛 Troubleshooting

### "Google Sheets: Disabled" in console

**Check these:**
1. Is `google-credentials.json` in the `server/` folder?
2. Is the filename exactly `google-credentials.json`?
3. Does your `.env` file have `GOOGLE_SHEET_ID`?
4. Is the spreadsheet ID correct?

**Quick fix:**
```powershell
# Check if file exists
Test-Path c:\Users\Lea\Levi\leviboy\server\google-credentials.json

# Check .env content
Get-Content c:\Users\Lea\Levi\leviboy\server\.env
```

---

### "The caller does not have permission"

**This means you forgot to share the sheet!**

1. Go to your Google Sheet
2. Click "Share"
3. Add your service account email (from credentials JSON)
4. Set permission to "Editor"
5. Click "Share"

---

### Test script fails

**Run diagnostics:**
```powershell
cd server

# Check Node version
node --version

# Check if credentials file is valid JSON
node -e "console.log(JSON.parse(require('fs').readFileSync('google-credentials.json')))"

# Check environment variables
node -e "require('dotenv').config(); console.log(process.env.GOOGLE_SHEET_ID)"
```

---

### Admin panel not loading

**Check these:**
1. Is the frontend running? (`npm run dev`)
2. Try this URL: `http://localhost:5173/?admin`
3. Try this URL: `http://localhost:5173/admin`
4. Check browser console for errors (F12)

---

## 📚 Reference Documents

After setup, check these guides:

1. **`SETUP_SUMMARY.md`** - Overview of what was added
2. **`server/GOOGLE_SHEETS_SETUP.md`** - Detailed setup guide
3. **`README_SHEETS_INTEGRATION.md`** - How to use the integration
4. **`ARCHITECTURE.md`** - Technical details

---

## 💡 Tips

### Tip 1: Check the Google Sheet
After running the test or syncing:
- Open your Google Sheet
- You should see a "Wishes" tab
- Headers in row 1
- Data starting in row 2

### Tip 2: Don't Commit Secrets
The `.gitignore` file is already set up to protect:
- `google-credentials.json`
- `.env`

Never commit these files to version control!

### Tip 3: Initial Sync
If you already have wishes in `wishes.json`:
1. Start the server
2. Go to admin panel
3. Click "Sync to Google Sheets"
4. All existing wishes will be pushed to the sheet

### Tip 4: Collaboration
You can share the Google Sheet with others:
- They can view wishes in real-time
- They can download as Excel/CSV
- They can add wishes manually (then click "Import" in admin)

---

## ✨ What's Next?

Now that it's working:

1. **Submit a test wish** through your app
2. **Check the Google Sheet** - it should appear instantly!
3. **Try the admin panel** - manual sync and import
4. **Share the sheet** with family to see wishes live

---

## 🆘 Still Having Issues?

1. Run the test script again:
   ```powershell
   cd server
   node test-sheets.js
   ```

2. Check server logs carefully

3. Verify each step in the checklist

4. Make sure the spreadsheet is shared correctly

5. Double-check the spreadsheet ID in `.env`

---

## 🎊 Success Indicators

You'll know it's working when:

✅ Test script passes without errors
✅ Server shows "Google Sheets: Enabled"
✅ Admin panel loads without errors
✅ Clicking "Sync" shows success message
✅ Your Google Sheet has the wishes
✅ New wishes appear in sheet automatically

---

Happy syncing! 🎉

Made with ❤️ for Levi's 1st Birthday & Christening
