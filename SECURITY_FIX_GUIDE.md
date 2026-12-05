# 🚨 URGENT: Security Fix Guide

## What Happened?

Your Google Cloud service account credentials were accidentally exposed on GitHub in the `source code.zip` file. Google detected this and will disable the compromised credentials.

**Exposed Key ID:** `2451f352c8582c73a7da9d49dc8c681485cba1ed`

---

## ✅ Step 1: Remove Exposed File (DONE!)

✅ The `source code.zip` file has been removed from GitHub.

---

## 🔑 Step 2: Create NEW Service Account Credentials

### 2.1: Delete the Compromised Key

1. Go to: https://console.cloud.google.com/iam-admin/serviceaccounts?project=leviboy
2. Click on: `levi-wishes-sync@leviboy.iam.gserviceaccount.com`
3. Go to the **"KEYS"** tab
4. Find key ending in: `...2451f352c8582c73a7da9d49dc8c681485cba1ed`
5. Click the three dots (⋮) → **Delete**
6. Confirm deletion

### 2.2: Create a NEW Key

1. Still on the same service account page
2. Click **"ADD KEY"** → **"Create new key"**
3. Select **JSON** format
4. Click **"CREATE"**
5. A new JSON file will download automatically
6. **Save it as:** `google-credentials-new.json`

---

## 🔄 Step 3: Replace Old Credentials

### 3.1: Local Development

```powershell
cd c:\Users\Lea\Levi\leviboy\server

# Backup old credentials (just in case)
Copy-Item google-credentials.json google-credentials-old.json

# Replace with new credentials
Copy-Item c:\Users\YOUR_USERNAME\Downloads\leviboy-*.json google-credentials.json
```

Replace `YOUR_USERNAME` with your actual Windows username, and use the actual filename of the downloaded JSON.

### 3.2: Update Vercel Environment Variables

1. **Prepare the new credentials:**

```powershell
cd c:\Users\Lea\Levi\leviboy
$json = Get-Content "server\google-credentials.json" -Raw | ConvertFrom-Json | ConvertTo-Json -Compress
$json | Set-Clipboard
Write-Host "✅ New credentials copied to clipboard!"
```

2. **Update in Vercel:**
   - Go to: https://vercel.com
   - Click your Levi project
   - Go to: **Settings** → **Environment Variables**
   - Find: `GOOGLE_SHEETS_CREDENTIALS`
   - Click the three dots (⋮) → **Edit**
   - Paste the new credentials (Ctrl+V)
   - Click **Save**

3. **Redeploy:**
   - Go to **Deployments** tab
   - Click three dots (⋮) on latest deployment
   - Click **"Redeploy"**
   - Wait 2-3 minutes

---

## ✅ Step 4: Verify Everything Works

### Test Local Development:
```powershell
cd c:\Users\Lea\Levi\leviboy\server
npm start
```

Visit: http://localhost:5173 and try submitting a wish.

### Test Production:
1. Visit your Vercel site
2. Submit a test wish
3. Check Google Sheet - it should appear

---

## 🛡️ Step 5: Prevent This from Happening Again

### 5.1: Verify .gitignore

Make sure these are in `.gitignore`:

```
# Google Sheets credentials (NEVER commit this!)
server/google-credentials.json
google-credentials.json
*.json (in server folder)

# Large files
source code.zip
*.zip
```

### 5.2: Check What's Tracked by Git

```powershell
cd c:\Users\Lea\Levi\leviboy
git ls-files | Select-String "credentials|.json|.zip"
```

If you see `google-credentials.json` or any zip files, they need to be removed:

```powershell
git rm --cached "filename.ext"
git commit -m "Remove sensitive file"
git push
```

---

## 📋 Security Checklist

After following all steps above:

- [ ] Deleted compromised key from Google Cloud Console
- [ ] Created new service account key
- [ ] Replaced `server/google-credentials.json` locally
- [ ] Updated `GOOGLE_SHEETS_CREDENTIALS` in Vercel
- [ ] Redeployed in Vercel
- [ ] Tested local development - works
- [ ] Tested production - works
- [ ] Verified `.gitignore` includes credentials files
- [ ] Confirmed no credentials in Git history (use `git ls-files`)

---

## 🚨 If You See This Warning Again

If Google sends another warning:

1. **STOP** - Don't commit anything
2. Check what files are being tracked:
   ```powershell
   git status
   git ls-files
   ```
3. If sensitive files are listed, remove them:
   ```powershell
   git rm --cached filename
   ```
4. Update `.gitignore`
5. Commit and push

---

## 💡 Best Practices Going Forward

1. **Never commit credentials** - Always use `.gitignore`
2. **Use environment variables** - In Vercel, not in code
3. **Regular audits** - Check `git ls-files` monthly
4. **Rotate keys** - Change credentials every 6 months
5. **Monitor alerts** - Watch for Google Cloud security emails

---

## 🆘 Need Help?

If you get stuck:

1. Check Google Cloud Console logs
2. Verify Vercel function logs (Deployments → Functions → api/wishes)
3. Make sure Google Sheet is shared with the NEW service account
4. Confirm environment variables are correct in Vercel

---

## 📞 Quick Reference

**Google Cloud Console:**
https://console.cloud.google.com/iam-admin/serviceaccounts?project=leviboy

**Service Account:**
`levi-wishes-sync@leviboy.iam.gserviceaccount.com`

**Vercel Project:**
https://vercel.com (find your leviboy project)

**Google Sheet:**
https://docs.google.com/spreadsheets/d/1kISbyhNMd4eeEkE9nvOo3ZMyX6_gS_N4yHndotPNsKk

---

**Important:** Complete ALL steps above to secure your project!
