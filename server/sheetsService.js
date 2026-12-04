import { google } from 'googleapis';
import fs from 'fs/promises';

class SheetsService {
  constructor() {
    this.sheets = null;
    this.spreadsheetId = process.env.GOOGLE_SHEET_ID;
    this.sheetName = 'Wishes';
  }

  async initialize() {
    try {
      // Check if credentials file exists
      const credentialsPath = process.env.GOOGLE_CREDENTIALS_PATH || './google-credentials.json';
      
      try {
        await fs.access(credentialsPath);
      } catch {
        console.warn('⚠️  Google credentials file not found. Sheet sync disabled.');
        return false;
      }

      const credentials = JSON.parse(await fs.readFile(credentialsPath, 'utf-8'));
      
      const auth = new google.auth.GoogleAuth({
        credentials,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      this.sheets = google.sheets({ version: 'v4', auth });
      
      // Initialize sheet if needed
      await this.ensureSheetExists();
      
      console.log('✅ Google Sheets integration initialized');
      return true;
    } catch (error) {
      console.error('❌ Error initializing Google Sheets:', error.message);
      return false;
    }
  }

  async ensureSheetExists() {
    if (!this.sheets || !this.spreadsheetId) return;

    try {
      // Try to get the spreadsheet
      const response = await this.sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId,
      });

      // Check if our sheet exists
      const sheetExists = response.data.sheets.some(
        sheet => sheet.properties.title === this.sheetName
      );

      if (!sheetExists) {
        // Create the sheet
        await this.sheets.spreadsheets.batchUpdate({
          spreadsheetId: this.spreadsheetId,
          resource: {
            requests: [{
              addSheet: {
                properties: {
                  title: this.sheetName,
                },
              },
            }],
          },
        });
      }

      // Set up headers if the sheet is empty
      await this.ensureHeaders();
    } catch (error) {
      console.error('Error ensuring sheet exists:', error.message);
    }
  }

  async ensureHeaders() {
    if (!this.sheets || !this.spreadsheetId) return;

    try {
      const range = `${this.sheetName}!A1:F1`;
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range,
      });

      // If no headers exist, add them
      if (!response.data.values || response.data.values.length === 0) {
        await this.sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range,
          valueInputOption: 'RAW',
          resource: {
            values: [['ID', 'Sender Name', 'Role', 'Message', 'Created At', 'Accent Color']],
          },
        });
      }
    } catch (error) {
      console.error('Error ensuring headers:', error.message);
    }
  }

  async syncWishToSheet(wish) {
    if (!this.sheets || !this.spreadsheetId) return;

    try {
      const values = [[
        wish.id,
        wish.senderName,
        wish.roleLabel,
        wish.message,
        wish.createdAt,
        wish.accentBg,
      ]];

      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${this.sheetName}!A:F`,
        valueInputOption: 'RAW',
        insertDataOption: 'INSERT_ROWS',
        resource: { values },
      });

      console.log(`✅ Synced wish ${wish.id} to Google Sheets`);
    } catch (error) {
      console.error('Error syncing wish to sheet:', error.message);
    }
  }

  async syncAllWishesToSheet(wishes) {
    if (!this.sheets || !this.spreadsheetId) return;

    try {
      // Clear existing data (except headers)
      await this.sheets.spreadsheets.values.clear({
        spreadsheetId: this.spreadsheetId,
        range: `${this.sheetName}!A2:F`,
      });

      // Prepare all wishes data
      const values = wishes.map(wish => [
        wish.id,
        wish.senderName,
        wish.roleLabel,
        wish.message,
        wish.createdAt,
        wish.accentBg,
      ]);

      if (values.length > 0) {
        await this.sheets.spreadsheets.values.append({
          spreadsheetId: this.spreadsheetId,
          range: `${this.sheetName}!A2:F`,
          valueInputOption: 'RAW',
          insertDataOption: 'INSERT_ROWS',
          resource: { values },
        });
      }

      console.log(`✅ Synced ${wishes.length} wishes to Google Sheets`);
    } catch (error) {
      console.error('Error syncing all wishes to sheet:', error.message);
    }
  }

  async getWishesFromSheet() {
    if (!this.sheets || !this.spreadsheetId) return [];

    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${this.sheetName}!A2:F`,
      });

      const rows = response.data.values || [];
      
      return rows.map(row => ({
        id: row[0],
        senderName: row[1] || 'Guest',
        roleLabel: row[2] || 'Guest',
        message: row[3] || '',
        createdAt: row[4] || new Date().toISOString(),
        accentBg: row[5] || '#CBE4F9',
      }));
    } catch (error) {
      console.error('Error getting wishes from sheet:', error.message);
      return [];
    }
  }

  isEnabled() {
    return this.sheets !== null && this.spreadsheetId !== null;
  }
}

export default new SheetsService();
