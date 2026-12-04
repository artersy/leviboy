import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import sheetsService from './sheetsService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const WISHES_FILE = path.join(__dirname, 'wishes.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize wishes file if it doesn't exist
async function initWishesFile() {
  try {
    await fs.access(WISHES_FILE);
  } catch {
    // File doesn't exist, create it with initial wishes
    const initialWishes = [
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
    await fs.writeFile(WISHES_FILE, JSON.stringify(initialWishes, null, 2));
  }
}

// Get all wishes
app.get('/api/wishes', async (req, res) => {
  try {
    const data = await fs.readFile(WISHES_FILE, 'utf-8');
    const wishes = JSON.parse(data);
    res.json(wishes);
  } catch (error) {
    console.error('Error reading wishes:', error);
    res.status(500).json({ error: 'Failed to fetch wishes' });
  }
});

// Sync wishes to Google Sheets
app.post('/api/sync-to-sheets', async (req, res) => {
  try {
    if (!sheetsService.isEnabled()) {
      return res.status(400).json({ error: 'Google Sheets integration not configured' });
    }

    const data = await fs.readFile(WISHES_FILE, 'utf-8');
    const wishes = JSON.parse(data);
    
    await sheetsService.syncAllWishesToSheet(wishes);
    
    res.json({ message: 'Successfully synced to Google Sheets', count: wishes.length });
  } catch (error) {
    console.error('Error syncing to sheets:', error);
    res.status(500).json({ error: 'Failed to sync to Google Sheets' });
  }
});

// Import wishes from Google Sheets
app.post('/api/import-from-sheets', async (req, res) => {
  try {
    if (!sheetsService.isEnabled()) {
      return res.status(400).json({ error: 'Google Sheets integration not configured' });
    }

    const sheetWishes = await sheetsService.getWishesFromSheet();
    
    // Merge with existing wishes (avoid duplicates)
    const data = await fs.readFile(WISHES_FILE, 'utf-8');
    const localWishes = JSON.parse(data);
    
    const existingIds = new Set(localWishes.map(w => w.id));
    const newWishes = sheetWishes.filter(w => !existingIds.has(w.id));
    
    const mergedWishes = [...localWishes, ...newWishes];
    await fs.writeFile(WISHES_FILE, JSON.stringify(mergedWishes, null, 2));
    
    res.json({ 
      message: 'Successfully imported from Google Sheets', 
      imported: newWishes.length,
      total: mergedWishes.length 
    });
  } catch (error) {
    console.error('Error importing from sheets:', error);
    res.status(500).json({ error: 'Failed to import from Google Sheets' });
  }
});

// Add a new wish
app.post('/api/wishes', async (req, res) => {
  try {
    const { senderName, roleLabel, message, accentBg } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const data = await fs.readFile(WISHES_FILE, 'utf-8');
    const wishes = JSON.parse(data);

    const newWish = {
      id: `wish-${Date.now()}`,
      senderName: senderName || 'Guest',
      roleLabel: roleLabel || 'Guest',
      message: message.trim(),
      createdAt: new Date().toISOString(),
      accentBg: accentBg || '#CBE4F9'
    };

    wishes.unshift(newWish);
    await fs.writeFile(WISHES_FILE, JSON.stringify(wishes, null, 2));

    // Auto-sync to Google Sheets if enabled
    if (sheetsService.isEnabled()) {
      await sheetsService.syncWishToSheet(newWish);
    }

    res.status(201).json(newWish);
  } catch (error) {
    console.error('Error adding wish:', error);
    res.status(500).json({ error: 'Failed to add wish' });
  }
});

// Start server
initWishesFile().then(async () => {
  // Initialize Google Sheets
  await sheetsService.initialize();
  
  app.listen(PORT, () => {
    console.log(`🎉 Wishes API running on http://localhost:${PORT}`);
    console.log(`📊 Google Sheets: ${sheetsService.isEnabled() ? 'Enabled' : 'Disabled'}`);
  });
});
