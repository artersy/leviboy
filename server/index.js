import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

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

    res.status(201).json(newWish);
  } catch (error) {
    console.error('Error adding wish:', error);
    res.status(500).json({ error: 'Failed to add wish' });
  }
});

// Start server
initWishesFile().then(() => {
  app.listen(PORT, () => {
    console.log(`🎉 Wishes API running on http://localhost:${PORT}`);
  });
});
