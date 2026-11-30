# ✅ Vercel Deployment Ready!

Your project is now configured to deploy everything to Vercel for FREE! 🎉

## 📦 What's Been Set Up

### ✅ Serverless API
- Created `api/wishes.js` - Vercel serverless function
- Handles GET and POST requests for wishes
- Works seamlessly with Vercel's platform

### ✅ Persistent Storage
- Integrated **Upstash Redis** (free tier)
- 10,000 commands/day (more than enough!)
- Data persists forever
- No more localStorage limitations

### ✅ Configuration Files
- `vercel.json` - API routing and CORS
- Updated `utils/wishesApi.ts` - Works in both dev and production
- Updated `.env` - For local development

### ✅ Dependencies
- Installed `@upstash/redis` package
- All ready to build and deploy

## 🚀 Quick Deploy (3 Steps)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Levi's invitation - ready for deployment"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to https://vercel.com
2. Import your GitHub repo
3. Click Deploy
4. Get your URL: `https://leviboy.vercel.app`

### 3. Add Redis Storage
1. Create free account at https://console.upstash.com
2. Create a Redis database
3. Copy `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`
4. Add both to Vercel → Settings → Environment Variables
5. Redeploy

**Done!** Your site is live with persistent wishes! 🎊

## 📖 Detailed Instructions

See `VERCEL_DEPLOYMENT.md` for step-by-step guide with screenshots and troubleshooting.

## 🧪 Local Development

You can still run locally:

**Option 1: Use the Express server (original)**
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
npm run dev
```

**Option 2: Use Vercel CLI (test serverless functions)**
```bash
npm install -g vercel
vercel dev
```

## 💰 Costs

**$0 per month**
- ✅ Vercel: Unlimited free hosting
- ✅ Upstash: 10,000 Redis commands/day free
- ✅ No credit card required

## 📁 Project Structure

```
leviboy/
├── api/
│   └── wishes.js          ← Vercel serverless function
├── pages/
│   └── invitation.tsx     ← Your invitation page
├── utils/
│   └── wishesApi.ts       ← API client (works everywhere)
├── server/                ← Express server (optional, for local dev)
├── vercel.json           ← Vercel configuration
└── package.json          ← Dependencies
```

## 🔗 URLs After Deployment

- **Live Site:** `https://your-project.vercel.app`
- **API Endpoint:** `https://your-project.vercel.app/api/wishes`
- **Personalized:** `https://your-project.vercel.app/?&John-Doe&2`

## ✨ Features Working

- ✅ Beautiful responsive invitation
- ✅ Live countdown
- ✅ 12-month photo gallery
- ✅ **Guest wishes that everyone can see**
- ✅ Google Calendar integration
- ✅ Google Maps integration
- ✅ Personalized invites with URL params

## 🎁 Bonus

The three event cards (Christening, Fun & Games, Delicious Treats) now display in one row on mobile - exactly as you requested!

---

**Ready to deploy?** Follow `VERCEL_DEPLOYMENT.md` → It takes about 10 minutes total!
