import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Users } from 'lucide-react';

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

function PastelSportsPattern({ opacity = 0.15 }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="pastelSportsTile" width="140" height="140" patternUnits="userSpaceOnUse">
          <g transform="translate(26, 26)" stroke="#5B9BD5" strokeWidth="1.6" fill="none">
            <circle cx="0" cy="0" r="14" />
            <polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" />
            <line x1="0" y1="-6" x2="0" y2="-14" />
            <line x1="6" y1="-2" x2="13" y2="-4" />
            <line x1="4" y1="5" x2="9" y2="11" />
            <line x1="-4" y1="5" x2="-9" y2="11" />
            <line x1="-6" y1="-2" x2="-13" y2="-4" />
          </g>
          <g transform="translate(98, 32)" stroke="#E69A73" strokeWidth="1.6" fill="none">
            <circle cx="0" cy="0" r="13" />
            <line x1="-13" y1="0" x2="13" y2="0" />
            <line x1="0" y1="-13" x2="0" y2="13" />
            <path d="M-9,-9 Q0,0 -9,9" />
            <path d="M9,-9 Q0,0 9,9" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pastelSportsTile)" />
    </svg>
  );
}

function SoccerSeal() {
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-md" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sealGloss" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#F1F6FA" />
          <stop offset="100%" stopColor="#DCE7F2" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="37" fill="url(#sealGloss)" stroke="#B8CCE0" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="32" fill="none" stroke="#E2ECF5" strokeWidth="1.5" strokeDasharray="3 2" />
      <polygon points="40,25 53,35 48,50 32,50 27,35" fill="#7EC4B6" />
      <polygon points="40,8 51,15 40,25 29,15" fill="#F4A582" />
      <polygon points="69,29 65,45 53,35 58,21" fill="#76A9DF" />
      <polygon points="60,62 45,68 48,50 63,48" fill="#F6CD78" />
      <polygon points="20,62 35,68 32,50 17,48" fill="#82CCDD" />
      <polygon points="11,29 15,45 27,35 22,21" fill="#F7B797" />
      <g stroke="#5A7694" strokeWidth="1.2" opacity="0.45" fill="none">
        <polygon points="40,25 53,35 48,50 32,50 27,35" />
        <line x1="40" y1="25" x2="40" y2="8" />
        <line x1="53" y1="35" x2="69" y2="29" />
        <line x1="48" y1="50" x2="60" y2="62" />
        <line x1="32" y1="50" x2="20" y2="62" />
        <line x1="27" y1="35" x2="11" y2="29" />
      </g>
    </svg>
  );
}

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
      className={`min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#E6F6E2] via-[#EAF7E6] to-[#DCF0E8] text-[#0D266B] transition-all duration-700 ease-in-out ${
        isRevealing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

        .font-fraunces { font-family: 'Fraunces', Georgia, serif; }
        .font-fredoka { font-family: 'Fredoka', sans-serif; }
        .cream-card {
          background-color: #FAF6EE;
          background-image: radial-gradient(#E3DAC6 0.8px, transparent 0.8px), radial-gradient(#EAE2D0 0.8px, #FAF6EE 0.8px);
        }
        
        @keyframes sealFloat {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.06) rotate(3deg); }
        }
        .seal-animate {
          animation: sealFloat 2.4s ease-in-out infinite;
        }

        @keyframes pulseHalo {
          0% { transform: scale(0.9); opacity: 0.65; }
          70% { transform: scale(1.35); opacity: 0; }
          100% { transform: scale(1.35); opacity: 0; }
        }
        .seal-halo {
          animation: pulseHalo 2.2s ease-out infinite;
        }
      `}</style>

      <PastelSportsPattern opacity={0.15} />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        {/* Event Badge */}
        <div
          className={`mb-44 text-center transition-transform duration-700 ${
            flapOpen ? '-translate-y-6' : 'translate-y-0'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#3888E8]/30 bg-white/90 px-5 py-2 text-xs font-bold tracking-wide text-[#3888E8] shadow-lg backdrop-blur-sm">
            <Trophy className="h-4 w-4 text-[#E89B4C]" />
            Dec. 12, 2026 • 1st Birthday & Christening
          </span>
        </div>

        {/* REALISTIC ENVELOPE */}
        <div
          className="relative mt-6 h-80 w-full max-w-lg cursor-pointer select-none"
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
          {/* 1. ENVELOPE BACK INTERIOR (z-0) */}
          <div
            className="absolute inset-0 z-0 rounded-2xl bg-gradient-to-b from-[#054A78] to-[#0764A3]"
            style={{
              boxShadow: '0 25px 60px -12px rgba(13, 38, 107, 0.45)'
            }}
          />

          {/* 2. INVITATION CARD INSIDE (z-20) */}
          <div
            className={`cream-card absolute left-1/2 top-4 z-20 flex h-[92%] w-[86%] -translate-x-1/2 flex-col items-center justify-start rounded-xl border-2 border-[#E8D7C3] px-6 pt-6 pb-8 text-center shadow-xl transition-all duration-1000 ease-out ${
              cardRisen
                ? '-translate-y-28 scale-100 opacity-100 shadow-2xl'
                : 'translate-y-2 scale-95 opacity-95'
            }`}
          >
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#CBE4F9] to-[#D6EEFC] px-4 py-1 shadow-sm">
              <Trophy className="h-3.5 w-3.5 text-[#3888E8]" />
              <span className="text-[11px] font-black tracking-widest text-[#3888E8] uppercase">
                Special Invitation
              </span>
            </div>

            <h2 className="font-fraunces mb-2 text-2xl font-black leading-tight text-[#0D266B] sm:text-3xl">
              You Are Invited!
            </h2>

            <div>
              <p className="mb-0.5 text-xs font-extrabold tracking-widest text-[#0D266B]/70 uppercase sm:text-sm">
                {inviteType === 'ninong' && 'For Ninong'}
                {inviteType === 'ninang' && 'For Ninang'}
                {inviteType === 'regular' && 'Dear'}
              </p>
              <p className="font-fraunces text-2xl font-black tracking-tight text-[#8E3524] sm:text-3xl">
                {visitorName}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#D3EED8] px-3 py-0.5 text-xs font-extrabold text-[#1E6332]">
                <Users className="h-3 w-3" />
                <span>
                  {reservedSeats === 1
                    ? '1-Seater Reserved'
                    : `${reservedSeats} Seats Reserved`}
                </span>
              </div>
            </div>
          </div>

          {/* 3. ENVELOPE FRONT POCKET */}
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl">
            <svg viewBox="0 0 400 320" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#0E8CE8" />
                  <stop offset="100%" stopColor="#076BB5" />
                </linearGradient>
                <linearGradient id="pocketRight" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#0D85DE" />
                  <stop offset="100%" stopColor="#0661A6" />
                </linearGradient>
                <linearGradient id="pocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#1496F5" />
                  <stop offset="100%" stopColor="#0872C2" />
                </linearGradient>
              </defs>

              <polygon points="0,0 205,165 0,320" fill="url(#pocketLeft)" />
              <polygon points="400,0 195,165 400,320" fill="url(#pocketRight)" />
              <polygon points="0,320 200,150 400,320" fill="url(#pocketBottom)" />

              <polyline
                points="0,320 200,150 400,320"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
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
                  <stop offset="0%" stopColor="#25A4FF" />
                  <stop offset="65%" stopColor="#128EEB" />
                  <stop offset="100%" stopColor="#0975C9" />
                </linearGradient>
                <linearGradient id="flapInner" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#06538F" />
                  <stop offset="100%" stopColor="#0B78CC" />
                </linearGradient>
              </defs>

              <path
                d="M 0,14 Q 0,0 14,0 L 386,0 Q 400,0 400,14 L 208,166 Q 200,173 192,166 Z"
                fill={flapOpen ? 'url(#flapInner)' : 'url(#flapOuter)'}
              />

              <line
                x1="10"
                y1="1"
                x2="390"
                y2="1"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* 5. SOCCER WAX SEAL */}
          <div
            className={`pointer-events-none absolute left-1/2 top-[54%] z-50 h-20 w-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              flapOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <div className="seal-halo absolute inset-0 rounded-full border-2 border-white/70" />
            <div className="seal-animate relative h-full w-full">
              <SoccerSeal />
            </div>
          </div>
        </div>

        {/* Instruction text */}
        {!flapOpen && (
          <p className="mt-8 animate-pulse text-sm font-medium text-[#0D266B]/70">
            Tap the envelope to open
          </p>
        )}

        {/* Loading / Reveal State */}
        {isRevealing && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="h-2 w-48 overflow-hidden rounded-full bg-[#3888E8]/20">
              <div className="h-full w-full animate-pulse bg-gradient-to-r from-[#3888E8] to-[#1759AD]" />
            </div>
            <p className="text-sm font-semibold text-[#0D266B]/70">Opening your invitation...</p>
          </div>
        )}
      </div>
    </div>
  );
}