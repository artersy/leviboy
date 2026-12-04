# 🏀 Levi's 1st Birthday Hoops - Integration Guide

## 📋 Overview

This document explains how to integrate the 3D basketball hoops game into your Levi birthday wishes app.

## 🎮 Game Features

### Core Gameplay
- **3D Basketball Court**: Full Three.js 3D environment with physics simulation
- **Two Control Modes**: 
  - Drag/Slingshot aim (mobile-friendly)
  - One-button timing challenge
- **Multiple Ball Skins**: 
  - Levi's Denim #1 (Classic)
  - Cupcake Sprinkle (+3 Swish Bonus)
  - Golden #1 Crown (Wide Swish Magnet)

### Game Modes
- **60s Party Mode**: Timed arcade challenge
- **Free Play Mode**: Casual practice mode

### Progressive Difficulty
- **15+ pts**: "PARTY TIME!" - Hoop moves side-to-side
- **30+ pts**: "ONE-DERFUL FEVER MODE" - 2X points, faster movement
- **45+ pts**: "GRAND 1ST BDAY FINALE" - Hoop floats in figure-8 pattern

### Special Features
- Floating bonus star collectibles (extra points)
- Mystery gift boxes (+5s time or +5 bonus points)
- Toy train easter egg (hit for bonus)
- Streak multipliers
- Confetti celebrations
- Cheering mascots (Bunny, Bear, Lion)
- Levi photo standees

### Birthday Theme Elements
- Rainbow arch backdrop
- Pastel balloon garland
- Picket fence decorations
- ABC/123 wooden blocks
- Giant cupcake props
- Birthday party hats on mascots
- Court decorated with "LEVI #1" branding

## 📂 Integration Options

### Option 1: Standalone Game Page (Recommended)

Add as a separate page in your app that users can access after submitting a wish.

```typescript
// pages/hoops.tsx
import HoopsGame from './hoops-game';

export default function HoopsPage() {
  return <HoopsGame />;
}
```

**Update App.tsx:**
```typescript
type Page = 'landing' | 'envelope' | 'invitation' | 'admin' | 'hoops';

function getInitialPage(): Page {
  // Add hoops route check
  if (firstSegment === 'hoops' || pathname === '/hoops') {
    return 'hoops';
  }
  // ... existing code
}

// In render:
if (currentPage === 'hoops') {
  return <HoopsPage />;
}
```

### Option 2: Post-Wish Unlock

Show the game as a reward after users submit their birthday wish.

```typescript
// pages/invitation.tsx
const [showGame, setShowGame] = useState(false);

const handleWishSubmit = async () => {
  // ... existing wish submission code
  setShowGame(true); // Unlock game after wish
};

return (
  <>
    {!showGame ? (
      // Existing invitation content
    ) : (
      <HoopsGame guestName={senderName} guestWish={message} />
    )}
  </>
);
```

### Option 3: Tab/Section in Invitation Page

Add as an interactive section alongside wishes.

```typescript
const [activeTab, setActiveTab] = useState('wishes'); // 'wishes' | 'game'

<div className="tabs">
  <button onClick={() => setActiveTab('wishes')}>
    Birthday Wishes
  </button>
  <button onClick={() => setActiveTab('game')}>
    🏀 Play Hoops Game
  </button>
</div>

{activeTab === 'wishes' && <WishesSection />}
{activeTab === 'game' && <HoopsGame />}
```

## 📦 Required Dependencies

```bash
cd c:\Users\Lea\Levi\leviboy
npm install three @types/three
```

**Update package.json:**
```json
{
  "dependencies": {
    "three": "^0.160.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@types/three": "^0.160.0"
  }
}
```

## 📁 File Structure

```
leviboy/
├── pages/
│   ├── landing.tsx
│   ├── envelope.tsx
│   ├── invitation.tsx
│   ├── admin.tsx
│   └── hoops.tsx               # NEW: Game page
│
├── public/
│   ├── hero.png                # Levi's photo for game UI
│   ├── envelope.png            # For score HUD
│   ├── footer.jpg              # Game over screen (Levi + parents)
│   ├── left.png                # Court-side Levi standee (left)
│   └── right.png               # Court-side Levi standee (right)
│
└── src/
    └── App.tsx                 # Update with hoops route
```

## 🎨 Asset Requirements

### Required Images (place in `public/` folder)

1. **hero.png** (Already exists)
   - Used in game unlock modal
   - Levi's portrait photo

2. **envelope.png** (Already exists)
   - Used in score HUD badge
   - Small circular avatar

3. **footer.jpg** (May need to create)
   - Game over screen
   - Levi with mom and dad
   - Recommended size: 400x300px
   - Should be a family photo

4. **left.png** (New - create cutout)
   - Court-side Levi photo standee (left side)
   - Transparent PNG cutout of Levi
   - Recommended size: 500x700px
   - Full body or upper body portrait

5. **right.png** (New - create cutout)
   - Court-side Levi photo standee (right side)
   - Can be same as left.png or different pose
   - Same specifications as left.png

### Creating Photo Standees

**Quick method:**
1. Take a good photo of Levi (full body or upper body)
2. Use an online background remover:
   - [remove.bg](https://www.remove.bg/)
   - [Adobe Express Background Remover](https://www.adobe.com/express/feature/image/remove-background)
3. Save as PNG with transparency
4. Rename to `left.png` and `right.png`

**Alternative (use same image):**
```bash
# If you only have one photo
copy public\hero.png public\left.png
copy public\hero.png public\right.png
```

## 🔗 Integration Steps

### Step 1: Install Dependencies
```powershell
cd c:\Users\Lea\Levi\leviboy
npm install three @types/three
```

### Step 2: Create Game File
```powershell
# Create the game component file
New-Item -Path "pages\hoops.tsx" -ItemType File
```

Copy the hoops game code into `pages/hoops.tsx`

### Step 3: Add Route to App.tsx
```typescript
// src/App.tsx
import HoopsPage from '../pages/hoops';

type Page = 'landing' | 'envelope' | 'invitation' | 'admin' | 'hoops';

function getInitialPage(): Page {
  const rawSearch = window.location.search.replace(/^\?/, '').toLowerCase();
  const pathname = window.location.pathname.toLowerCase();
  const firstSegment = rawSearch.split('&')[0];

  if (firstSegment === 'admin' || pathname === '/admin') {
    return 'admin';
  }
  if (firstSegment === 'hoops' || pathname === '/hoops') {
    return 'hoops';
  }
  if (firstSegment === 'invitation' || pathname === '/invitation') {
    return 'invitation';
  }
  if (firstSegment === 'envelope' || pathname === '/envelope') {
    return 'envelope';
  }
  return 'landing';
}

export default function App() {
  // ... existing code

  if (currentPage === 'admin') {
    return <AdminPage />;
  }

  if (currentPage === 'hoops') {
    return <HoopsPage />;
  }

  if (currentPage === 'invitation') {
    return <InvitationPage />;
  }

  // ... rest of code
}
```

### Step 4: Prepare Images
```powershell
# Check which images exist
Test-Path public\hero.png
Test-Path public\envelope.png
Test-Path public\footer.jpg
Test-Path public\left.png
Test-Path public\right.png

# If missing, create or copy placeholders
# You'll need to add your actual photos
```

### Step 5: Add Game Link to Invitation Page
```typescript
// pages/invitation.tsx

// Add a "Play Game" button after submitting wish
<div className="text-center mt-8">
  <a
    href="?hoops"
    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform"
  >
    🏀 Play Levi's Birthday Hoops!
  </a>
</div>
```

### Step 6: Test Integration
```powershell
# Start the app
npm run dev

# Visit different routes:
# http://localhost:5173
# http://localhost:5173?hoops
# http://localhost:5173/hoops
```

## 🎯 Customization Options

### Personalize Game Content

**Update congratulations messages:**
```typescript
// In pages/hoops.tsx, search for:
const praises = isSwish
  ? ['SWISH FOR LEVI!! ✨', 'SUPER 1ST SWISH! 🌟', 'ROOKIE ALL-STAR!! 🎉']
  : ['YAY LEVI!! 🏀', 'HAPPY 1ST BDAY! 🎂', 'GO BABY LEVI!! 🎈'];

// Add your own family-specific messages
```

**Customize quick wish suggestions:**
```typescript
const QUICK_WISH_SUGGESTIONS = [
  "Happy 1st Birthday Baby Levi! 🎂💙",
  "Stay cute, healthy & joyful always! 🌟",
  // Add more personalized suggestions
];
```

### Adjust Game Difficulty

**Make easier:**
```typescript
// Search for these values in the game code:
const RIM_RADIUS = 0.62; // Increase to 0.75 for bigger hoop
const GRAVITY = -16.5;    // Decrease to -14 for easier shots
```

**Change scoring thresholds:**
```typescript
const isPartyMoving = currentScore >= 15; // Change to 10 for earlier unlock
const isFeverMode = currentScore >= 30;   // Change to 20
const isFinaleMode = currentScore >= 45;  // Change to 30
```

## 🌐 Mobile Optimization

The game is already mobile-friendly with:
- Touch controls (drag to aim)
- Responsive UI scaling
- Mobile-first button sizing

**Additional mobile tweaks:**
```typescript
// Adjust for smaller screens
const camera = new THREE.PerspectiveCamera(
  window.innerWidth < 768 ? 55 : 48, // Wider FOV on mobile
  width / height,
  0.1,
  100
);
```

## 🎨 Styling Tips

### Match Your App Theme

**Update colors to match your brand:**
```typescript
// Search and replace color classes:
// 'bg-sky-400' → 'bg-blue-400' (your primary color)
// 'border-amber-400' → 'border-yellow-400' (accent)
// 'text-sky-600' → 'text-blue-600'
```

### Custom Fonts
```css
/* In index.css */
@import url('https://fonts.googleapis.com/css2?family=Chewy&display=swap');

.font-game {
  font-family: 'Chewy', cursive;
}
```

Apply to game UI:
```typescript
<h1 className="font-game text-3xl">
  Levi's 1st Birthday Hoops!
</h1>
```

## 📊 Analytics Integration

### Track Game Events

```typescript
// Add after score events
const handleScoreEvent = useCallback(({ isSwish, gotStar }) => {
  // ... existing score logic
  
  // Analytics
  if (window.gtag) {
    window.gtag('event', 'game_score', {
      event_category: 'hoops_game',
      event_label: isSwish ? 'swish' : 'score',
      value: score
    });
  }
}, [score]);
```

### Track Game Completions

```typescript
// When game ends
useEffect(() => {
  if (isGameOver && window.gtag) {
    window.gtag('event', 'game_complete', {
      event_category: 'hoops_game',
      score: score,
      high_score: highScore
    });
  }
}, [isGameOver, score, highScore]);
```

## 🐛 Troubleshooting

### "Module not found: three"
```powershell
npm install three @types/three
```

### Game not loading
1. Check browser console for errors
2. Verify all image paths are correct
3. Test on latest Chrome/Safari/Edge

### Performance issues
```typescript
// Reduce quality for older devices
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = window.innerWidth > 768; // Disable shadows on mobile
```

### Images not showing
```powershell
# Verify images exist
dir public\*.png
dir public\*.jpg

# Check paths in code (should be relative)
src="hero.png"  # ✓ Correct
src="/hero.png" # ✓ Also works
src="public/hero.png" # ✗ Wrong
```

## 🚀 Deployment Notes

### Build Optimization

Three.js is large. Optimize for production:

```json
// vite.config.ts (or create if missing)
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three': ['three']
        }
      }
    }
  }
});
```

### Lazy Loading

Load game only when needed:
```typescript
// App.tsx
import { lazy, Suspense } from 'react';

const HoopsPage = lazy(() => import('../pages/hoops'));

// In render:
if (currentPage === 'hoops') {
  return (
    <Suspense fallback={<div>Loading game...</div>}>
      <HoopsPage />
    </Suspense>
  );
}
```

## 📱 Testing Checklist

- [ ] Game loads on desktop
- [ ] Game loads on mobile
- [ ] All images display correctly
- [ ] Sound effects work (and can be muted)
- [ ] Controls work (both drag and one-button)
- [ ] Game over screen shows correctly
- [ ] Share function works
- [ ] Birthday wish persists through game
- [ ] Navigation back to invitation works
- [ ] No console errors

## 🎊 Launch Recommendations

### Soft Launch
1. Test with family first
2. Share link to game: `yourdomain.com?hoops`
3. Get feedback on difficulty

### Full Integration
1. Add prominent "Play Game" button on invitation
2. Show game preview on landing page
3. Include in social media posts

### Engagement Tips
- Post high scores on social media
- Create leaderboard (optional backend integration)
- Offer prize for highest score at party

---

## 🎮 Quick Start Commands

```powershell
# 1. Install dependencies
npm install three @types/three

# 2. Create game file
New-Item -Path "pages\hoops.tsx" -ItemType File
# (Paste game code into this file)

# 3. Update App.tsx with hoops route

# 4. Test locally
npm run dev
# Visit: http://localhost:5173?hoops

# 5. Build for production
npm run build
```

---

## 💡 Pro Tips

1. **Test Early**: Try the game on actual mobile devices, not just browser dev tools
2. **Photo Quality**: Use high-res photos (but optimize file sizes)
3. **Difficulty**: Start easier than you think - it's harder on mobile
4. **Wishes First**: Make sure wish submission is smooth before adding game
5. **Performance**: Monitor frame rate - should stay above 30fps on mobile

---

## 🎁 Optional Enhancements

### Add to Wish Submission Flow

After someone submits a wish, automatically show game:

```typescript
const [showGameUnlock, setShowGameUnlock] = useState(false);

const handleWishSubmit = async () => {
  // ... save wish ...
  setShowGameUnlock(true);
};

{showGameUnlock && (
  <div className="game-unlock-modal">
    <h2>🎉 Thank you for your wish!</h2>
    <p>Play Levi's birthday game as a thank you!</p>
    <button onClick={() => navigate('?hoops')}>
      🏀 Play Now
    </button>
  </div>
)}
```

### Leaderboard Integration

Connect to your existing database:

```typescript
// After game over
const saveScore = async () => {
  await fetch(`${API_URL}/api/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: guestName,
      score: score,
      wish: guestWish
    })
  });
};
```

---

**Made with ❤️ for Levi's 1st Birthday!**
