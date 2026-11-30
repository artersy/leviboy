# 🚀 Vercel Deployment Guide

Complete guide to deploy your Levi invitation site to Vercel with persistent wish storage.

## 📋 Prerequisites

- A Vercel account (free): https://vercel.com/signup
- Your project pushed to GitHub

## 🎯 Step-by-Step Deployment

### Step 1: Push to GitHub (if not already done)

```bash
cd c:\Users\Lea\Levi\leviboy
git init
git add .
git commit -m "Initial commit - Levi's invitation"
git branch -M main

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/leviboy.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com and sign in
2. Click **"Add New Project"**
3. Click **"Import Git Repository"**
4. Select your `leviboy` repository
5. Vercel will auto-detect Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **"Deploy"**

Your site will be live at: `https://leviboy-yourname.vercel.app`

### Step 3: Set Up Upstash Redis (for wishes storage)

Wishes need persistent storage. We'll use Upstash Redis (free tier).

#### 3.1: Create Upstash Account

1. Go to https://console.upstash.com
2. Sign up with GitHub or email
3. Click **"Create Database"**
4. Settings:
   - **Name:** `levi-wishes`
   - **Type:** Regional
   - **Region:** Choose closest to your visitors
   - Click **"Create"**

#### 3.2: Get Your Redis Credentials

1. Click on your database
2. Scroll to **"REST API"** section
3. Copy these two values:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

#### 3.3: Add to Vercel

1. Go to your Vercel project dashboard
2. Click **"Settings"** tab
3. Click **"Environment Variables"** in sidebar
4. Add two variables:

   **Variable 1:**
   - Name: `UPSTASH_REDIS_REST_URL`
   - Value: (paste your URL)
   - Environments: ✅ Production, ✅ Preview, ✅ Development

   **Variable 2:**
   - Name: `UPSTASH_REDIS_REST_TOKEN`
   - Value: (paste your token)
   - Environments: ✅ Production, ✅ Preview, ✅ Development

5. Click **"Save"**

#### 3.4: Redeploy

1. Go to **"Deployments"** tab
2. Click the three dots ⋮ on your latest deployment
3. Click **"Redeploy"**
4. Click **"Redeploy"** to confirm

### Step 4: Test Your Site

1. Visit your Vercel URL
2. Scroll to the bottom
3. Submit a test wish
4. Refresh the page - your wish should persist!

## ✅ What's Deployed

- ✅ Frontend (React + Vite)
- ✅ Serverless API (`/api/wishes`)
- ✅ Persistent storage (Upstash Redis)
- ✅ Automatic HTTPS
- ✅ Global CDN

## 🔧 Configuration Files

The following files enable Vercel deployment:

- `vercel.json` - Vercel configuration
- `api/wishes.js` - Serverless function for wishes
- `.env` - Local development (not deployed)

## 🌐 Custom Domain (Optional)

1. Buy a domain (e.g., `leviturnsone.com`)
2. In Vercel dashboard → **Settings** → **Domains**
3. Add your domain
4. Follow DNS instructions

## 📱 Sharing Your Invite

Your base URL:
```
https://leviboy-yourname.vercel.app
```

Personalized invites with names and seats:
```
https://leviboy-yourname.vercel.app/?&John-Doe&2
https://leviboy-yourname.vercel.app/?&ninongMike-Santos&1
https://leviboy-yourname.vercel.app/?&ninangMaria-Cruz&2
```

## 🔄 Making Updates

After deployment, any changes you push to GitHub will auto-deploy:

```bash
git add .
git commit -m "Updated invitation details"
git push
```

Vercel automatically builds and deploys!

## 💾 Data Management

### View All Wishes

Go to your Upstash Console → Your Database → **Data Browser**

### Export Wishes (Backup)

In Upstash Console, run this command in CLI:
```
GET levi_wishes
```

Copy the JSON output to save a backup.

### Clear All Wishes (Reset)

In Upstash Console CLI:
```
DEL levi_wishes
```

The initial family wishes will auto-populate on next visit.

## 🆓 Cost Breakdown

| Service | Free Tier | Used For |
|---------|-----------|----------|
| Vercel | Unlimited bandwidth | Hosting |
| Upstash Redis | 10,000 commands/day | Wishes storage |
| Total | **$0/month** | Everything! |

Perfect for an event invitation! 🎉

## 🐛 Troubleshooting

### Wishes Not Saving

1. Check Vercel logs: Dashboard → **Functions** → Click function → View logs
2. Verify environment variables are set correctly
3. Check Upstash is active: Console → Database status

### API Not Working

1. Test directly: `https://your-site.vercel.app/api/wishes`
2. Should return JSON with wishes
3. Check browser console for errors (F12)

### Build Failing

1. Check Vercel deployment logs
2. Common issues:
   - TypeScript errors (run `npm run build` locally first)
   - Missing dependencies

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Upstash Docs: https://docs.upstash.com/redis
- Or check the main README.md

---

Made with ❤️ for Levi's special day
