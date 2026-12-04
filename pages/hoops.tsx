// @ts-nocheck
/* eslint-disable */
import { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Play,
  Hand,
  Zap,
  Share2,
  Heart,
  Check,
  MessageSquare,
  Lock,
  Unlock
} from 'lucide-react';

// ==========================================
// 1. WEB AUDIO SOUND EFFECTS SYNTHESIZER
// ==========================================
class SoundFX {
  ctx: AudioContext | null;
  muted: boolean;

  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playThrow() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playBounce(intensity = 0.6) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.11);

    const vol = Math.min(0.32, Math.max(0.04, intensity * 0.28));
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  playRim() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.08);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playSwish() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.24;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.value = 1.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playScore(isSwish = false, gotStar = false) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ctx = this.ctx; // Store reference for closure
    const now = ctx.currentTime;
    const notes = isSwish
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
      : [523.25, 659.25, 783.99, 1046.5];

    if (gotStar) {
      notes.push(1567.98);
    }

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);

      gain.gain.setValueAtTime(0.22, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.25);
    });
  }

  playStarCollect() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    [880, 1174.66, 1567.98].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.05);
      gain.gain.setValueAtTime(0.2, now + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.22);
    });
  }

  playTrainWhistle() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    [587.33, 739.99].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    });
  }

  playBirthdayJingle() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const melody = [
      { f: 392.0, t: 0.0, d: 0.16 },
      { f: 392.0, t: 0.18, d: 0.16 },
      { f: 440.0, t: 0.36, d: 0.32 },
      { f: 392.0, t: 0.72, d: 0.32 },
      { f: 523.25, t: 1.08, d: 0.32 },
      { f: 493.88, t: 1.44, d: 0.55 }
    ];

    melody.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.2, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.02);
    });
  }

  playFeverChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      gain.gain.setValueAtTime(0.18, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.27);
    });
  }

  playGiftPop() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.14);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }
}

const sfx = new SoundFX();

// ==========================================
// 2. GAME CONSTANTS & PHYSICS PARAMETERS
// ==========================================
const GRAVITY = -16.5;
const BALL_RADIUS = 0.34;
const RIM_Y = 3.05;
const RIM_Z = -3.65;
const RIM_RADIUS = 0.62;
const RIM_TUBE = 0.055;
const BACKBOARD_Z = -4.28;
const BACKBOARD_Y = 3.55;
const BACKBOARD_W = 2.75;
const BACKBOARD_H = 1.9;

const BALL_SKINS = [
  {
    id: 'levi-denim',
    name: "Levi's Denim #1",
    perk: 'All-Star Classic',
    primary: '#4E80B8',
    secondary: '#93C5FD',
    stripe: '#1E3A8A',
    cheek: '#FF9CEE',
    badgeColor: 'bg-sky-500'
  },
  {
    id: 'cupcake-sprinkle',
    name: 'Cupcake Sprinkle',
    perk: '+3 Swish Bonus!',
    primary: '#FF85B3',
    secondary: '#FFF3B0',
    stripe: '#C9184A',
    cheek: '#FFD166',
    badgeColor: 'bg-pink-400'
  },
  {
    id: 'golden-crown',
    name: 'Golden #1 Crown',
    perk: 'Wide Swish Magnet!',
    primary: '#FFD166',
    secondary: '#FFF8D6',
    stripe: '#D97706',
    cheek: '#FF70A6',
    badgeColor: 'bg-amber-400'
  }
];

const SHOOT_SPOTS = [
  new THREE.Vector3(0, 1.35, 3.2),
  new THREE.Vector3(-1.35, 1.35, 2.9),
  new THREE.Vector3(1.35, 1.35, 2.9),
  new THREE.Vector3(-0.7, 1.35, 3.6),
  new THREE.Vector3(0.7, 1.35, 3.6)
];

const QUICK_WISH_SUGGESTIONS = [
  "Happy 1st Birthday Baby Levi! 🎂💙",
  "Stay cute, healthy & joyful always! 🌟",
  "Cheers to 1 year of pure joy, Levi! 🎈",
  "Go Rookie All-Star Levi! Love you! 🏀✨"
];

// ==========================================
// 3. PROCEDURAL CANVAS TEXTURES & HELPERS
// ==========================================
function createBallTexture(skinId) {
  const skin = BALL_SKINS.find((s) => s.id === skinId) || BALL_SKINS[0];
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = skin.primary;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = skin.secondary;
  ctx.globalAlpha = 0.4;
  for (let x = 0; x < 512; x += 64) {
    ctx.beginPath();
    ctx.arc(x + 32, 42, 12, 0, Math.PI * 2);
    ctx.arc(x + 32, 214, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Cupcake sprinkle dots if cupcake skin
  if (skinId === 'cupcake-sprinkle') {
    const sprinkleCols = ['#FFD166', '#72EFDD', '#BAE1FF', '#FFFFFF', '#A78BFA'];
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = sprinkleCols[i % sprinkleCols.length];
      ctx.save();
      ctx.translate((i * 47) % 512, 20 + ((i * 31) % 216));
      ctx.rotate(i * 0.5);
      ctx.fillRect(-6, -2.5, 12, 5);
      ctx.restore();
    }
  }

  ctx.strokeStyle = skin.stripe;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(512, 128);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.moveTo(384, 0);
  ctx.lineTo(384, 256);
  ctx.stroke();

  // Cute Face on Front (u=0.5 => x=256)
  ctx.fillStyle = '#2B2D42';
  ctx.beginPath();
  ctx.arc(232, 114, 12, 0, Math.PI * 2);
  ctx.arc(280, 114, 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(228, 109, 4.5, 0, Math.PI * 2);
  ctx.arc(276, 109, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skin.cheek;
  ctx.beginPath();
  ctx.ellipse(216, 130, 11, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(296, 130, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(256, 128, 16, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // "#1 LEVI" Emblem on Back (u=0 => x=0/512)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(512, 128, 36, 0, Math.PI * 2);
  ctx.arc(0, 128, 36, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = skin.stripe;
  ctx.font = '900 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('#1', 0, 130);
  ctx.fillText('#1', 512, 130);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createBackboardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Soft pastel cream background
  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, 512, 384);

  // Rainbow pastel stripes across top
  const stripeColors = ['#FF9CEE', '#FFD166', '#72EFDD', '#BAE1FF', '#BDB2FF'];
  stripeColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(20 + i * 94, 16, 94, 14);
  });

  // Outer baby-blue border
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 490, 362);

  // Festive birthday bunting flags across top corners
  const flagColors = ['#FF70A6', '#FFD166', '#70D6FF', '#A78BFA', '#6EE7B7'];
  for (let i = 0; i < 9; i++) {
    const fx = 42 + i * 50;
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.beginPath();
    ctx.moveTo(fx - 18, 28);
    ctx.lineTo(fx + 18, 28);
    ctx.lineTo(fx, 56);
    ctx.closePath();
    ctx.fill();
  }

  // "LEVI TURNS 1!" banner text
  ctx.fillStyle = '#0284C7';
  ctx.font = '900 32px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LEVI TURNS 1!', 256, 92);

  // Shooter's target square
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 14;
  ctx.strokeRect(166, 175, 180, 132);

  // Cute "1st" badges on left and right
  [92, 420].forEach((bx) => {
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(bx, 180, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#78350F';
    ctx.font = '900 26px sans-serif';
    ctx.fillText('1st', bx, 189);
  });

  // Cute smiling face inside target square
  ctx.fillStyle = '#2B2D42';
  ctx.beginPath();
  ctx.arc(224, 224, 9, 0, Math.PI * 2);
  ctx.arc(288, 224, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FF9CEE';
  ctx.beginPath();
  ctx.ellipse(208, 240, 11, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(304, 240, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#2B2D42';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(256, 236, 18, 0.12 * Math.PI, 0.88 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createCourtTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Warm sunlit pastel wood/playmat court
  ctx.fillStyle = '#FDE4CF';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle pastel rainbow court stripes
  const stripes = ['#FFCFD2', '#FDE4CF', '#FBF8CC', '#B9FBC0', '#A3C4F3', '#CFBAF0'];
  stripes.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.35;
    ctx.fillRect(i * (512 / 6), 0, 512 / 6, 512);
  });
  ctx.globalAlpha = 1;

  // Baby blue free-throw key & arc
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 10;
  ctx.strokeRect(156, 20, 200, 210);

  ctx.beginPath();
  ctx.arc(256, 230, 100, 0, Math.PI);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(256, 80, 235, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();

  // Big "LEVI #1" court center medallion
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(256, 390, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#0284C7';
  ctx.font = '900 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LEVI', 256, 384);
  ctx.fillStyle = '#F59E0B';
  ctx.font = '900 26px sans-serif';
  ctx.fillText('#1', 256, 412);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createBlockTexture(letter, bgColor, textColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 22;
  ctx.strokeRect(14, 14, 228, 228);

  ctx.fillStyle = textColor;
  ctx.font = '900 140px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 128, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createRoundedBoxGeometry(width, height, depth, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x, y + radius);
  shape.lineTo(x, y + height - radius);
  shape.quadraticCurveTo(x, y + height, x + radius, y + height);
  shape.lineTo(x + width - radius, y + height);
  shape.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
  shape.lineTo(x + width, y + radius);
  shape.quadraticCurveTo(x + width, y, x + width - radius, y);
  shape.lineTo(x + radius, y);
  shape.quadraticCurveTo(x, y, x, y + radius);

  const extrudeSettings = {
    steps: 1,
    depth: depth,
    bevelEnabled: true,
    bevelThickness: radius * 0.5,
    bevelSize: radius * 0.5,
    bevelSegments: 3
  };
  const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geom.center();
  return geom;
}

function buildMascot(type) {
  const group = new THREE.Group();
  const isBunny = type === 'bunny';
  const isLion = type === 'lion';

  const bodyColor = isBunny ? '#FFF5F7' : isLion ? '#F4A261' : '#D4A373';
  const accentColor = isBunny ? '#FF9CEE' : isLion ? '#E76F51' : '#FAEDCD';

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.55 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#2B2D42', roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), bodyMat);
  body.position.y = 0.45;
  body.castShadow = true;
  group.add(body);

  // Lion Mane
  if (isLion) {
    const maneMat = new THREE.MeshStandardMaterial({ color: '#D97706', roughness: 0.65 });
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), maneMat);
      puff.position.set(Math.cos(ang) * 0.36, 1.05 + Math.sin(ang) * 0.36, -0.04);
      group.add(puff);
    }
  }

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 24), bodyMat);
  head.position.y = 1.05;
  head.castShadow = true;
  group.add(head);

  if (isBunny) {
    [-0.14, 0.14].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 8, 12), bodyMat);
      ear.position.set(ex, 1.54, 0);
      ear.castShadow = true;
      group.add(ear);

      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.26, 8, 12), accentMat);
      inner.position.set(ex, 1.54, 0.04);
      group.add(inner);
    });
  } else {
    [-0.26, 0.26].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), bodyMat);
      ear.position.set(ex, 1.36, 0);
      ear.castShadow = true;
      group.add(ear);
    });
  }

  // Cute Birthday Party Hat on Mascot!
  const hatMat = new THREE.MeshStandardMaterial({
    color: isBunny ? '#38BDF8' : isLion ? '#A78BFA' : '#FF70A6',
    roughness: 0.35
  });
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.34, 16), hatMat);
  hat.position.set(0, 1.52, 0.04);
  hat.rotation.x = 0.12;
  group.add(hat);

  const pom = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 12, 12),
    new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.3 })
  );
  pom.position.set(0, 1.69, 0.06);
  group.add(pom);

  [-0.13, 0.13].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 12), eyeMat);
    eye.position.set(ex, 1.09, 0.35);
    group.add(eye);
  });

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), accentMat);
  nose.position.set(0, 1.0, 0.37);
  group.add(nose);

  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.24, 8, 12), bodyMat);
  leftArm.position.set(-0.48, 0.62, 0.05);
  leftArm.rotation.z = 0.5;
  group.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.24, 8, 12), bodyMat);
  rightArm.position.set(0.48, 0.62, 0.05);
  rightArm.rotation.z = -0.5;
  group.add(rightArm);

  return { group, leftArm, rightArm };
}

function buildPhotoStandee(imageUrl, heightWorld = 2.05) {
  const group = new THREE.Group();
  const loader = new THREE.TextureLoader();

  const cardMat = new THREE.MeshBasicMaterial({
    color: '#FFFFFF',
    transparent: true,
    alphaTest: 0.15,
    side: THREE.DoubleSide
  });

  const cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.4, heightWorld), cardMat);
  cardMesh.position.y = heightWorld * 0.5 + 0.08;
  group.add(cardMesh);

  loader.load(
    imageUrl,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect =
        tex.image && tex.image.width && tex.image.height
          ? tex.image.width / tex.image.height
          : 0.7;
      cardMesh.geometry.dispose();
      cardMesh.geometry = new THREE.PlaneGeometry(heightWorld * aspect, heightWorld);
      cardMat.map = tex;
      cardMat.needsUpdate = true;
    },
    undefined,
    () => {
      cardMesh.visible = false;
    }
  );

  // Cute pastel podium base under Levi's standee
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.62, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.35 })
  );
  base.position.y = 0.07;
  base.receiveShadow = true;
  group.add(base);

  const trim = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.03, 12, 24),
    new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.25 })
  );
  trim.rotation.x = Math.PI / 2;
  trim.position.y = 0.14;
  group.add(trim);

  return group;
}

function buildCupcakeProp(frostingColor, wrapperColor) {
  const group = new THREE.Group();
  const wrapper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.3, 0.45, 20),
    new THREE.MeshStandardMaterial({ color: wrapperColor, roughness: 0.5 })
  );
  wrapper.position.y = 0.225;
  wrapper.castShadow = true;
  group.add(wrapper);

  const frostingMat = new THREE.MeshStandardMaterial({ color: frostingColor, roughness: 0.35 });
  const swirl1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), frostingMat);
  swirl1.scale.set(1, 0.65, 1);
  swirl1.position.y = 0.52;
  swirl1.castShadow = true;
  group.add(swirl1);

  const swirl2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), frostingMat);
  swirl2.scale.set(1, 0.75, 1);
  swirl2.position.y = 0.74;
  group.add(swirl2);

  const cherry = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 14, 14),
    new THREE.MeshStandardMaterial({ color: '#FF595E', roughness: 0.2 })
  );
  cherry.position.y = 0.96;
  group.add(cherry);

  return group;
}

function buildToyTrain() {
  const trainGroup = new THREE.Group();
  const carColors = ['#FF85B3', '#72EFDD', '#FFD166', '#BDB2FF'];
  const cars = [];

  carColors.forEach((col, idx) => {
    const car = new THREE.Group();
    const body = new THREE.Mesh(
      createRoundedBoxGeometry(0.58, 0.44, 0.85, 0.06),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    body.position.y = 0.32;
    body.castShadow = true;
    car.add(body);

    // Smokestack on engine (idx === 0)
    if (idx === 0) {
      const stack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.08, 0.28, 14),
        new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.3 })
      );
      stack.position.set(0, 0.62, 0.22);
      car.add(stack);
    }

    // 4 Wooden Wheels
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#2B2D42', roughness: 0.4 });
    [
      [-0.31, 0.14, 0.24],
      [0.31, 0.14, 0.24],
      [-0.31, 0.14, -0.24],
      [0.31, 0.14, -0.24]
    ].forEach(([wx, wy, wz]) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 14), wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      car.add(wheel);
    });

    trainGroup.add(car);
    cars.push(car);
  });

  return { trainGroup, cars };
}

// ==========================================
// 4. PURE THREE.JS 3D VIEWPORT COMPONENT
// ==========================================
function CuteHoopsThreeViewport({
  skinId,
  controlMode,
  isCharging,
  chargePower,
  shootReleaseObj,
  gameMode,
  score,
  isPlaying,
  onScoreEvent,
  onTrainWhistle,
  onGiftPop,
  resetTrigger,
  celebrateTrigger
}) {
  const containerRef = useRef(null);

  const propsRef = useRef({
    skinId,
    controlMode,
    isCharging,
    chargePower,
    gameMode,
    score,
    isPlaying,
    onScoreEvent,
    onTrainWhistle,
    onGiftPop,
    celebrateTrigger
  });

  useEffect(() => {
    propsRef.current = {
      skinId,
      controlMode,
      isCharging,
      chargePower,
      gameMode,
      score,
      isPlaying,
      onScoreEvent,
      onTrainWhistle,
      onGiftPop,
      celebrateTrigger
    };
  }, [skinId, controlMode, isCharging, chargePower, gameMode, score, isPlaying, onScoreEvent, onTrainWhistle, onGiftPop, celebrateTrigger]);

  const simRef = useRef({
    ballMesh: null,
    spawnPos: new THREE.Vector3(0, 1.35, 3.2),
    pos: new THREE.Vector3(0, 1.35, 3.2),
    vel: new THREE.Vector3(0, 0, 0),
    angVel: new THREE.Vector3(0, 0, 0),
    inFlight: false,
    scoredThisShot: false,
    hitRimThisShot: false,
    collectedStarThisShot: false,
    poppedGiftThisShot: false,
    prevY: 1.35,
    flightTimer: 0,
    netSway: 0,
    hoopX: 0,
    hoopYOffset: 0,
    bonusStarActive: true,
    bonusStarPos: new THREE.Vector3(0, 3.85, -1.8),
    giftActive: true,
    giftPos: new THREE.Vector3(-1.4, 3.4, -2.5),
    giftType: 'time',
    confettiActive: false,
    confettiTimer: 0,
    confettiParticles: [],
    trailParticles: [],
    trajectoryMeshes: [],
    drag: {
      isDragging: false,
      startX: 0,
      startY: 0,
      launchVel: new THREE.Vector3(0, 8.5, -7.8)
    },
    launchBall: null,
    resetBallToSpot: null,
    updateTrajectory: null,
    getIdealVelocityToHoop: null
  });

  useEffect(() => {
    const sim = simRef.current;
    if (sim.ballMesh && sim.ballMesh.material) {
      const oldMap = sim.ballMesh.material.map;
      sim.ballMesh.material.map = createBallTexture(skinId);
      sim.ballMesh.material.needsUpdate = true;
      if (oldMap) oldMap.dispose();
    }
  }, [skinId]);

  useEffect(() => {
    const sim = simRef.current;
    if (sim.resetBallToSpot) {
      sim.resetBallToSpot(true);
    }
  }, [resetTrigger]);

  useEffect(() => {
    const sim = simRef.current;
    if (!sim.updateTrajectory || !sim.getIdealVelocityToHoop) return;

    if (controlMode === 'one-button' && isCharging && !sim.inFlight && isPlaying) {
      const vel = sim.getIdealVelocityToHoop(sim.spawnPos, chargePower, sim.hoopX, sim.hoopYOffset);
      sim.updateTrajectory(sim.spawnPos, vel);
    } else if (controlMode === 'one-button' && !isCharging) {
      sim.updateTrajectory(null, null);
    }
  }, [controlMode, isCharging, chargePower, isPlaying]);

  useEffect(() => {
    const sim = simRef.current;
    if (shootReleaseObj && controlMode === 'one-button' && !sim.inFlight && isPlaying && sim.launchBall) {
      const vel = sim.getIdealVelocityToHoop(sim.spawnPos, shootReleaseObj.power, sim.hoopX, sim.hoopYOffset);
      sim.launchBall(vel);
    }
  }, [shootReleaseObj, controlMode, isPlaying]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sim = simRef.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#CBE8FF');
    scene.fog = new THREE.Fog('#CBE8FF', 16, 36);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 3.35, 7.6);
    camera.lookAt(0, 2.35, -2.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#95D5B2', 1.15);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight('#FFF3B0', 1.45);
    dirLight.position.set(6, 12, 8);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 30;
    dirLight.shadow.camera.left = -8;
    dirLight.shadow.camera.right = 8;
    dirLight.shadow.camera.top = 8;
    dirLight.shadow.camera.bottom = -8;
    scene.add(dirLight);

    // Meadow Ground
    const meadow = new THREE.Mesh(
      new THREE.CircleGeometry(28, 48),
      new THREE.MeshStandardMaterial({ color: '#B7E4C7', roughness: 0.85 })
    );
    meadow.rotation.x = -Math.PI / 2;
    meadow.position.y = -0.02;
    meadow.receiveShadow = true;
    scene.add(meadow);

    // Pastel Rainbow Court Floor
    const courtTex = createCourtTexture();
    const court = new THREE.Mesh(
      new THREE.PlaneGeometry(9.4, 11.4),
      new THREE.MeshStandardMaterial({ map: courtTex, roughness: 0.45 })
    );
    court.rotation.x = -Math.PI / 2;
    court.position.set(0, 0, -0.5);
    court.receiveShadow = true;
    scene.add(court);

    const courtBorder = new THREE.Mesh(
      new THREE.BoxGeometry(9.8, 0.14, 11.8),
      new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.5 })
    );
    courtBorder.position.set(0, -0.06, -0.5);
    courtBorder.receiveShadow = true;
    scene.add(courtBorder);

    // ====================================================
    // STUDIO PHOTOSHOOT WORLD (from hero-bg.jpg!)
    // ====================================================
    // 1. Giant Pastel Rainbow Arch Framing the Court
    const rainbowGroup = new THREE.Group();
    rainbowGroup.position.set(0, 0.2, -5.8);
    const rainbowColors = ['#FF9CEE', '#FFD166', '#72EFDD', '#70D6FF', '#BDB2FF'];
    rainbowColors.forEach((col, i) => {
      const r = 6.2 - i * 0.42;
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.22, 16, 48, Math.PI),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
      );
      rainbowGroup.add(arch);
    });
    scene.add(rainbowGroup);

    // 2. Lush Pastel Balloon Garland Around the Rainbow Arch
    const balloonColors = ['#FF9CEE', '#BAE1FF', '#FFD166', '#72EFDD', '#BDB2FF', '#FFADAD'];
    for (let i = 0; i <= 26; i++) {
      const ang = (i / 26) * Math.PI;
      const rad = 6.45 + (i % 2 === 0 ? 0.22 : -0.18);
      const bx = Math.cos(ang) * rad;
      const by = 0.3 + Math.sin(ang) * rad;
      const bz = -5.55 + (i % 3) * 0.16;
      const bSize = 0.36 + (i % 3) * 0.11;

      const balloon = new THREE.Mesh(
        new THREE.SphereGeometry(bSize, 18, 18),
        new THREE.MeshStandardMaterial({
          color: balloonColors[i % balloonColors.length],
          roughness: 0.25
        })
      );
      balloon.position.set(bx, by, bz);
      balloon.castShadow = true;
      scene.add(balloon);
    }

    // 3. Pastel Picket Fence Along the Back
    const fenceColors = ['#FFCFD2', '#FBF8CC', '#B9FBC0', '#A3C4F3', '#CFBAF0'];
    for (let i = -9; i <= 9; i++) {
      const picket = new THREE.Mesh(
        createRoundedBoxGeometry(0.42, 1.35, 0.1, 0.03),
        new THREE.MeshStandardMaterial({
          color: fenceColors[Math.abs(i) % fenceColors.length],
          roughness: 0.45
        })
      );
      picket.position.set(i * 0.56, 0.68, -5.1);
      picket.castShadow = true;
      scene.add(picket);
    }

    // 4. Stacked ABC & 123 Wooden Blocks
    const blockSpecs = [
      { letter: 'A', bg: '#FFCFD2', fg: '#9D174D', pos: [-3.9, 0.42, -4.3] },
      { letter: 'B', bg: '#A3C4F3', fg: '#1E3A8A', pos: [-3.1, 0.42, -4.3] },
      { letter: 'C', bg: '#FBF8CC', fg: '#92400E', pos: [-3.5, 1.24, -4.3] },
      { letter: '1', bg: '#B9FBC0', fg: '#065F46', pos: [3.5, 0.42, -4.3] },
      { letter: '2', bg: '#CFBAF0', fg: '#5B21B6', pos: [3.1, 1.24, -4.3] },
      { letter: '3', bg: '#FFD166', fg: '#78350F', pos: [3.9, 1.24, -4.3] }
    ];
    blockSpecs.forEach((b) => {
      const tex = createBlockTexture(b.letter, b.bg, b.fg);
      const mesh = new THREE.Mesh(
        createRoundedBoxGeometry(0.78, 0.78, 0.78, 0.06),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 })
      );
      mesh.position.set(...b.pos);
      mesh.castShadow = true;
      scene.add(mesh);
    });

    // 5. Giant Cupcake Towers on Left & Right
    const leftCupcake = buildCupcakeProp('#FFF3B0', '#FF85B3');
    leftCupcake.position.set(-4.3, 0, -2.5);
    scene.add(leftCupcake);

    const rightCupcake = buildCupcakeProp('#70D6FF', '#FFD166');
    rightCupcake.position.set(4.3, 0, -2.5);
    scene.add(rightCupcake);

    // 6. Chugging Pastel Toy Train Riding Around the Court Perimeter!
    const { trainGroup, cars: trainCars } = buildToyTrain();
    scene.add(trainGroup);

    // ====================================================
    // MOVING HOOP ASSEMBLY (Pole + Backboard + Rim + Net)
    // ====================================================
    const hoopGroup = new THREE.Group();
    scene.add(hoopGroup);

    const poleMat = new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.35 });
    const poleMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 4.1, 20), poleMat);
    poleMesh.position.set(0, 2.05, BACKBOARD_Z - 0.32);
    poleMesh.castShadow = true;
    hoopGroup.add(poleMesh);

    const basePad = new THREE.Mesh(
      createRoundedBoxGeometry(0.95, 0.65, 0.95, 0.1),
      new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.4 })
    );
    basePad.position.set(0, 0.325, BACKBOARD_Z - 0.32);
    basePad.castShadow = true;
    hoopGroup.add(basePad);

    const bbTex = createBackboardTexture();
    const backboardMesh = new THREE.Mesh(
      createRoundedBoxGeometry(BACKBOARD_W, BACKBOARD_H, 0.12, 0.08),
      new THREE.MeshStandardMaterial({ map: bbTex, roughness: 0.25 })
    );
    backboardMesh.position.set(0, BACKBOARD_Y, BACKBOARD_Z);
    backboardMesh.castShadow = true;
    hoopGroup.add(backboardMesh);

    // Golden "1" Crown atop the Backboard
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, BACKBOARD_Y + BACKBOARD_H * 0.5 + 0.32, BACKBOARD_Z);
    const crownCircle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.25, metalness: 0.2 })
    );
    crownCircle.rotation.x = Math.PI / 2;
    crownGroup.add(crownCircle);

    const numOne = new THREE.Mesh(
      createRoundedBoxGeometry(0.14, 0.44, 0.15, 0.03),
      new THREE.MeshStandardMaterial({ color: '#0284C7', roughness: 0.3 })
    );
    crownGroup.add(numOne);
    hoopGroup.add(crownGroup);

    // Torus Rim
    const rimMesh = new THREE.Mesh(
      new THREE.TorusGeometry(RIM_RADIUS, RIM_TUBE, 16, 36),
      new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.3, metalness: 0.15 })
    );
    rimMesh.position.set(0, RIM_Y, RIM_Z);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.castShadow = true;
    hoopGroup.add(rimMesh);

    // Fever Mode Glowing Golden Halo around Rim
    const feverHalo = new THREE.Mesh(
      new THREE.TorusGeometry(RIM_RADIUS + 0.08, 0.035, 12, 36),
      new THREE.MeshBasicMaterial({ color: '#FFD166', transparent: true, opacity: 0 })
    );
    feverHalo.position.set(0, RIM_Y, RIM_Z);
    feverHalo.rotation.x = Math.PI / 2;
    hoopGroup.add(feverHalo);

    const rimConnector = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.12, 0.35),
      new THREE.MeshStandardMaterial({ color: '#0284C7', roughness: 0.3 })
    );
    rimConnector.position.set(0, RIM_Y, BACKBOARD_Z + 0.18);
    hoopGroup.add(rimConnector);

    // Animated Swish Net
    const netGroup = new THREE.Group();
    netGroup.position.set(0, RIM_Y - 0.38, RIM_Z);
    const netOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(RIM_RADIUS * 0.94, RIM_RADIUS * 0.62, 0.72, 16, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        wireframe: true,
        transparent: true,
        opacity: 0.88
      })
    );
    netGroup.add(netOuter);
    hoopGroup.add(netGroup);

    // Cheering Mascots (Bunny, Bear & Lion!) + Levi's Photo Standees!
    const bunnyMascot = buildMascot('bunny');
    bunnyMascot.group.position.set(-2.35, 0, -2.9);
    bunnyMascot.group.rotation.y = 0.38;
    scene.add(bunnyMascot.group);

    const bearMascot = buildMascot('bear');
    bearMascot.group.position.set(2.35, 0, -2.9);
    bearMascot.group.rotation.y = -0.38;
    scene.add(bearMascot.group);

    const lionMascot = buildMascot('lion');
    lionMascot.group.position.set(-3.2, 0, -1.6);
    lionMascot.group.rotation.y = 0.55;
    scene.add(lionMascot.group);

    const leviLeftStandee = buildPhotoStandee('left.png', 2.05);
    leviLeftStandee.position.set(-3.65, 0, -0.2);
    leviLeftStandee.rotation.y = 0.5;
    scene.add(leviLeftStandee);

    const leviRightStandee = buildPhotoStandee('right.png', 2.05);
    leviRightStandee.position.set(3.65, 0, -0.2);
    leviRightStandee.rotation.y = -0.5;
    scene.add(leviRightStandee);

    // Floating Pastel Clouds
    const clouds = [];
    const cloudMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.9 });
    [
      { x: -6.2, y: 5.8, z: -7.5, s: 1.1 },
      { x: 6.4, y: 6.3, z: -8.5, s: 1.25 },
      { x: -1.5, y: 7.0, z: -10.5, s: 1.4 }
    ].forEach((c) => {
      const cg = new THREE.Group();
      [
        [0, 0, 0, 0.75],
        [-0.65, -0.1, 0, 0.55],
        [0.65, -0.12, 0, 0.58],
        [0.15, 0.35, 0, 0.55]
      ].forEach(([px, py, pz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 16), cloudMat);
        puff.position.set(px, py, pz);
        cg.add(puff);
      });
      cg.position.set(c.x, c.y, c.z);
      cg.scale.setScalar(c.s);
      scene.add(cg);
      clouds.push({ group: cg, baseX: c.x });
    });

    // Floating Bonus Star
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 0.36 : 0.16;
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
      if (i === 0) starShape.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
      else starShape.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    }
    starShape.closePath();

    const starGeom = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2
    });
    starGeom.center();

    const bonusStarMesh = new THREE.Mesh(
      starGeom,
      new THREE.MeshStandardMaterial({
        color: '#FFD166',
        emissive: '#FF9F1C',
        emissiveIntensity: 0.45,
        roughness: 0.2
      })
    );
    bonusStarMesh.position.copy(sim.bonusStarPos);
    scene.add(bonusStarMesh);

    // Floating Mystery Birthday Gift Box (Hit mid-air for +5s Time or +5 Bonus Points!)
    const giftGroup = new THREE.Group();
    const giftBoxMesh = new THREE.Mesh(
      createRoundedBoxGeometry(0.56, 0.56, 0.56, 0.06),
      new THREE.MeshStandardMaterial({ color: '#FF70A6', roughness: 0.3 })
    );
    const ribbon1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.59, 0.59, 0.12),
      new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.2 })
    );
    const ribbon2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.59, 0.59),
      new THREE.MeshStandardMaterial({ color: '#FFD166', roughness: 0.2 })
    );
    giftGroup.add(giftBoxMesh, ribbon1, ribbon2);
    giftGroup.position.copy(sim.giftPos);
    scene.add(giftGroup);

    // Sparkling Ball Trail Pool (for Fever Mode & Streaks)
    const trailColors = ['#FFD166', '#FF9CEE', '#72EFDD', '#BAE1FF', '#FF7A59'];
    const trailPool = [];
    for (let i = 0; i < 24; i++) {
      const tMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 10, 10),
        new THREE.MeshBasicMaterial({
          color: trailColors[i % trailColors.length],
          transparent: true,
          opacity: 0
        })
      );
      tMesh.visible = false;
      scene.add(tMesh);
      trailPool.push({ mesh: tMesh, life: 0 });
    }
    sim.trailParticles = trailPool;
    let trailSpawnIdx = 0;

    // Dotted Trajectory Arc Meshes
    const trajMeshes = [];
    const trajGeom = new THREE.SphereGeometry(0.075, 10, 10);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#38BDF8' : '#FFD166',
        transparent: true,
        opacity: Math.max(0.25, 1 - i * 0.05)
      });
      const dot = new THREE.Mesh(trajGeom, mat);
      dot.visible = false;
      scene.add(dot);
      trajMeshes.push(dot);
    }
    sim.trajectoryMeshes = trajMeshes;

    // Confetti Burst Pool
    const confettiColors = ['#FF9CEE', '#FFD166', '#72EFDD', '#BAE1FF', '#BDB2FF', '#FF7A59'];
    const confettiParticles = [];
    const confGeom = new THREE.BoxGeometry(0.13, 0.13, 0.03);
    for (let i = 0; i < 48; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: confettiColors[i % confettiColors.length],
        roughness: 0.3
      });
      const mesh = new THREE.Mesh(confGeom, mat);
      mesh.visible = false;
      scene.add(mesh);
      confettiParticles.push({
        mesh,
        vel: new THREE.Vector3(),
        rot: new THREE.Vector3()
      });
    }
    sim.confettiParticles = confettiParticles;

    // Cute Smiling Basketball Mesh
    const ballTex = createBallTexture(propsRef.current.skinId);
    const ballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_RADIUS, 32, 32),
      new THREE.MeshStandardMaterial({ map: ballTex, roughness: 0.38 })
    );
    ballMesh.position.copy(sim.spawnPos);
    ballMesh.rotation.set(0, -Math.PI / 2, 0);
    ballMesh.castShadow = true;
    scene.add(ballMesh);
    sim.ballMesh = ballMesh;

    const triggerConfetti = (originPos = null) => {
      sim.confettiActive = true;
      sim.confettiTimer = 0;
      const cx = originPos ? originPos.x : sim.hoopX;
      const cy = originPos ? originPos.y : RIM_Y + sim.hoopYOffset + 0.15;
      const cz = originPos ? originPos.z : RIM_Z;
      sim.confettiParticles.forEach((p) => {
        p.mesh.visible = true;
        p.mesh.position.set(
          cx + (Math.random() - 0.5) * 0.8,
          cy + (Math.random() - 0.5) * 0.8,
          cz + (Math.random() - 0.5) * 0.8
        );
        p.vel.set(
          (Math.random() - 0.5) * 5.6,
          2.6 + Math.random() * 4.2,
          (Math.random() - 0.5) * 5.6
        );
        p.rot.set(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        );
      });
    };

    // Physics Helper Functions
    const getIdealVelocityToHoop = (origin, powerPct, targetHoopX = 0, targetHoopYOffset = 0) => {
      const target = new THREE.Vector3(targetHoopX, RIM_Y + targetHoopYOffset + 0.15, RIM_Z);
      const scale = 0.65 + (powerPct / 100) * 0.65;
      const flightTime = 0.92;
      const dx = (target.x - origin.x) * scale;
      const dz = (target.z - origin.z) * scale;
      const dy = target.y * scale - origin.y;

      const vx = dx / flightTime;
      const vz = dz / flightTime;
      const vy = (dy - 0.5 * GRAVITY * flightTime * flightTime) / flightTime;
      return new THREE.Vector3(vx, vy, vz);
    };
    sim.getIdealVelocityToHoop = getIdealVelocityToHoop;

    const updateTrajectory = (origin, velocity) => {
      if (!origin || !velocity) {
        sim.trajectoryMeshes.forEach((m) => {
          m.visible = false;
        });
        return;
      }
      sim.trajectoryMeshes.forEach((dot, idx) => {
        const t = (idx + 1) * 0.055;
        dot.position.set(
          origin.x + velocity.x * t,
          origin.y + velocity.y * t + 0.5 * GRAVITY * t * t,
          origin.z + velocity.z * t
        );
        dot.visible = true;
      });
    };
    sim.updateTrajectory = updateTrajectory;

    const resetBallToSpot = (useCenter = false) => {
      const spot = useCenter
        ? SHOOT_SPOTS[0]
        : SHOOT_SPOTS[Math.floor(Math.random() * SHOOT_SPOTS.length)];
      sim.spawnPos.copy(spot);
      sim.pos.copy(spot);
      sim.vel.set(0, 0, 0);
      sim.angVel.set(0, 0, 0);
      sim.inFlight = false;
      sim.scoredThisShot = false;
      sim.hitRimThisShot = false;
      sim.collectedStarThisShot = false;
      sim.poppedGiftThisShot = false;
      sim.flightTimer = 0;
      sim.prevY = spot.y;
      sim.drag.isDragging = false;
      updateTrajectory(null, null);

      if (ballMesh) {
        ballMesh.position.copy(spot);
        ballMesh.rotation.set(0, -Math.PI / 2, 0);
      }
    };
    sim.resetBallToSpot = resetBallToSpot;

    const launchBall = (velocity) => {
      if (sim.inFlight) return;
      sim.vel.copy(velocity);
      sim.angVel.set(-8.5, (Math.random() - 0.5) * 2.5, 0);
      sim.inFlight = true;
      sim.flightTimer = 0;
      sim.scoredThisShot = false;
      sim.hitRimThisShot = false;
      sim.collectedStarThisShot = false;
      sim.poppedGiftThisShot = false;
      sim.prevY = sim.pos.y;
      updateTrajectory(null, null);
      sfx.playThrow();
    };
    sim.launchBall = launchBall;

    // Pointer Controls (Slingshot / Flick Aim)
    const domElem = renderer.domElement;

    const onPointerDown = (e) => {
      const currentProps = propsRef.current;
      if (!currentProps.isPlaying || currentProps.controlMode !== 'drag' || sim.inFlight) return;

      sim.drag.isDragging = true;
      sim.drag.startX = e.clientX;
      sim.drag.startY = e.clientY;

      const defaultVel = getIdealVelocityToHoop(sim.spawnPos, 54, sim.hoopX, sim.hoopYOffset);
      sim.drag.launchVel.copy(defaultVel);
      updateTrajectory(sim.spawnPos, defaultVel);
    };

    const onPointerMove = (e) => {
      if (!sim.drag.isDragging || sim.inFlight) return;

      const dx = e.clientX - sim.drag.startX;
      const dy = e.clientY - sim.drag.startY;
      const pullDown = Math.abs(dy);

      const powerPct = THREE.MathUtils.clamp(28 + (pullDown / 170) * 68, 25, 98);
      const aimX = THREE.MathUtils.clamp((dx / 180) * 3.2, -3.2, 3.2);

      const baseVel = getIdealVelocityToHoop(sim.spawnPos, powerPct, sim.hoopX, sim.hoopYOffset);
      baseVel.x += aimX;

      sim.drag.launchVel.copy(baseVel);
      updateTrajectory(sim.spawnPos, baseVel);
    };

    const onPointerUp = () => {
      if (!sim.drag.isDragging) return;
      sim.drag.isDragging = false;
      launchBall(sim.drag.launchVel);
    };

    domElem.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation & Physics Loop
    let animFrameId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now) => {
      animFrameId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const currentProps = propsRef.current;

      // Party Escalation:
      // 15+ pts: Moving Hoop Side-to-Side ("Party Time!")
      // 30+ pts: ONE-DERFUL Fever Mode (2X Points + Faster Sway!)
      // 45+ pts: Grand 1st Birthday Finale (Figure-8 Floating Hoop!)
      const currentScore = currentProps.score || 0;
      const isPartyMoving = currentScore >= 15;
      const isFeverMode = currentScore >= 30;
      const isFinaleMode = currentScore >= 45;

      if (isPartyMoving && currentProps.isPlaying) {
        const speed = isFinaleMode ? 2.1 : isFeverMode ? 1.85 : 1.25;
        const amplitude = isFinaleMode ? 1.5 : isFeverMode ? 1.35 : 0.95;
        sim.hoopX = Math.sin(elapsed * speed) * amplitude;
        sim.hoopYOffset = isFinaleMode ? Math.sin(elapsed * 2.6) * 0.35 : 0;
      } else {
        sim.hoopX = THREE.MathUtils.lerp(sim.hoopX, 0, 0.08);
        sim.hoopYOffset = THREE.MathUtils.lerp(sim.hoopYOffset, 0, 0.08);
      }
      hoopGroup.position.x = sim.hoopX;
      hoopGroup.position.y = sim.hoopYOffset;

      if (isFeverMode) {
        feverHalo.material.opacity = 0.55 + Math.sin(elapsed * 10) * 0.35;
        feverHalo.scale.setScalar(1 + Math.sin(elapsed * 8) * 0.06);
      } else {
        feverHalo.material.opacity = 0;
      }

      // Chugging Toy Train Around Perimeter Track
      const trainAngle = elapsed * 0.42;
      trainCars.forEach((car, idx) => {
        const a = trainAngle - idx * 0.21;
        const rx = 4.45;
        const rz = 5.25;
        const tx = Math.sin(a) * rx;
        const tz = -0.5 + Math.cos(a) * rz;
        car.position.set(tx, 0, tz);

        const nextA = a + 0.05;
        const nx = Math.sin(nextA) * rx;
        const nz = -0.5 + Math.cos(nextA) * rz;
        car.lookAt(nx, 0, nz);
      });

      // Animate Clouds
      clouds.forEach((c, idx) => {
        c.group.position.x = c.baseX + Math.sin(elapsed * 0.35 + idx) * 0.45;
      });

      // Animate Floating Bonus Star
      if (currentProps.gameMode === 'arcade' && sim.bonusStarActive) {
        bonusStarMesh.visible = true;
        sim.bonusStarPos.x = Math.sin(elapsed * 1.6) * 1.45;
        sim.bonusStarPos.y = 3.85 + Math.cos(elapsed * 2.6) * 0.25;
        bonusStarMesh.position.copy(sim.bonusStarPos);
        bonusStarMesh.rotation.y += dt * 2.6;
      } else {
        bonusStarMesh.visible = false;
      }

      // Animate Floating Mystery Gift Box
      if (sim.giftActive && currentProps.isPlaying) {
        giftGroup.visible = true;
        sim.giftPos.x = Math.cos(elapsed * 1.35) * 1.75;
        sim.giftPos.y = 3.25 + Math.sin(elapsed * 2.4) * 0.32;
        giftGroup.position.copy(sim.giftPos);
        giftGroup.rotation.y += dt * 1.8;
        giftGroup.rotation.z = Math.sin(elapsed * 3) * 0.14;
      } else {
        giftGroup.visible = false;
      }

      // Update Sparkling Trail Particles
      sim.trailParticles.forEach((tp) => {
        if (tp.life > 0) {
          tp.life -= dt * 2.4;
          if (tp.life <= 0) {
            tp.mesh.visible = false;
          } else {
            tp.mesh.scale.setScalar(tp.life);
            tp.mesh.material.opacity = tp.life * 0.85;
          }
        }
      });

      // Animate Net Sway
      if (sim.netSway > 0.01) {
        sim.netSway = Math.max(0, sim.netSway - dt * 2.6);
        const pulse = Math.sin(sim.netSway * Math.PI * 4) * sim.netSway * 0.25;
        netGroup.scale.set(1 + pulse, 1 - pulse * 0.5, 1 + pulse);
      } else {
        netGroup.scale.set(1, 1, 1);
      }

      // Animate Cheering Mascots + Levi's Court-Side Standees
      const isCelebrating = currentProps.celebrateTrigger > 0;
      const bounceSpeed = isCelebrating ? 14 : 3.2;
      const bounceHeight = isCelebrating ? 0.32 : 0.05;
      const bunnyY = Math.abs(Math.sin(elapsed * bounceSpeed)) * bounceHeight;
      const bearY = Math.abs(Math.sin(elapsed * bounceSpeed + 1.1)) * bounceHeight;
      const lionY = Math.abs(Math.sin(elapsed * bounceSpeed + 2.2)) * bounceHeight;

      bunnyMascot.group.position.y = bunnyY;
      bearMascot.group.position.y = bearY;
      lionMascot.group.position.y = lionY;

      leviLeftStandee.position.y = bunnyY * 0.95;
      leviRightStandee.position.y = bearY * 0.95;
      leviLeftStandee.rotation.z = isCelebrating ? Math.sin(elapsed * 12) * 0.09 : 0;
      leviRightStandee.rotation.z = isCelebrating ? -Math.sin(elapsed * 12) * 0.09 : 0;

      const armWave = isCelebrating ? Math.sin(elapsed * 18) * 0.5 + 2.3 : 0.5;
      bunnyMascot.leftArm.rotation.z = armWave;
      bunnyMascot.rightArm.rotation.z = -armWave;
      bearMascot.leftArm.rotation.z = armWave;
      bearMascot.rightArm.rotation.z = -armWave;
      lionMascot.leftArm.rotation.z = armWave;
      lionMascot.rightArm.rotation.z = -armWave;

      // Animate Confetti Burst
      if (sim.confettiActive) {
        sim.confettiTimer += dt;
        sim.confettiParticles.forEach((p) => {
          if (!p.mesh.visible) return;
          p.vel.y -= 7.5 * dt;
          p.mesh.position.addScaledVector(p.vel, dt);
          p.mesh.rotation.x += p.rot.x * dt;
          p.mesh.rotation.y += p.rot.y * dt;
          p.mesh.rotation.z += p.rot.z * dt;
        });
        if (sim.confettiTimer > 1.8) {
          sim.confettiActive = false;
          sim.confettiParticles.forEach((p) => {
            p.mesh.visible = false;
          });
        }
      }

      // Ball Physics Simulation
      if (!sim.inFlight) {
        const hoverY = sim.spawnPos.y + Math.sin(elapsed * 4) * 0.05;
        sim.pos.set(sim.spawnPos.x, hoverY, sim.spawnPos.z);
        ballMesh.position.copy(sim.pos);
        ballMesh.rotation.y = -Math.PI / 2 + Math.sin(elapsed * 2) * 0.12;
      } else {
        sim.flightTimer += dt;
        sim.prevY = sim.pos.y;

        sim.vel.y += GRAVITY * dt;
        sim.pos.addScaledVector(sim.vel, dt);

        ballMesh.rotation.x += sim.angVel.x * dt;
        ballMesh.rotation.y += sim.angVel.y * dt;

        // Spawn rainbow/golden trail sparkles while flying!
        if (isFeverMode || currentProps.skinId !== 'levi-denim') {
          const tp = sim.trailParticles[trailSpawnIdx % sim.trailParticles.length];
          trailSpawnIdx++;
          tp.mesh.visible = true;
          tp.mesh.position.copy(sim.pos);
          tp.life = 1.0;
        }

        // Check Floating Bonus Star Collision
        if (currentProps.gameMode === 'arcade' && sim.bonusStarActive && !sim.collectedStarThisShot) {
          if (sim.pos.distanceTo(sim.bonusStarPos) < BALL_RADIUS + 0.42) {
            sim.collectedStarThisShot = true;
            sim.bonusStarActive = false;
            sfx.playStarCollect();
          }
        }

        // Check Mystery Gift Box Pop Collision!
        if (sim.giftActive && !sim.poppedGiftThisShot) {
          if (sim.pos.distanceTo(sim.giftPos) < BALL_RADIUS + 0.46) {
            sim.poppedGiftThisShot = true;
            sim.giftActive = false;
            sfx.playGiftPop();
            triggerConfetti(sim.giftPos);
            if (currentProps.onGiftPop) {
              currentProps.onGiftPop(sim.giftType);
            }
            sim.giftType = sim.giftType === 'time' ? 'points' : 'time';
          }
        }

        // Check Toy Train Whistle Easter Egg Collision!
        if (trainCars[0] && sim.pos.distanceTo(trainCars[0].position) < BALL_RADIUS + 0.65) {
          sfx.playTrainWhistle();
          if (currentProps.onTrainWhistle) {
            currentProps.onTrainWhistle();
          }
        }

        // Backboard Collision (accounting for moving hoopX and hoopYOffset!)
        const currentRimY = RIM_Y + sim.hoopYOffset;
        const currentBackboardY = BACKBOARD_Y + sim.hoopYOffset;
        const bbFrontZ = BACKBOARD_Z + 0.07;
        if (
          sim.pos.z - BALL_RADIUS < bbFrontZ &&
          sim.pos.z + BALL_RADIUS > BACKBOARD_Z - 0.1 &&
          Math.abs(sim.pos.x - sim.hoopX) < BACKBOARD_W * 0.5 + BALL_RADIUS * 0.5 &&
          Math.abs(sim.pos.y - currentBackboardY) < BACKBOARD_H * 0.5 + BALL_RADIUS * 0.5
        ) {
          if (sim.vel.z < 0) {
            sim.pos.z = bbFrontZ + BALL_RADIUS;
            sim.vel.z = -sim.vel.z * 0.62;
            sim.vel.x *= 0.85;
            sim.vel.y *= 0.88;
            sim.hitRimThisShot = true;
            sfx.playRim();
          }
        }

        // Torus Rim Collision (accounting for moving hoopX and hoopYOffset!)
        const dxRim = sim.pos.x - sim.hoopX;
        const dzRim = sim.pos.z - RIM_Z;
        const distXZ = Math.hypot(dxRim, dzRim);
        const closestX = sim.hoopX + (distXZ > 0.0001 ? (dxRim / distXZ) * RIM_RADIUS : RIM_RADIUS);
        const closestZ = RIM_Z + (distXZ > 0.0001 ? (dzRim / distXZ) * RIM_RADIUS : 0);
        const closestRimPt = new THREE.Vector3(closestX, currentRimY, closestZ);

        const toBall = new THREE.Vector3().subVectors(sim.pos, closestRimPt);
        const distToRimTube = toBall.length();
        const minRimDist = BALL_RADIUS + RIM_TUBE;

        if (distToRimTube < minRimDist && distToRimTube > 0.0001) {
          const normal = toBall.divideScalar(distToRimTube);
          sim.pos.copy(closestRimPt).addScaledVector(normal, minRimDist);
          const vn = sim.vel.dot(normal);
          if (vn < 0) {
            sim.vel.addScaledVector(normal, -1.65 * vn);
            sim.vel.multiplyScalar(0.82);
            sim.hitRimThisShot = true;
            sfx.playRim();
          }
        }

        // Score / Swish Detection
        const swishTolerance = currentProps.skinId === 'golden-crown' ? 0.08 : 0.25;
        if (
          !sim.scoredThisShot &&
          sim.prevY >= currentRimY &&
          sim.pos.y < currentRimY &&
          sim.vel.y < 0 &&
          distXZ < RIM_RADIUS - BALL_RADIUS * swishTolerance
        ) {
          sim.scoredThisShot = true;
          const isSwish = !sim.hitRimThisShot;
          const gotStar = sim.collectedStarThisShot;

          sim.netSway = 1.0;
          triggerConfetti();

          if (isSwish) sfx.playSwish();
          sfx.playScore(isSwish, gotStar);

          sim.vel.x *= 0.35;
          sim.vel.z *= 0.35;

          currentProps.onScoreEvent({ isSwish, gotStar });
        }

        // Floor Bounce
        if (sim.pos.y - BALL_RADIUS < 0.02) {
          sim.pos.y = 0.02 + BALL_RADIUS;
          if (Math.abs(sim.vel.y) > 1.2) {
            sfx.playBounce(Math.min(1, Math.abs(sim.vel.y) / 10));
          }
          sim.vel.y = -sim.vel.y * 0.66;
          sim.vel.x *= 0.86;
          sim.vel.z *= 0.86;
          sim.angVel.multiplyScalar(0.75);
        }

        ballMesh.position.copy(sim.pos);

        if (sim.flightTimer > 2.5 || Math.abs(sim.pos.x) > 8.5 || sim.pos.z < -9.5 || sim.pos.z > 8.5) {
          sim.bonusStarActive = true;
          if (!sim.giftActive && Math.random() < 0.55) {
            sim.giftActive = true;
          }
          resetBallToSpot(false);
        }
      }

      renderer.render(scene, camera);
    };

    animFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameId);
      domElem.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full touch-none cursor-grab active:cursor-grabbing" />;
}

// ==========================================
// 5. MAIN UI & GAME ORCHESTRATION COMPONENT
// ==========================================
export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestWish, setGuestWish] = useState('');
  const [wishError, setWishError] = useState('');

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameMode, setGameMode] = useState('arcade');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isGameOver, setIsGameOver] = useState(false);

  const [skinId, setSkinId] = useState('levi-denim');
  const [controlMode, setControlMode] = useState('drag');
  const [muted, setMuted] = useState(false);

  const [isCharging, setIsCharging] = useState(false);
  const [chargePower, setChargePower] = useState(20);
  const [shootReleaseObj, setShootReleaseObj] = useState(null);

  const [popupBanner, setPopupBanner] = useState(null);
  const [celebrateTrigger, setCelebrateTrigger] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [copiedWish, setCopiedWish] = useState(false);

  const chargeDirRef = useRef(1);

  useEffect(() => {
    if (!hasEntered || gameMode !== 'arcade' || isGameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsGameOver(true);
          sfx.playBirthdayJingle();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [hasEntered, gameMode, isGameOver]);

  useEffect(() => {
    if (!isCharging || controlMode !== 'one-button') return;
    const interval = setInterval(() => {
      setChargePower((prev) => {
        let next = prev + chargeDirRef.current * 2.5;
        if (next >= 100) {
          next = 100;
          chargeDirRef.current = -1;
        } else if (next <= 15) {
          next = 15;
          chargeDirRef.current = 1;
        }
        return next;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [isCharging, controlMode]);

  const handleScoreEvent = useCallback(({ isSwish, gotStar }) => {
    setStreak((prevStreak) => {
      const nextStreak = prevStreak + 1;
      const multiplier = nextStreak >= 3 ? 2 : 1;
      const basePts = isSwish ? 3 : 2;
      const starBonus = gotStar ? 3 : 0;
      const cupcakeBonus = skinId === 'cupcake-sprinkle' && isSwish ? 3 : 0;

      setScore((prevScore) => {
        const isFever = prevScore >= 30;
        const feverMult = isFever ? 2 : 1;
        const earned = (basePts + starBonus + cupcakeBonus) * multiplier * feverMult;
        const updated = prevScore + earned;

        if (prevScore < 15 && updated >= 15) {
          sfx.playFeverChime();
          setPopupBanner({
            title: 'PARTY TIME! MOVING HOOP! 🎪',
            points: `+${earned}`,
            sub: 'Hoop is gliding now!'
          });
        } else if (prevScore < 30 && updated >= 30) {
          sfx.playFeverChime();
          setPopupBanner({
            title: 'ONE-DERFUL FEVER MODE!! 🔥',
            points: `+${earned}`,
            sub: '2X DOUBLE POINTS UNLOCKED!'
          });
        } else if (prevScore < 45 && updated >= 45) {
          sfx.playFeverChime();
          setPopupBanner({
            title: 'GRAND 1ST BDAY FINALE!! 👑',
            points: `+${earned}`,
            sub: 'LEGENDARY FLOATING HOOP!'
          });
        } else {
          const praises = isSwish
            ? ['SWISH FOR LEVI!! ✨', 'SUPER 1ST SWISH! 🌟', 'ROOKIE ALL-STAR!! 🎉']
            : ['YAY LEVI!! 🏀', 'HAPPY 1ST BDAY! 🎂', 'GO BABY LEVI!! 🎈'];
          const title = praises[Math.floor(Math.random() * praises.length)];
          setPopupBanner({
            title,
            points: `+${earned}`,
            sub: isFever
              ? '2X Fever Points! 🔥'
              : cupcakeBonus > 0
              ? 'Cupcake Sprinkle +3! 🧁'
              : gotStar
              ? 'Birthday Star Bonus! ⭐'
              : multiplier > 1
              ? `${multiplier}x Streak!`
              : null
          });
        }

        setHighScore((hs) => Math.max(hs, updated));
        return updated;
      });

      setCelebrateTrigger((c) => c + 1);
      setTimeout(() => setCelebrateTrigger(0), 1600);
      setTimeout(() => setPopupBanner(null), 1650);

      return nextStreak;
    });
  }, [skinId]);

  const handleGiftPop = useCallback((giftType) => {
    if (giftType === 'time' && gameMode === 'arcade') {
      setTimeLeft((t) => t + 5);
      setPopupBanner({
        title: 'SURPRISE BDAY GIFT! 🎁',
        points: '+5s TIME',
        sub: 'Extra Party Seconds!'
      });
    } else {
      setScore((s) => {
        const updated = s + 5;
        setHighScore((hs) => Math.max(hs, updated));
        return updated;
      });
      setPopupBanner({
        title: 'SURPRISE BDAY GIFT! 🎁',
        points: '+5 PTS',
        sub: 'Bonus Gift Points!'
      });
    }
    setTimeout(() => setPopupBanner(null), 1500);
  }, [gameMode]);

  const handleTrainWhistle = useCallback(() => {
    setPopupBanner({
      title: 'CHOO-CHOO! TOY TRAIN! 🚂',
      points: '+2',
      sub: 'Birthday Train Bonus!'
    });
    setScore((s) => {
      const updated = s + 2;
      setHighScore((hs) => Math.max(hs, updated));
      return updated;
    });
    setTimeout(() => setPopupBanner(null), 1400);
  }, []);

  const handleUnlockAndStart = (e) => {
    if (e) e.preventDefault();
    const trimmedWish = guestWish.trim();
    if (trimmedWish.length < 3) {
      setWishError('Please write a short birthday wish for Baby Levi to unlock the court!');
      return;
    }
    setWishError('');
    setHasEntered(true);
    setScore(0);
    setStreak(0);
    setTimeLeft(60);
    setIsGameOver(false);
    setPopupBanner(null);
    setResetTrigger((r) => r + 1);
    sfx.playBirthdayJingle();
  };

  const handleRestart = () => {
    setScore(0);
    setStreak(0);
    setTimeLeft(60);
    setIsGameOver(false);
    setPopupBanner(null);
    setResetTrigger((r) => r + 1);
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    sfx.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleChargeStart = () => {
    if (!hasEntered || isGameOver) return;
    setIsCharging(true);
    chargeDirRef.current = 1;
    setChargePower(22);
  };

  const handleChargeEnd = () => {
    if (!isCharging) return;
    setIsCharging(false);
    setShootReleaseObj({ power: chargePower, id: Date.now() });
  };

  const handleShareScore = async () => {
    const sender = guestName.trim() ? `From ${guestName.trim()}: ` : '';
    const wishLine = guestWish.trim() ? `"${guestWish.trim()}" — ` : '';
    const shareText = `🏀🎂 ${sender}${wishLine}Scored ${score} pts in Levi's 1st Birthday Hoops! 🎉`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Levi's 1st Birthday Hoops",
          text: shareText
        });
        return;
      } catch (err) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareText);
        setCopiedWish(true);
        setTimeout(() => setCopiedWish(false), 2600);
      } catch (err) {}
    }
  };

  const isWishReady = guestWish.trim().length >= 3;

  return (
    <div className="relative w-full h-screen overflow-hidden select-none bg-sky-200 font-sans">
      {/* 3D Three.js Canvas Viewport */}
      <CuteHoopsThreeViewport
        skinId={skinId}
        controlMode={controlMode}
        isCharging={isCharging}
        chargePower={chargePower}
        shootReleaseObj={shootReleaseObj}
        gameMode={gameMode}
        score={score}
        isPlaying={hasEntered && !isGameOver}
        onScoreEvent={handleScoreEvent}
        onTrainWhistle={handleTrainWhistle}
        onGiftPop={handleGiftPop}
        resetTrigger={resetTrigger}
        celebrateTrigger={celebrateTrigger}
      />

      {/* TOP HUD */}
      <div className="absolute top-0 left-0 right-0 p-3 sm:p-5 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
        {/* Left: Score, Stage & Streak Badges */}
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-md border-4 border-sky-400 rounded-3xl px-3.5 py-2 shadow-lg flex items-center gap-2.5">
            <img
              src="envelope.png"
              alt="Baby Levi"
              className="w-11 h-11 rounded-2xl object-cover object-top bg-sky-100 border-2 border-sky-300"
            />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600">
                {score >= 45
                  ? '👑 1ST BDAY FINALE'
                  : score >= 30
                  ? '🔥 ONE-DERFUL 2X'
                  : score >= 15
                  ? '🎪 Party Time!'
                  : "Levi's 1st Bday"}
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-800 leading-none">
                {score} <span className="text-xs font-extrabold text-amber-500">PTS</span>
              </div>
            </div>
          </div>

          {streak > 1 && (
            <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white border-4 border-white rounded-3xl px-3.5 py-2 shadow-lg animate-bounce">
              <div className="text-[10px] font-black uppercase tracking-wider">Hot Streak!</div>
              <div className="text-lg sm:text-xl font-black leading-none flex items-center gap-1">
                <Zap className="w-4 h-4 fill-white" /> {streak}x
              </div>
            </div>
          )}
        </div>

        {/* Center: Timer & Mode Switcher */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-md border-4 border-sky-300 rounded-full p-1 shadow-lg flex items-center gap-1">
            <button
              onClick={() => {
                setGameMode('arcade');
                handleRestart();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                gameMode === 'arcade'
                  ? 'bg-sky-500 text-white shadow'
                  : 'text-slate-600 hover:bg-sky-50'
              }`}
            >
              ⏱️ 60s Party
            </button>
            <button
              onClick={() => {
                setGameMode('freeplay');
                setIsGameOver(false);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                gameMode === 'freeplay'
                  ? 'bg-emerald-400 text-white shadow'
                  : 'text-slate-600 hover:bg-emerald-50'
              }`}
            >
              🌈 Free Play
            </button>
          </div>

          {gameMode === 'arcade' && (
            <div
              className={`bg-white/95 border-4 rounded-3xl px-4 py-1.5 shadow-lg text-center ${
                timeLeft <= 10 ? 'border-rose-400 animate-pulse' : 'border-amber-300'
              }`}
            >
              <div className="text-[10px] font-extrabold uppercase text-slate-400">Time</div>
              <div
                className={`text-xl sm:text-2xl font-black leading-none ${
                  timeLeft <= 10 ? 'text-rose-500' : 'text-slate-800'
                }`}
              >
                {timeLeft}s
              </div>
            </div>
          )}
        </div>

        {/* Right: Sound & Reset Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={toggleMute}
            aria-label="Toggle Sound"
            className="w-11 h-11 rounded-2xl bg-white/95 border-4 border-sky-300 shadow-lg flex items-center justify-center text-sky-600 hover:scale-105 active:scale-95 transition"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button
            onClick={handleRestart}
            aria-label="Restart Round"
            className="w-11 h-11 rounded-2xl bg-white/95 border-4 border-amber-300 shadow-lg flex items-center justify-center text-amber-600 hover:scale-105 active:scale-95 transition"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* CELEBRATION SCORE POPUP BANNER */}
      {popupBanner && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 pointer-events-none z-20 text-center">
          <div className="bg-gradient-to-r from-sky-400 via-amber-300 to-pink-400 p-1 rounded-3xl shadow-2xl animate-bounce">
            <div className="bg-white rounded-[20px] px-6 py-2.5">
              <div className="text-xl sm:text-2xl font-black text-sky-600 tracking-wide">
                {popupBanner.title}
              </div>
              <div className="text-lg font-extrabold text-amber-500">
                {popupBanner.points} {popupBanner.sub && `• ${popupBanner.sub}`}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM CONTROLS BAR */}
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 flex flex-col items-center gap-3 pointer-events-none">
        {hasEntered && !isGameOver && (
          <div className="bg-white/90 backdrop-blur-md border-2 border-sky-300 rounded-full px-4 py-1 text-xs sm:text-sm font-bold text-slate-700 shadow">
            {controlMode === 'drag'
              ? '👆 Pull down & aim for Levi • Pop floating 🎁 gifts & hit the 🚂 train!'
              : '👇 Hold the big button & release in the green sweet spot!'}
          </div>
        )}

        {controlMode === 'one-button' && hasEntered && !isGameOver && (
          <div className="w-full max-w-xs flex flex-col items-center gap-2 pointer-events-auto">
            <div className="w-full h-6 bg-white/95 border-4 border-slate-700 rounded-full overflow-hidden p-0.5 shadow-lg relative">
              <div
                className="absolute top-0 bottom-0 bg-emerald-300/60"
                style={{ left: '46%', width: '16%' }}
              />
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-rose-400 transition-all duration-75"
                style={{ width: `${chargePower}%` }}
              />
            </div>

            <button
              onPointerDown={handleChargeStart}
              onPointerUp={handleChargeEnd}
              onPointerLeave={handleChargeEnd}
              className="w-full py-4 rounded-3xl bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 active:translate-y-1 text-white font-black text-xl tracking-wide border-4 border-white shadow-[0_6px_0_#0369a1] transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-6 h-6" />
              {isCharging ? 'RELEASE TO SHOOT!' : 'HOLD TO SHOOT!'}
            </button>
          </div>
        )}

        {/* Ball Skins & Control Style Dock */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-md border-4 border-sky-200 rounded-3xl p-1.5 shadow-lg flex items-center gap-1.5">
            {BALL_SKINS.map((skin) => (
              <button
                key={skin.id}
                onClick={() => setSkinId(skin.id)}
                title={`${skin.name} — ${skin.perk}`}
                className={`px-3 py-1.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                  skinId === skin.id
                    ? 'bg-sky-500 text-white shadow scale-105'
                    : 'text-slate-600 hover:bg-sky-50'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${skin.badgeColor} border border-white`} />
                <span className="hidden sm:inline">{skin.name}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setControlMode((m) => (m === 'drag' ? 'one-button' : 'drag'))}
            className="bg-white/95 backdrop-blur-md border-4 border-amber-300 rounded-3xl px-4 py-2 shadow-lg text-xs font-extrabold text-amber-700 hover:bg-amber-50 active:scale-95 transition flex items-center gap-1.5"
          >
            <Hand className="w-4 h-4" />
            {controlMode === 'drag' ? 'Mode: Drag Aim' : 'Mode: 1-Button'}
          </button>
        </div>
      </div>

      {/* BIRTHDAY WISH UNLOCK GATE MODAL */}
      {!hasEntered && (
        <div className="absolute inset-0 bg-sky-900/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 z-40 overflow-y-auto">
          <form
            onSubmit={handleUnlockAndStart}
            className="bg-white border-8 border-sky-400 rounded-[2.5rem] p-5 sm:p-7 max-w-md w-full text-center shadow-2xl relative my-auto"
          >
            <div className="inline-flex items-center gap-1.5 bg-amber-100 border-2 border-amber-400 text-amber-800 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2.5">
              <MessageSquare className="w-3.5 h-3.5 text-rose-500" />
              <span>Birthday Wish Unlock</span>
            </div>

            <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-2.5 rounded-full bg-gradient-to-b from-sky-100 to-amber-50 border-4 border-amber-400 shadow-lg flex items-center justify-center overflow-hidden p-1">
              <img
                src="hero.png"
                alt="Baby Levi First Birthday"
                className="w-full h-full object-contain"
              />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-0.5">
              Levi&apos;s <span className="text-sky-500">1st</span> Birthday Hoops!
            </h1>
            <p className="text-slate-600 font-bold text-xs sm:text-sm mb-3.5 leading-snug">
              Leave a sweet birthday message for <span className="text-sky-600 font-black">Baby Levi</span> to unlock the 3D basketball court! 🏀🎂
            </p>

            {/* Guest Name (Optional) */}
            <div className="text-left mb-2.5">
              <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1 ml-1">
                Your Name / Nickname (Optional)
              </label>
              <input
                type="text"
                maxLength={32}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Tita May, Ninong Carlo..."
                className="w-full px-3.5 py-2 rounded-2xl bg-sky-50/70 border-2 border-sky-200 focus:border-sky-400 focus:outline-none text-sm font-bold text-slate-800 placeholder:text-slate-400 select-text"
              />
            </div>

            {/* Required Birthday Message Input */}
            <div className="text-left mb-2">
              <label className="block text-[11px] font-black uppercase tracking-wider text-sky-600 mb-1 ml-1">
                Your Birthday Wish for Levi *
              </label>
              <textarea
                rows={2}
                maxLength={140}
                value={guestWish}
                onChange={(e) => {
                  setGuestWish(e.target.value);
                  if (wishError) setWishError('');
                }}
                placeholder="Write a cute 1st birthday wish for Levi..."
                className="w-full px-3.5 py-2 rounded-2xl bg-amber-50/60 border-2 border-amber-300 focus:border-amber-500 focus:outline-none text-sm font-bold text-slate-800 placeholder:text-slate-400 resize-none select-text"
              />
            </div>

            {/* Quick Tap Wish Chips for Easy Mobile Entry */}
            <div className="flex flex-wrap gap-1.5 justify-center mb-3">
              {QUICK_WISH_SUGGESTIONS.map((chip) => (
                <button
                  type="button"
                  key={chip}
                  onClick={() => {
                    setGuestWish(chip);
                    setWishError('');
                  }}
                  className="text-[11px] font-extrabold bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-full px-2.5 py-1 transition"
                >
                  {chip}
                </button>
              ))}
            </div>

            {wishError && (
              <div className="text-xs font-extrabold text-rose-500 mb-2.5 animate-pulse">
                {wishError}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3.5 px-6 rounded-3xl font-black text-lg sm:text-xl border-4 border-white transition flex items-center justify-center gap-2 ${
                isWishReady
                  ? 'bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 active:translate-y-1 text-white shadow-[0_6px_0_#0369a1]'
                  : 'bg-slate-300 text-slate-500 shadow-[0_4px_0_#94a3b8] cursor-pointer'
              }`}
            >
              {isWishReady ? (
                <>
                  <Unlock className="w-5 h-5" /> Unlock &amp; Play for Levi!
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" /> Write Wish to Unlock
                </>
              )}
            </button>
          </form>
        </div>
      )}

      {/* ARCADE GAME OVER MODAL (KEEPSAKE CARD WITH GUEST WISH + MOM & DAD) */}
      {hasEntered && isGameOver && (
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-30 overflow-y-auto">
          <div className="bg-white border-8 border-sky-400 rounded-[2.5rem] p-5 sm:p-7 max-w-md w-full text-center shadow-2xl my-auto">
            <div className="w-full h-36 sm:h-40 rounded-3xl bg-sky-100 border-4 border-amber-400 overflow-hidden mb-3 shadow-md relative">
              <img
                src="footer.jpg"
                alt="Levi with Mom and Dad"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Guest's Personalized Keepsake Birthday Wish Card */}
            <div className="bg-amber-50/90 border-2 border-amber-300 rounded-2xl px-3.5 py-2.5 mb-3 text-center">
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-0.5 flex items-center justify-center gap-1">
                <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                <span>{guestName.trim() ? `Birthday Wish from ${guestName.trim()}` : 'Your Birthday Wish for Levi'}</span>
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-700 italic">
                &ldquo;{guestWish.trim()}&rdquo;
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 mb-1">
              Happy 1st Bday, Levi!
            </h2>
            <p className="text-slate-500 font-bold text-xs sm:text-sm mb-3.5">
              {score >= 45
                ? '1ST BDAY LEGEND! You conquered the Finale Hoop! 👑'
                : score >= 30
                ? 'MVP All-Star! You reached ONE-DERFUL Fever Mode! 🏆'
                : "Thank you for celebrating Levi's 1st Birthday! 🎉"}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-sky-50 border-4 border-sky-200 rounded-3xl p-2.5">
                <div className="text-xs font-extrabold text-sky-600 uppercase">Your Score</div>
                <div className="text-3xl font-black text-slate-800">{score}</div>
              </div>
              <div className="bg-amber-50 border-4 border-amber-200 rounded-3xl p-2.5">
                <div className="text-xs font-extrabold text-amber-600 uppercase">Best Score</div>
                <div className="text-3xl font-black text-slate-800">{highScore}</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={handleShareScore}
                className="flex-1 py-3.5 px-4 rounded-3xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 active:translate-y-1 text-slate-900 font-black text-base border-4 border-white shadow-[0_5px_0_#d97706] transition flex items-center justify-center gap-2"
              >
                {copiedWish ? (
                  <>
                    <Check className="w-5 h-5" /> Wish &amp; Score Copied!
                  </>
                ) : (
                  <>
                    <Share2 className="w-5 h-5" /> Share Wish &amp; Score
                  </>
                )}
              </button>

              <button
                onClick={handleRestart}
                className="flex-1 py-3.5 px-4 rounded-3xl bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-300 hover:to-sky-500 active:translate-y-1 text-white font-black text-base border-4 border-white shadow-[0_5px_0_#0369a1] transition flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 fill-white" /> Play Again!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}