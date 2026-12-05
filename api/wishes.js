// Vercel Serverless Function for handling wishes with Upstash Redis and Google Sheets
import { Redis } from '@upstash/redis';
import { google } from 'googleapis';

const WISHES_KEY = 'levi_wishes';
const SHEET_NAME = 'Wishes';

// Initialize Redis (uses environment variables from Vercel)
const redis = process.env.UPSTASH_REDIS_REST_URL
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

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
  }
} catch (error) {
  console.warn('⚠️ Google Sheets initialization failed:', error.message);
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

async function getWishes() {
  if (!redis) {
    console.warn('Redis not configured, using initial wishes');
    return INITIAL_WISHES;
  }

  try {
    let wishes = await redis.get(WISHES_KEY);
    if (!wishes || !Array.isArray(wishes) || wishes.length === 0) {
      // Initialize with default wishes
      await redis.set(WISHES_KEY, JSON.stringify(INITIAL_WISHES));
      return INITIAL_WISHES;
    }
    return typeof wishes === 'string' ? JSON.parse(wishes) : wishes;
  } catch (error) {
    console.error('Error getting wishes:', error);
    return INITIAL_WISHES;
  }
}

async function saveWishes(wishes) {
  if (!redis) {
    console.warn('Redis not configured, cannot save wishes');
    return;
  }
  await redis.set(WISHES_KEY, JSON.stringify(wishes));
}

// Google Sheets helper functions
async function ensureSheetHeaders() {
  if (!sheets || !spreadsheetId) return;

  try {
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
    }
  } catch (error) {
    console.error('Error ensuring headers:', error.message);
  }
}

async function syncWishToSheet(wish) {
  if (!sheets || !spreadsheetId) return;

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

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${SHEET_NAME}!A:F`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      resource: { values },
    });

    console.log(`✅ Synced wish ${wish.id} to Google Sheets`);
  } catch (error) {
    console.error('Error syncing wish to sheet:', error.message);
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
      const wishes = await getWishes();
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

      const wishes = await getWishes();

      const newWish = {
        id: `wish-${Date.now()}`,
        senderName: senderName || 'Guest',
        roleLabel: roleLabel || 'Guest',
        message: message.trim(),
        createdAt: new Date().toISOString(),
        accentBg: accentBg || '#CBE4F9'
      };

      wishes.unshift(newWish);
      await saveWishes(wishes);

      // Auto-sync to Google Sheets if enabled
      if (sheets && spreadsheetId) {
        await syncWishToSheet(newWish);
      }

      return res.status(201).json(newWish);
    } catch (error) {
      console.error('Error adding wish:', error);
      return res.status(500).json({ error: 'Failed to add wish' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
