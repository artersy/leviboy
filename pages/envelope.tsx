import { useState, useEffect, useRef } from 'react';
import { Trophy, Users, Sparkles, Ticket } from 'lucide-react';

type InviteType = 'regular' | 'ninong' | 'ninang';

interface EnvelopePageProps {
  onComplete?: (nextUrl: string) => void;
}

function parseInviteSearch(search: string) {
  const raw = search.replace(/^\?/, '').trim();
  if (!raw) {
    return { guestName: 'Guest', inviteType: 'regular' as InviteType, seats: 1 };
  }

  const parts = raw.split('&');
  const middleRaw = decodeURIComponent(parts[1] || '');
  const withoutSeatsSuffix = middleRaw.replace(/-seats$/i, '');

  let inviteType: InviteType = 'regular';
  let extractedName = withoutSeatsSuffix;

  if (/^ninong/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninong';
    extractedName = withoutSeatsSuffix.replace(/^ninong/i, '');
  } else if (/^ninang/i.test(withoutSeatsSuffix)) {
    inviteType = 'ninang';
    extractedName = withoutSeatsSuffix.replace(/^ninang/i, '');
  }

  const guestName = extractedName.replace(/-/g, ' ').trim() || 'Guest';
  const parsedSeats = parseInt(parts[2] || '1', 10);
  const seats = !isNaN(parsedSeats) && parsedSeats > 0 ? parsedSeats : 1;

  return { guestName, inviteType, seats };
}

function buildInviteUrl(
  stage: 'envelope' | 'invitation',
  guestName: string,
  inviteType: InviteType,
  seats: number
): string {
  let cleanName = guestName.trim();
  if (inviteType === 'ninong') {
    cleanName = cleanName.replace(/^ninong\s+/i, '');
  } else if (inviteType === 'ninang') {
    cleanName = cleanName.replace(/^ninang\s+/i, '');
  }

  const slugName = cleanName.replace(/\s+/g, '-');
  const rolePrefix = inviteType !== 'regular' ? inviteType : '';
  const middleSegment = `${encodeURIComponent(`${rolePrefix}${slugName}`)}-seats`;

  return `${window.location.origin}/?${stage}&${middleSegment}&${seats}`;
}

function PastelSportsPattern({ opacity = 0.16 }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="pastelSportsTile" width="180" height="180" patternUnits="userSpaceOnUse">
          {/* Pastel Soccer Ball */}
          <g transform="translate(32, 32)" stroke="#5B9BD5" strokeWidth="1.7" fill="none">
            <circle cx="0" cy="0" r="14" />
            <polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" />
            <line x1="0" y1="-6" x2="0" y2="-14" />
            <line x1="6" y1="-2" x2="13" y2="-4" />
            <line x1="4" y1="5" x2="9" y2="11" />
            <line x1="-4" y1="5" x2="-9" y2="11" />
            <line x1="-6" y1="-2" x2="-13" y2="-4" />
          </g>
          {/* Pastel Basketball */}
          <g transform="translate(128, 38)" stroke="#E69A73" strokeWidth="1.7" fill="none">
            <circle cx="0" cy="0" r="13" />
            <line x1="-13" y1="0" x2="13" y2="0" />
            <line x1="0" y1="-13" x2="0" y2="13" />
            <path d="M-9,-9 Q0,0 -9,9" />
            <path d="M9,-9 Q0,0 9,9" />
          </g>
          {/* Playful Pennant Flag */}
          <g transform="translate(42, 125)" stroke="#62B58F" strokeWidth="1.7" fill="none">
            <line x1="-8" y1="-12" x2="-8" y2="14" strokeLinecap="round" />
            <polygon points="-8,-11 14,-4 -8,3" strokeLinejoin="round" />
          </g>
          {/* Baby Star */}
          <g transform="translate(132, 128)" stroke="#D9A026" strokeWidth="1.6" fill="none">
            <polygon
              points="0,-10 3,-3 10,-3 4,2 6,9 0,5 -6,9 -4,2 -10,-3 -3,-3"
              strokeLinejoin="round"
            />
          </g>
          <circle cx="84" cy="84" r="2.5" fill="#9AC5F4" />
          <circle cx="165" cy="92" r="2" fill="#F4B6A6" />
          <circle cx="18" cy="88" r="2" fill="#F2D16B" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pastelSportsTile)" />
    </svg>
  );
}

function SoccerSeal() {
  return (
    <svg viewBox="0 0 84 84" className="h-full w-full drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sealGloss" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F4EDE0" />
        </radialGradient>
      </defs>
      <circle cx="42" cy="42" r="39" fill="url(#sealGloss)" stroke="#FCF0C4" strokeWidth="3.5" />
      <circle cx="42" cy="42" r="34" fill="none" stroke="#CBE4F9" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <polygon points="42,27 55,37 50,52 34,52 29,37" fill="#9AD9C2" />
      <polygon points="42,10 53,17 42,27 31,17" fill="#FADAD1" />
      <polygon points="71,31 67,47 55,37 60,23" fill="#CBE4F9" />
      <polygon points="62,64 47,70 50,52 65,50" fill="#FCF0C4" />
      <polygon points="22,64 37,70 34,52 19,50" fill="#B8E3EA" />
      <polygon points="13,31 17,47 29,37 24,23" fill="#F8C8B8" />
      <g stroke="#5A7694" strokeWidth="1.3" opacity="0.45" fill="none">
        <polygon points="42,27 55,37 50,52 34,52 29,37" />
        <line x1="42" y1="27" x2="42" y2="10" />
        <line x1="55" y1="37" x2="71" y2="31" />
        <line x1="50" y1="52" x2="62" y2="64" />
        <line x1="34" y1="52" x2="22" y2="64" />
        <line x1="29" y1="37" x2="13" y2="31" />
      </g>
    </svg>
  );
}

const CONFETTI_PIECES = [
  { color: '#CBE4F9', tx: '-135px', ty: '-115px', rot: '-25deg', delay: '0s' },
  { color: '#FADAD1', tx: '140px', ty: '-110px', rot: '30deg', delay: '0.05s' },
  { color: '#FCF0C4', tx: '-160px', ty: '-40px', rot: '45deg', delay: '0.08s' },
  { color: '#D3EED8', tx: '165px', ty: '-35px', rot: '-40deg', delay: '0.04s' },
  { color: '#9AC8F5', tx: '-95px', ty: '-145px', rot: '18deg', delay: '0.06s' },
  { color: '#F4A582', tx: '100px', ty: '-140px', rot: '-22deg', delay: '0.03s' }
];

export default function EnvelopePage({ onComplete }: EnvelopePageProps) {
  const initialParsed = parseInviteSearch(window.location.search);

  const [visitorName] = useState(initialParsed.guestName);
  const [inviteType] = useState<InviteType>(initialParsed.inviteType);
  const [reservedSeats] = useState<number>(initialParsed.seats);

  const [flapOpen, setFlapOpen] = useState(false);
  const [cardRisen, setCardRisen] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Single unified animation timeline (safe under React 18 StrictMode)
  useEffect(() => {
    const t1 = setTimeout(() => setFlapOpen(true), 800);
    const t2 = setTimeout(() => setCardRisen(true), 1150);
    const t3 = setTimeout(() => setIsRevealing(true), 2900);
    const t4 = setTimeout(() => {
      const nextUrl = buildInviteUrl(
        'invitation',
        visitorName,
        inviteType,
        reservedSeats
      );

      if (onCompleteRef.current) {
        onCompleteRef.current(nextUrl);
      } else {
        window.history.replaceState({}, '', nextUrl);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [visitorName, inviteType, reservedSeats]);

  const handleManualOpen = () => {
    if (flapOpen) return;
    setFlapOpen(true);
    setTimeout(() => setCardRisen(true), 350);
  };

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#EAF7EC] via-[#F4FBF5] to-[#E5F3FC] text-[#0D266B] transition-all duration-700 ease-in-out ${
        isRevealing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

        .font-fraunces { font-family: 'Fraunces', Georgia, serif; }
        .font-fredoka { font-family: 'Fredoka', sans-serif; }

        .cream-card {
          background-color: #FFFDF8;
          background-image: radial-gradient(#E6DEC8 0.9px, transparent 0.9px);
          background-size: 16px 16px;
        }
        
        @keyframes sealFloat {
          0%, 100% { transform: scale(1) rotate(-3deg); }
          50% { transform: scale(1.07) rotate(4deg); }
        }
        .seal-animate {
          animation: sealFloat 2.4s ease-in-out infinite;
        }

        @keyframes pulseHalo {
          0% { transform: scale(0.92); opacity: 0.75; }
          70% { transform: scale(1.38); opacity: 0; }
          100% { transform: scale(1.38); opacity: 0; }
        }
        .seal-halo {
          animation: pulseHalo 2.2s ease-out infinite;
        }

        @keyframes confettiPop {
          0% { transform: translate(0, 0) scale(0.4) rotate(0deg); opacity: 0; }
          35% { opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(1) rotate(var(--rot)); opacity: 0; }
        }
        .confetti-piece {
          animation: confettiPop 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <PastelSportsPattern opacity={0.16} />

      {/* Soft Pastel Ambient Glows */}
      <div className="pointer-events-none absolute top-12 -left-12 h-72 w-72 rounded-full bg-[#CBE4F9]/45 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-16 h-80 w-80 rounded-full bg-[#FADAD1]/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        {/* Top Event Header Pill — enough bottom margin so the rising card never overlaps */}
        <div
          className={`mb-40 text-center transition-transform duration-700 sm:mb-44 ${
            flapOpen ? '-translate-y-4' : 'translate-y-0'
          }`}
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#FCF0C4] bg-white/95 px-5 py-2 text-xs font-extrabold tracking-wide text-[#0D266B] shadow-[0_6px_0_#CBE4F9] backdrop-blur-sm">
            <Trophy className="h-4 w-4 text-[#E89B4C]" />
            <span>Dec. 12, 2026 • Levi’s 1st Birthday & Christening</span>
          </div>
          <p className="text-[11px] font-extrabold tracking-widest text-[#3888E8] uppercase">
            Special Delivery for Team Levi
          </p>
        </div>

        {/* PLAYFUL PASTEL ENVELOPE (valid Tailwind h-80 height) */}
        <div
          className="relative h-80 w-full max-w-lg cursor-pointer select-none"
          onClick={handleManualOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleManualOpen();
            }
          }}
          aria-label="Click to open envelope"
        >
          {/* Confetti Burst on Flap Open */}
          {flapOpen && (
            <div className="pointer-events-none absolute left-1/2 top-1/3 z-40">
              {CONFETTI_PIECES.map((piece, idx) => (
                <span
                  key={idx}
                  className="confetti-piece absolute h-3.5 w-3.5 rounded-full shadow-sm"
                  style={
                    {
                      backgroundColor: piece.color,
                      '--tx': piece.tx,
                      '--ty': piece.ty,
                      '--rot': piece.rot,
                      animationDelay: piece.delay
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {/* 1. ENVELOPE BACK INTERIOR (z-0) */}
          <div
            className="absolute inset-0 z-0 rounded-2xl border-2 border-white bg-gradient-to-b from-[#6FAEE3] to-[#87C1F0]"
            style={{
              boxShadow: '0 22px 50px -12px rgba(56, 136, 232, 0.35)'
            }}
          />

          {/* 2. RISING INVITATION CARD INSIDE (z-20) */}
          <div
            className={`cream-card absolute left-1/2 top-4 z-20 flex h-[92%] w-[86%] -translate-x-1/2 flex-col items-center justify-start rounded-xl border-2 border-[#FCF0C4] px-6 pt-5 pb-8 text-center transition-all duration-1000 ease-out ${
              cardRisen
                ? '-translate-y-28 scale-100 opacity-100 shadow-2xl'
                : 'translate-y-2 scale-95 opacity-95 shadow-md'
            }`}
          >
            {/* Top Rookie Jersey Pill */}
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FCF0C4] px-3.5 py-1 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D98218]" />
              <span className="text-[10px] font-black tracking-widest text-[#8A5A00] uppercase">
                Rookie Pass • #01
              </span>
            </div>

            <h2 className="font-fredoka mb-2 text-2xl font-bold leading-tight text-[#0D266B] sm:text-3xl">
              You Are Invited!
            </h2>

            <div className="w-full rounded-xl bg-white/85 px-4 py-2.5 shadow-inner">
              <p className="mb-0.5 text-[11px] font-extrabold tracking-widest text-[#3888E8] uppercase">
                {inviteType === 'ninong' && 'For Ninong'}
                {inviteType === 'ninang' && 'For Ninang'}
                {inviteType === 'regular' && 'Dear'}
              </p>
              <p className="font-fraunces truncate text-2xl font-black tracking-tight text-[#8E3524] sm:text-3xl">
                {visitorName}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#D3EED8] px-3 py-0.5 text-xs font-extrabold text-[#1E6332]">
                <Users className="h-3 w-3" />
                <span>
                  {reservedSeats === 1
                    ? '1 VIP Seat Reserved'
                    : `${reservedSeats} VIP Seats Reserved`}
                </span>
              </div>
            </div>
          </div>

          {/* 3. ENVELOPE FRONT POCKET (z-30) */}
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl">
            <svg viewBox="0 0 400 320" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#A6D3FA" />
                  <stop offset="100%" stopColor="#89C0F2" />
                </linearGradient>
                <linearGradient id="pocketRight" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#9ECEF8" />
                  <stop offset="100%" stopColor="#82BBE8" />
                </linearGradient>
                <linearGradient id="pocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#B8DDFC" />
                  <stop offset="100%" stopColor="#92C6F5" />
                </linearGradient>
              </defs>

              <polygon points="0,0 205,165 0,320" fill="url(#pocketLeft)" />
              <polygon points="400,0 195,165 400,320" fill="url(#pocketRight)" />
              <polygon points="0,320 200,150 400,320" fill="url(#pocketBottom)" />

              {/* Playful White Baseball/Jersey Stitching on Pocket Fold */}
              <polyline
                points="6,314 200,154 394,314"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="6 5"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>
          </div>

          {/* 4. TOP TRIANGULAR FLAP */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-0 h-[55%] transition-transform duration-700 ease-in-out"
            style={{
              transformOrigin: '50% 0%',
              transform: flapOpen ? 'scaleY(-1)' : 'scaleY(1)',
              zIndex: cardRisen ? 10 : 40
            }}
          >
            <svg viewBox="0 0 400 176" className="h-full w-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapOuter" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#C4E3FD" />
                  <stop offset="65%" stopColor="#A6D3FA" />
                  <stop offset="100%" stopColor="#8CC2F2" />
                </linearGradient>
                <linearGradient id="flapInner" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#7AB3E6" />
                  <stop offset="100%" stopColor="#99CAF5" />
                </linearGradient>
              </defs>

              <path
                d="M 0,14 Q 0,0 14,0 L 386,0 Q 400,0 400,14 L 208,166 Q 200,173 192,166 Z"
                fill={flapOpen ? 'url(#flapInner)' : 'url(#flapOuter)'}
              />

              {!flapOpen && (
                <path
                  d="M 12,8 L 388,8 L 200,160 Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                  opacity="0.75"
                />
              )}
            </svg>
          </div>

          {/* 5. PASTEL SOCCER STICKER SEAL (valid Tailwind h-20 w-20) */}
          <div
            className={`pointer-events-none absolute left-1/2 top-[54%] z-50 h-20 w-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              flapOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <div className="seal-halo absolute inset-0 rounded-full border-2 border-white" />
            <div className="seal-animate relative h-full w-full">
              <SoccerSeal />
            </div>
          </div>
        </div>

        {/* Interactive Prompt Pill */}
        <div className="mt-8 flex min-h-[56px] flex-col items-center justify-center">
          {!flapOpen ? (
            <button
              type="button"
              onClick={handleManualOpen}
              className="inline-flex animate-bounce items-center gap-2 rounded-full border-2 border-white bg-white/90 px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#0D266B] shadow-md backdrop-blur-sm transition hover:bg-[#FCF0C4]"
            >
              <Ticket className="h-3.5 w-3.5 text-[#3888E8]" />
              <span>Tap envelope to unbox your pass</span>
            </button>
          ) : (
            <div
              className={`flex flex-col items-center gap-2.5 transition-opacity duration-500 ${
                isRevealing ? 'opacity-100' : 'opacity-90'
              }`}
            >
              <div className="h-2.5 w-48 overflow-hidden rounded-full border border-white bg-white/80 p-0.5 shadow-inner">
                <div className="h-full w-full animate-pulse rounded-full bg-gradient-to-r from-[#8CC2F2] via-[#9AD9C2] to-[#F4A582]" />
              </div>
              <p className="font-fredoka text-sm font-semibold text-[#0D266B]/80">
                Entering Levi’s Pastel Paradise...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}