# Google Sheets Integration Setup

This guide will help you set up Google Sheets integration for your Levi wishes database.

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or use an existing one)
3. Note your project name

## Step 2: Enable Google Sheets API

1. In your Google Cloud project, go to **APIs & Services** > **Library**
2. Search for "Google Sheets API"
3. Click on it and press **Enable**

## Step 3: Create Service Account

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **Service Account**
3. Fill in the service account details:
   - Name: `levi-wishes-sync`
   - Description: `Service account for Levi wishes Google Sheets sync`
4. Click **Create and Continue**
5. Skip the optional steps and click **Done**

## Step 4: Create Service Account Key

1. Click on the service account you just created
2. Go to the **Keys** tab
3. Click **Add Key** > **Create new key**
4. Choose **JSON** format
5. Click **Create**
6. The JSON key file will be downloaded to your computer
7. Rename it to `google-credentials.json` and move it to the `server` folder

## Step 5: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "Levi Birthday Wishes"
4. Copy the spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
5. Share the spreadsheet with your service account email:
   - Click **Share** button
   - Add the service account email (found in your credentials JSON file, looks like: `levi-wishes-sync@project-name.iam.gserviceaccount.com`)
   - Give it **Editor** access

## Step 6: Configure Environment Variables

Create a `.env` file in the `server` folder (or update existing one):

```env
GOOGLE_SHEET_ID=your_spreadsheet_id_here
GOOGLE_CREDENTIALS_PATH=./google-credentials.json
PORT=3001
```

## Step 7: Test the Integration

1. Start your server:
   ```bash
   cd server
   npm start
   ```

2. You should see:
   ```
   🎉 Wishes API running on http://localhost:3001
   ✅ Google Sheets integration initialized
   📊 Google Sheets: Enabled
   ```

## API Endpoints

### Sync to Google Sheets
Push all current wishes from JSON to Google Sheets:
```bash
POST http://localhost:3001/api/sync-to-sheets
```

### Import from Google Sheets
Pull wishes from Google Sheets to local JSON (merges, no duplicates):
```bash
POST http://localhost:3001/api/import-from-sheets
```

### Auto-sync
New wishes are automatically synced to Google Sheets when created via:
```bash
POST http://localhost:3001/api/wishes
```

## Troubleshooting

### "Google credentials file not found"
- Make sure `google-credentials.json` is in the `server` folder
- Check the `GOOGLE_CREDENTIALS_PATH` in your `.env` file

### "The caller does not have permission"
- Make sure you shared the Google Sheet with your service account email
- Give the service account **Editor** permissions

### "Unable to parse range"
- The sheet will be created automatically on first sync
- Make sure your `GOOGLE_SHEET_ID` is correct

## Security Notes

⚠️ **Important**: 
- Never commit `google-credentials.json` to version control
- Add it to `.gitignore`
- Keep your service account credentials secure
- Only share the spreadsheet with the service account, not publicly
