# 🔧 Google Sheets Not Working - Troubleshooting Guide

## 🚨 Current Problem
- Wishes appear on the website ✅
- Wishes are NOT being saved to Google Sheets ❌
- Google Sheet is completely empty (no headers, no data) ❌

---

## ✅ Step-by-Step Fix

### Step 1: Verify Google Sheet Sharing (MOST COMMON ISSUE)

**Service Account Email:**
```
levi-wishes-sync@leviboy.iam.gserviceaccount.com
```

**What to do:**
1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk
2. Click the **"Share"** button (top right corner)
3. Look in the list of people who have access
4. **If `levi-wishes-sync@leviboy.iam.gserviceaccount.com` is NOT there:**
   - Click "Add people and groups"
   - Paste: `levi-wishes-sync@leviboy.iam.gserviceaccount.com`
   - Set permission to: **Editor**
   - Uncheck "Notify people"
   - Click "Share"

**Expected result:** The service account email should appear in the shared users list with "Editor" access.

---

### Step 2: Verify Vercel Environment Variables

1. Go to: https://vercel.com
2. Click on your Levi project
3. Go to: **Settings** → **Environment Variables**
4. Check if these variables exist:

#### Required Variables:

**GOOGLE_SHEETS_CREDENTIALS**
- Should be a LONG single-line JSON string
- Starts with: `{"type":"service_account"`
- If missing or looks wrong, delete and re-add it

**GOOGLE_SHEET_ID**
- Value should be: `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`
- If missing, add it

#### Variables that should NOT exist:

**VITE_API_URL**
- If this exists, **DELETE IT**
- It should be empty/unset in production

---

### Step 3: Check Vercel Function Logs

1. In Vercel, go to: **Deployments** tab
2. Click on the latest deployment
3. Click on **"Functions"** tab
4. Click on the `api/wishes` function
5. Look at the logs

**What to look for:**
- ✅ "Google Sheets integration initialized" = Good!
- ❌ "Google Sheets initialization failed" = Problem with credentials
- ❌ "The caller does not have permission" = Sheet not shared properly
- ❌ No logs at all = Function not being called

---

### Step 4: Re-add Credentials (If needed)

If environment variables are wrong or missing:

**4.1: Prepare credentials**
In PowerShell:
```powershell
cd c:\Users\Lea\Levi\leviboy
$json = Get-Content "server\google-credentials.json" -Raw | ConvertFrom-Json | ConvertTo-Json -Compress
$json | Set-Clipboard
Write-Host "Copied to clipboard!"
```

**4.2: Add to Vercel**
1. Go to Vercel → Settings → Environment Variables
2. Delete old `GOOGLE_SHEETS_CREDENTIALS` if it exists
3. Add new variable:
   - Name: `GOOGLE_SHEETS_CREDENTIALS`
   - Value: Paste from clipboard (Ctrl+V)
   - Environments: ✅ All three (Production, Preview, Development)
4. Add second variable:
   - Name: `GOOGLE_SHEET_ID`
   - Value: `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`
   - Environments: ✅ All three

**4.3: Redeploy**
1. Go to **Deployments** tab
2. Click three dots (⋮) on latest deployment
3. Click **"Redeploy"**
4. Wait 2-3 minutes

---

### Step 5: Test Again

1. Visit your site
2. Submit a test wish
3. Refresh Google Sheet
4. The wish should appear!

If not, check the function logs again (Step 3).

---

## 🔍 Common Issues & Solutions

### Issue: "The caller does not have permission"
**Solution:** The sheet is not shared with the service account. Go back to Step 1.

### Issue: "Invalid credentials"
**Solution:** The credentials in Vercel are wrong or corrupted. Go to Step 4.

### Issue: Empty Google Sheet (no headers)
**Solution:** The function is not running or failing. Check:
1. Is the sheet shared? (Step 1)
2. Are environment variables correct? (Step 2)
3. Check function logs (Step 3)

### Issue: Wishes appear on site but not in sheet
**Solution:** This is exactly your current issue! Most likely:
1. Sheet not shared with service account (Step 1) - **CHECK THIS FIRST**
2. Or environment variables not set in Vercel (Step 2)

---

## 📊 How to Manually Add Headers to Google Sheet

If you want to manually set up the sheet structure:

1. Open the Google Sheet
2. In Row 1, add these headers:
   - A1: `ID`
   - B1: `Sender Name`
   - C1: `Role`
   - D1: `Message`
   - E1: `Created At`
   - F1: `Accent Color`

The function should auto-create these, but if it's not working, adding them manually won't hurt.

---

## ✅ Final Checklist

Before asking for more help, verify:

- [ ] Google Sheet is shared with `levi-wishes-sync@leviboy.iam.gserviceaccount.com`
- [ ] Service account has **Editor** permission (not just Viewer)
- [ ] `GOOGLE_SHEETS_CREDENTIALS` is set in Vercel
- [ ] `GOOGLE_SHEET_ID` is set to: `1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk`
- [ ] `VITE_API_URL` is NOT set in Vercel (deleted if it exists)
- [ ] Redeployed after adding/fixing environment variables
- [ ] Checked Vercel function logs for errors

---

## 🆘 Still Not Working?

If you've checked everything above and it still doesn't work:

1. Take a screenshot of:
   - Vercel Environment Variables page
   - Google Sheet sharing settings
   - Vercel function logs
2. This will help diagnose the exact issue

---

**Most Common Fix:** Step 1 - Share the sheet with the service account! This solves 90% of cases.
