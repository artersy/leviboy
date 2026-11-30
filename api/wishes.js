// Vercel Serverless Function for handling wishes with Upstash Redis
import { Redis } from '@upstash/redis';

const WISHES_KEY = 'levi_wishes';

// Initialize Redis (uses environment variables from Vercel)
const redis = process.env.UPSTASH_REDIS_REST_URL
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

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

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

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

      return res.status(201).json(newWish);
    } catch (error) {
      console.error('Error adding wish:', error);
      return res.status(500).json({ error: 'Failed to add wish' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
