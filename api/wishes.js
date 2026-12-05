// Vercel Serverless Function for handling wishes with Google Sheets as primary database
import { google } from 'googleapis';

const SHEET_NAME = 'Wishes';

// Initialize Google Sheets
let sheets = null;
let spreadsheetId = null;

try {
  if (process.env.GOOGLE_SHEETS_CREDENTIALS && process.env.GOOGLE_SHEET_ID) {
    const credentials = JSON.parse(process.env.GOOGLE_SHEETS_CREDENTIALS);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    sheets = google.sheets({ version: 'v4', auth });
    spreadsheetId = process.env.GOOGLE_SHEET_ID;
    console.log('✅ Google Sheets integration initialized');
  } else {
    console.warn('⚠️ Google Sheets credentials not found');
  }
} catch (error) {
  console.error('❌ Google Sheets initialization failed:', error.message);
}

const INITIAL_WISHES = [
  {
    id: 'starter-1',
    senderName: 'The Llames Family',
    roleLabel: 'Family',
    message:
      'Happy 1st Birthday & Christening, our sweet Levi Amsthrven! May you always grow in wisdom, health, and God\'s grace.',
    createdAt: new Date().toISOString(),
    accentBg: '#CBE4F9'
  },
  {
    id: 'starter-2',
    senderName: 'Tita Lea',
    roleLabel: 'Family',
    message:
      'Cheers to your very first year, little champ! Can\'t wait to celebrate your big milestone and see your biggest smiles!',
    createdAt: new Date().toISOString(),
    accentBg: '#D3EED8'
  }
];

// Ensure sheet has proper headers
async function ensureSheetHeaders() {
  if (!sheets || !spreadsheetId) return false;

  try {
    // Check if sheet exists
    const spreadsheet = await sheets.spreadsheets.get({
      spreadsheetId,
    });

    // Check if "Wishes" sheet exists
    const wishesSheet = spreadsheet.data.sheets.find(
      sheet => sheet.properties.title === SHEET_NAME
    );

    // If Wishes sheet doesn't exist, create it
    if (!wishesSheet) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        resource: {
          requests: [{
            addSheet: {
              properties: {
                title: SHEET_NAME,
              },
            },
          }],
        },
      });
      console.log(`✅ Created ${SHEET_NAME} sheet`);
    }

    // Check if headers exist
    const range = `${SHEET_NAME}!A1:F1`;
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range,
    });

    // If no headers exist, add them
    if (!response.data.values || response.data.values.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range,
        valueInputOption: 'RAW',
        resource: {
          values: [['ID', 'Sender Name', 'Role', 'Message', 'Created At', 'Accent Color']],
        },
      });
      console.log('✅ Added headers to sheet');
    }

    return true;
  } catch (error) {
    console.error('Error ensuring headers:', error.message);
    return false;
  }
}

// Get all wishes from Google Sheets
async function getWishesFromSheet() {
  if (!sheets || !spreadsheetId) {
    console.warn('Google Sheets not configured, returning initial wishes');
    return INITIAL_WISHES;
  }

  try {
    await ensureSheetHeaders();

    const range = `${SHEET_NAME}!A2:F`;
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range,
    });

    const rows = response.data.values || [];
    
    if (rows.length === 0) {
      // No wishes yet, initialize with default wishes
      await initializeDefaultWishes();
      return INITIAL_WISHES;
    }

    const wishes = rows.map(row => ({
      id: row[0] || `wish-${Date.now()}`,
      senderName: row[1] || 'Guest',
      roleLabel: row[2] || 'Guest',
      message: row[3] || '',
      createdAt: row[4] || new Date().toISOString(),
      accentBg: row[5] || '#CBE4F9',
    }));

    return wishes;
  } catch (error) {
    console.error('Error getting wishes from sheet:', error.message);
    return INITIAL_WISHES;
  }
}

// Initialize sheet with default wishes
async function initializeDefaultWishes() {
  if (!sheets || !spreadsheetId) return;

  try {
    const values = INITIAL_WISHES.map(wish => [
      wish.id,
      wish.senderName,
      wish.roleLabel,
      wish.message,
      wish.createdAt,
      wish.accentBg,
    ]);

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${SHEET_NAME}!A2:F`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      resource: { values },
    });

    console.log('✅ Initialized sheet with default wishes');
  } catch (error) {
    console.error('Error initializing default wishes:', error.message);
  }
}

// Add a new wish to Google Sheets
async function addWishToSheet(wish) {
  if (!sheets || !spreadsheetId) {
    throw new Error('Google Sheets not configured');
  }

  try {
    await ensureSheetHeaders();

    const values = [[
      wish.id,
      wish.senderName,
      wish.roleLabel,
      wish.message,
      wish.createdAt,
      wish.accentBg,
    ]];

    // Insert at the beginning (after header row)
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${SHEET_NAME}!A2:F2`,
      valueInputOption: 'RAW',
      resource: { values },
    });

    console.log(`✅ Added wish ${wish.id} to Google Sheets`);
    return true;
  } catch (error) {
    console.error('Error adding wish to sheet:', error.message);
    throw error;
  }
}

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Prevent caching to ensure fresh data on all devices
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      const wishes = await getWishesFromSheet();
      return res.status(200).json(wishes);
    } catch (error) {
      console.error('Error fetching wishes:', error);
      return res.status(500).json({ error: 'Failed to fetch wishes' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { senderName, roleLabel, message, accentBg } = req.body;

      if (!message || !message.trim()) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const newWish = {
        id: `wish-${Date.now()}`,
        senderName: senderName || 'Guest',
        roleLabel: roleLabel || 'Guest',
        message: message.trim(),
        createdAt: new Date().toISOString(),
        accentBg: accentBg || '#CBE4F9'
      };

      await addWishToSheet(newWish);

      return res.status(201).json(newWish);
    } catch (error) {
      console.error('Error adding wish:', error);
      return res.status(500).json({ error: 'Failed to add wish' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
