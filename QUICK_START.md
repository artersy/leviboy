# ⚡ Quick Start Guide

## 🏠 Local Development

### Run Everything (PowerShell Script)
```powershell
.\start-dev.ps1
```

### Or Manually
```bash
# Terminal 1 - Backend Server
cd server
npm run dev

# Terminal 2 - Frontend
npm run dev
```

Then visit: http://localhost:5173

---

## 🚀 Deploy to Vercel (10 minutes)

### 1️⃣ Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### 2️⃣ Deploy on Vercel
1. https://vercel.com → New Project
2. Import your GitHub repo
3. Deploy (auto-detects Vite)
4. Get URL: `https://your-project.vercel.app`

### 3️⃣ Add Database (Upstash Redis)
1. https://console.upstash.com → Create Database
2. Copy `UPSTASH_REDIS_REST_URL` and `TOKEN`
3. Vercel → Settings → Environment Variables
4. Add both variables
5. Redeploy

**Done!** ✅

---

## 📝 Personalized Invites

Format: `?&Name&Seats`

```
https://your-site.vercel.app/?&John-Doe&2
https://your-site.vercel.app/?&ninongMike-Santos&1
https://your-site.vercel.app/?&ninangJane-Smith&2
```

---

## 📚 More Help

- **Full Deployment Guide:** `VERCEL_DEPLOYMENT.md`
- **Summary:** `DEPLOYMENT_SUMMARY.md`
- **Main README:** `README.md`

---

**Questions?** Check the deployment docs or Vercel/Upstash documentation.
