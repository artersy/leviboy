# 🎉 START HERE - Levi's 1st Birthday App

## Welcome! 👋

Your Levi birthday invitation app now has **TWO AMAZING NEW FEATURES**:

1. 🏀 **Basketball Hoops Game** - Ready to play NOW!
2. 📊 **Google Sheets Integration** - Needs 20 min setup

---

## 🚀 Quick Start (Under 2 Minutes!)

### Play the Basketball Game NOW:

```powershell
# 1. Open terminal in this folder
cd c:\Users\Lea\Levi\leviboy

# 2. Start the app
npm run dev

# 3. Open in browser:
# http://localhost:5173?hoops
```

**That's it! The game is ready to play!** 🎮

---

## 🎯 What to Do

### Right Now (Game is Ready!)

**→ Read:** `HOOPS_GAME_READY.md` for complete game guide

**Quick Test:**
1. Visit `http://localhost:5173?hoops`
2. Write a birthday wish for Levi
3. Unlock and play the 3D basketball game!
4. Try to reach FEVER MODE (30 points)!

### Later Today (Google Sheets - Optional)

**→ Read:** `GET_STARTED.md` for setup checklist

**Quick Setup (20 minutes):**
1. Create Google Cloud project
2. Download credentials file
3. Create Google Sheet
4. Configure `.env` file
5. Test with `npm run test-sheets`

---

## 📚 Documentation Index

### Essential Guides
1. **START_HERE.md** ← You are here!
2. **HOOPS_GAME_READY.md** - Complete game guide
3. **GET_STARTED.md** - Google Sheets setup
4. **INTEGRATION_COMPLETE.md** - Full checklist

### Reference Docs
- `QUICK_REFERENCE.md` - Commands and API
- `HOOPS_GAME_INTEGRATION.md` - Technical details
- `ARCHITECTURE.md` - System architecture
- `server/GOOGLE_SHEETS_SETUP.md` - Detailed Cloud setup

---

## 🎮 Basketball Game Features

### What's Inside
- 🏀 3D basketball court with physics
- 🎨 3 ball skins with special perks
- 🎯 2 control modes (drag + one-button)
- ⏱️ 60-second party mode
- 🌈 Free play mode
- ⭐ Bonus stars and mystery gifts
- 🚂 Easter egg toy train
- 🎪 Progressive difficulty (3 stages!)
- 🎉 Confetti celebrations
- 🐰 Cheering mascots
- 📸 Levi photo standees

### How It Works
1. User writes birthday wish (required)
2. Unlocks 3D basketball game
3. Plays and scores points
4. Game over shows their wish + score
5. Share wish and score with others

**Perfect for**: Collecting wishes while entertaining guests!

---

## 📊 Google Sheets Features

### What It Does
- ☁️ Auto-sync wishes to Google Sheets
- 📱 Admin panel for manual sync
- 📥 Import wishes from sheet
- 🔄 Bidirectional sync
- 🔒 Secure service account auth
- 📈 Real-time cloud backup

### Why Use It
- Family can view wishes in real-time
- Easy export to Excel/PDF
- Analyze data with formulas
- Never lose wishes
- Edit directly in Google Sheets

**Perfect for**: Backing up all birthday wishes to the cloud!

---

## 🔗 Quick Links

### Access URLs (Dev Server)
- **Main Invitation:** http://localhost:5173
- **Basketball Game:** http://localhost:5173?hoops ✨
- **Admin Panel:** http://localhost:5173?admin ✨
- **API Server:** http://localhost:3001

### Test Commands
```powershell
# Start dev server
npm run dev

# Test Google Sheets (after setup)
cd server
npm run test-sheets

# Build for production
npm run build

# Check TypeScript
npx tsc --noEmit
```

---

## ✅ Installation Status

### Already Done ✓
- [x] Basketball game installed
- [x] Three.js dependency added
- [x] Routes configured
- [x] All images ready
- [x] Build succeeds
- [x] TypeScript fixed
- [x] Google Sheets backend ready
- [x] Admin panel UI created
- [x] Documentation written

### Your Action Needed 🔧
- [ ] Test the basketball game ← Do this first!
- [ ] Set up Google Sheets (optional, follow GET_STARTED.md)
- [ ] Customize game difficulty (optional)
- [ ] Deploy to production (when ready)

---

## 🎯 Recommended Next Steps

### Step 1: Test the Game (Now!)
```powershell
npm run dev
# Visit: http://localhost:5173?hoops
```

### Step 2: Customize (Optional)
**Edit `pages/hoops.tsx`** to adjust:
- Game difficulty
- Quick wish suggestions
- Congratulations messages

See `HOOPS_GAME_READY.md` section "Customization Options"

### Step 3: Set Up Google Sheets (20 min)
Follow the checklist in `GET_STARTED.md`

### Step 4: Add Game Button to Invitation
**Edit `pages/invitation.tsx`** and add:
```tsx
<a href="?hoops" className="game-button">
  🏀 Play Levi's Birthday Hoops!
</a>
```

See `HOOPS_GAME_READY.md` for styling examples

---

## 🎨 Project Structure

```
leviboy/
├── 📖 START_HERE.md              ← You are here!
├── 📖 HOOPS_GAME_READY.md        ← Game guide
├── 📖 GET_STARTED.md             ← Sheets setup
├── 📖 INTEGRATION_COMPLETE.md    ← Full checklist
│
├── pages/
│   ├── hoops.tsx                 ✨ NEW: Basketball game
│   └── admin.tsx                 ✨ NEW: Admin panel
│
├── server/
│   ├── sheetsService.js          ✨ NEW: Sheets service
│   ├── .env                      🔧 CREATE for sheets
│   └── google-credentials.json   🔧 ADD for sheets
│
└── public/
    └── (all images ready) ✅
```

---

## 💡 Pro Tips

### For Best Results
1. **Test on mobile** - Most guests use phones
2. **Adjust difficulty** - Try the game and tune it
3. **Set up Sheets** - Don't lose wishes!
4. **Share high scores** - Make it competitive
5. **Have fun!** - It's a party! 🎉

### Common Questions

**Q: Do I need Google Sheets?**
A: No! The game and wishes work without it. Sheets is just for cloud backup.

**Q: Can I change the game difficulty?**
A: Yes! Edit values in `pages/hoops.tsx`. See customization section in HOOPS_GAME_READY.md.

**Q: Will this work on mobile?**
A: Yes! Fully optimized for touch controls and mobile screens.

**Q: How big is the game?**
A: ~800KB (mostly Three.js library). Normal for 3D games.

**Q: Can guests play without writing a wish?**
A: No, they must write a wish to unlock the game. This collects wishes!

---

## 🚀 Deploy When Ready

### Build for Production
```powershell
npm run build
```

### Deploy Frontend
- Vercel: `vercel deploy`
- Netlify: `netlify deploy --prod`
- Or use your hosting platform

### Deploy Backend (For Sheets)
- Set environment variables on hosting
- Upload credentials securely
- Update `VITE_API_URL` to production API

See `INTEGRATION_COMPLETE.md` deployment section for details.

---

## 🐛 Troubleshooting

### Game Won't Load
1. Clear cache (Ctrl+Shift+R)
2. Check browser console (F12)
3. Verify dev server is running
4. Try different browser

### Build Fails
```powershell
# Reinstall dependencies
npm install

# Clear cache
rm -rf node_modules dist
npm install
```

### Images Not Showing
All images already exist in `public/` folder! ✅

If still missing:
- hero.png (Levi's photo)
- envelope.png (Small avatar)
- footer.jpg (Family photo)
- left.png & right.png (Court-side standees)

---

## 📞 Need Help?

### Check These First
1. `HOOPS_GAME_READY.md` - Game troubleshooting
2. `GET_STARTED.md` - Sheets troubleshooting
3. `INTEGRATION_COMPLETE.md` - Full checklist
4. Browser console (F12) - Error messages

### Common Fixes
- **Clear cache**: Ctrl+Shift+R or Cmd+Shift+R
- **Restart server**: Stop and `npm run dev` again
- **Reinstall**: `npm install`
- **Different browser**: Try Chrome if using Safari

---

## 🎊 Ready to Go!

Everything is set up and ready. The game works immediately!

**Start now:**
```powershell
npm run dev
```

Then visit: **http://localhost:5173?hoops**

Have fun and happy 1st birthday to Levi! 🎂🏀

---

**Made with ❤️ for Levi's Special Day**

Enjoy! 🎉
