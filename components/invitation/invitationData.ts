import * as THREE from 'three';

export type InviteType = 'regular' | 'ninong' | 'ninang';
export type CameraMode = 'chase' | 'arena' | 'hood';

export interface MilestoneItem {
  monthNumber: number;
  monthLabel: string;
  dateLabel: string;
  title: string;
  caption: string;
  image: string;
  accentBg: string;
  badgeColor: string;
}

export interface GuestWish {
  id: string;
  senderName: string;
  roleLabel: string;
  message: string;
  createdAt: string;
  accentBg: string;
}

export interface ItemBoxData {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  badgeBg: string;
  badgeColor: string;
  /** Progress along the closed track spline (0..1) */
  trackT: number;
}

// Initial loop waypoints around the centered Baby Park arena;
// use "Edit Path" in Arena view to click points directly onto your GLB road.
export const DEFAULT_TRACK_WAYPOINTS: [number, number, number][] = [
  [0, 1, 8],
  [9, 1, 5],
  [12, 1, 0],
  [9, 1, -6],
  [0, 1, -8],
  [-9, 1, -6],
  [-12, 1, 0],
  [-9, 1, 5]
];

export function snapPointToGround(
  raycaster: THREE.Raycaster,
  target: THREE.Object3D | null,
  x: number,
  currentY: number,
  z: number,
  yOffset = 0.08
): number {
  if (!target) return currentY + yOffset;

  raycaster.set(new THREE.Vector3(x, currentY + 4, z), new THREE.Vector3(0, -1, 0));
  raycaster.near = 0;
  raycaster.far = 12;

  const hits = raycaster.intersectObject(target, true);
  if (!hits.length) return currentY + yOffset;

  const normalMatrix = new THREE.Matrix3();
  const worldNormal = new THREE.Vector3();

  for (const hit of hits) {
    if (!hit.face) continue;
    normalMatrix.getNormalMatrix(hit.object.matrixWorld);
    worldNormal.copy(hit.face.normal).applyMatrix3(normalMatrix).normalize();
    if (worldNormal.y > 0.5) {
      return hit.point.y + yOffset;
    }
  }

  return currentY + yOffset;
}

export const ITEM_BOXES: ItemBoxData[] = [
  {
    id: 'start',
    code: 'GRID',
    title: 'Starting Line & Pass',
    subtitle: 'Dec 12, 2026 • 1:00 PM • Countdown',
    badgeBg: '#FCF0C4',
    badgeColor: '#8A5A00',
    trackT: 0.02
  },
  {
    id: 'gameplan',
    code: 'ITEM 1',
    title: 'Game Plan',
    subtitle: 'Dedication • All-Star Play • Victory Treats',
    badgeBg: '#CBE4F9',
    badgeColor: '#2563EB',
    trackT: 0.2
  },
  {
    id: 'milestones',
    code: 'ITEM 2',
    title: '12 Months of Levi',
    subtitle: 'Month 0 to Month 12 Scrapbook',
    badgeBg: '#FADAD1',
    badgeColor: '#C7654C',
    trackT: 0.38
  },
  {
    id: 'dresscode',
    code: 'ITEM 3',
    title: 'Pastel Paradise',
    subtitle: 'Team Colors & Swatch Codes',
    badgeBg: '#D3EED8',
    badgeColor: '#2E8540',
    trackT: 0.56
  },
  {
    id: 'venue',
    code: 'ITEM 4',
    title: 'Kenny Rogers • Pasig Shaw',
    subtitle: 'Map, Directions & Venue Photo',
    badgeBg: '#CBE4F9',
    badgeColor: '#2563EB',
    trackT: 0.74
  },
  {
    id: 'finish',
    code: 'FINISH',
    title: 'Wishes, Note & Wall',
    subtitle: 'Godparent Note, Amos 3:7 & Send a Wish',
    badgeBg: '#FADAD1',
    badgeColor: '#8E3524',
    trackT: 0.92
  }
];

export const LEVI_MILESTONES: MilestoneItem[] = [
  {
    monthNumber: 12,
    monthLabel: 'Month 12',
    dateLabel: 'December 2026',
    title: 'Level One Unlocked!',
    caption: '365 days of pure magic, big milestones, and endless smiles. Levi is officially one and ready to take on the world!',
    image: '/assets/months/twelve.JPG',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  },
  {
    monthNumber: 11,
    monthLabel: 'Month 11',
    dateLabel: 'November 2026',
    title: 'DJ Levi in the Mix',
    caption: 'Dropping imaginary beats with giant headphones and his most serious studio-producer stare at eleven months old.',
    image: '/assets/months/eleven.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 10,
    monthLabel: 'Month 10',
    dateLabel: 'October 2026',
    title: 'Captain Levi, Cleared for Takeoff',
    caption: "Trading his stroller for first-class seating on Mom's shoulders! Ten months old and cruising into the sunset.",
    image: '/assets/months/ten.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 9,
    monthLabel: 'Month 9',
    dateLabel: 'September 2026',
    title: 'Hype Man in Training',
    caption: 'Nine months of cheeky grins, enthusiastic applause, and cheering on every single adventure with Dad.',
    image: '/assets/months/nine.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 8,
    monthLabel: 'Month 8',
    dateLabel: 'August 2026',
    title: 'VIP Brand Ambassador',
    caption: 'Sorry, no discounts! Eight months old, sitting right by the register, and collecting royalties for his name.',
    image: '/assets/months/eigth.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  },
  {
    monthNumber: 7,
    monthLabel: 'Month 7',
    dateLabel: 'July 2026',
    title: 'Chief Attitude Officer',
    caption: 'Serving his best backwards-cap pout. Seven months old and already mastering the ultimate cool-guy face!',
    image: '/assets/months/seven.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 6,
    monthLabel: 'Month 6',
    dateLabel: 'June 2026',
    title: 'Leg Day Champion',
    caption: 'Halfway to one and testing out his brand-new standing superpower! Watch out floor, Levi is on the move.',
    image: '/assets/months/six.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 5,
    monthLabel: 'Month 5',
    dateLabel: 'May 2026',
    title: 'Seeing Everything in 4K',
    caption: 'Five months old and discovering that the whole wide world is the coolest place he has ever seen!',
    image: '/assets/months/five.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 4,
    monthLabel: 'Month 4',
    dateLabel: 'April 2026',
    title: 'Cheeky Wink & Big Cheers',
    caption: 'Four months old and tossing out his best playful wink! Even his twin teddy bear bib is cheering him on.',
    image: '/assets/months/four.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  },
  {
    monthNumber: 3,
    monthLabel: 'Month 3',
    dateLabel: 'March 2026',
    title: 'Mini CEO on Duty',
    caption: 'Looking sharp and ready to steal the spotlight! Three months old and already the boss of the house.',
    image: '/assets/months/three.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 2,
    monthLabel: 'Month 2',
    dateLabel: 'February 2026',
    title: 'Professional Cheek Model',
    caption: 'Two months of non-stop cuddles and working the camera with cheeks scientifically proven to be irresistible.',
    image: '/assets/months/two.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 1,
    monthLabel: 'Month 1',
    dateLabel: 'January 2026',
    title: 'Sweet Dreams, Big Smiles',
    caption: 'One month old and already flashing a million-dollar toothless grin that brightens the whole room.',
    image: '/assets/months/one.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 0,
    monthLabel: 'Month 0',
    dateLabel: 'December 2025',
    title: 'Tiny Bundle of Magic',
    caption: "Our sweetest little adventure just began! Wrapped up cozy and already melting everyone's hearts from day one.",
    image: '/assets/months/zero.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  }
];

export const CARD_PASTELS = ['#CBE4F9', '#D3EED8', '#FADAD1', '#FCF0C4'];

export function parseInviteSearch(search: string) {
  const raw = search.replace(/^\?/, '').trim();
  if (!raw) {
    return { guestName: 'Guest', inviteType: 'regular' as InviteType, seats: 1 };
  }

  const parts = raw.split('&');
  const middleRaw = decodeURIComponent(parts[1] || '');
  const withoutSeatsSuffix = middleRaw.replace(/-seats$/i, '');

  let inviteType: InviteType = 'regular';
  let extractedName = withoutSeatsSuffix;

  if (/^ninong[-_\s]*/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninong';
    extractedName = withoutSeatsSuffix.replace(/^ninong[-_\s]*/i, '');
  } else if (/^ninang[-_\s]*/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninang';
    extractedName = withoutSeatsSuffix.replace(/^ninang[-_\s]*/i, '');
  }

  const guestName = extractedName.replace(/-/g, ' ').trim() || 'Guest';
  const parsedSeats = parseInt(parts[2] || '1', 10);
  const seats = !isNaN(parsedSeats) && parsedSeats > 0 ? parsedSeats : 1;

  return { guestName, inviteType, seats };
}

export function formatNameWithTitle(name: string, type: InviteType): string {
  const cleanName = name.trim();
  if (!cleanName || cleanName === 'Guest') return '';
  if (type === 'ninong') {
    return /^ninong\b/i.test(cleanName) ? cleanName : `Ninong ${cleanName}`;
  }
  if (type === 'ninang') {
    return /^ninang\b/i.test(cleanName) ? cleanName : `Ninang ${cleanName}`;
  }
  return cleanName;
}

export function playKartSound(type: 'boost' | 'item', muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'item') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        gain.gain.setValueAtTime(0.08, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.15);
      });
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.22);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      gain.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch {
    // Ignore autoplay restrictions
  }
}