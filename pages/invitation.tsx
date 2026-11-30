import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Calendar,
  Clock,
  Navigation,
  Shirt,
  ExternalLink,
  Trophy,
  Heart,
  Gift,
  Sparkles,
  Star,
  CalendarPlus,
  Copy,
  Check,
  Award,
  ChevronDown,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Send,
  Users
} from 'lucide-react';
import { fetchWishes, submitWish } from '../utils/wishesApi';

type InviteType = 'regular' | 'ninong' | 'ninang';

interface MilestoneItem {
  monthNumber: number;
  monthLabel: string;
  dateLabel: string;
  title: string;
  caption: string;
  image: string;
  accentBg: string;
  badgeColor: string;
}

interface GuestWish {
  id: string;
  senderName: string;
  roleLabel: string;
  message: string;
  createdAt: string;
  accentBg: string;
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

const LEVI_MILESTONES: MilestoneItem[] = [
  {
    monthNumber: 1,
    monthLabel: 'Month 1',
    dateLabel: 'December 2025',
    title: 'Welcome to the World!',
    caption: 'Our little MVP arrived and stole everyone’s hearts from day one.',
    image: '/assets/months/month-1.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 2,
    monthLabel: 'Month 2',
    dateLabel: 'January 2026',
    title: 'First Sweet Smiles',
    caption: 'Bright eyes, sleepy stretches, and the sweetest morning grins.',
    image: '/assets/months/month-2.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 3,
    monthLabel: 'Month 3',
    dateLabel: 'February 2026',
    title: 'Tummy Time Champ',
    caption: 'Holding his head up high and discovering the world around him.',
    image: '/assets/months/month-3.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 4,
    monthLabel: 'Month 4',
    dateLabel: 'March 2026',
    title: 'Giggles & Coos',
    caption: 'Finding his voice and filling the whole house with belly laughs.',
    image: '/assets/months/month-4.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  },
  {
    monthNumber: 5,
    monthLabel: 'Month 5',
    dateLabel: 'April 2026',
    title: 'Rolling Star',
    caption: 'Mastering rolls across the playmat and grabbing his favorite toys.',
    image: '/assets/months/month-5.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 6,
    monthLabel: 'Month 6',
    dateLabel: 'May 2026',
    title: 'Halfway to One!',
    caption: 'Six months of pure joy, sitting up tall, and tasting first bites.',
    image: '/assets/months/month-6.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 7,
    monthLabel: 'Month 7',
    dateLabel: 'June 2026',
    title: 'Curious Explorer',
    caption: 'Reaching for everything in sight with endless curiosity.',
    image: '/assets/months/month-7.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 8,
    monthLabel: 'Month 8',
    dateLabel: 'July 2026',
    title: 'On the Move',
    caption: 'Crawling fast and keeping Mommy and Daddy on their toes!',
    image: '/assets/months/month-8.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  },
  {
    monthNumber: 9,
    monthLabel: 'Month 9',
    dateLabel: 'August 2026',
    title: 'Standing Tall',
    caption: 'Pulling himself up and waving hello to everyone he meets.',
    image: '/assets/months/month-9.jpg',
    accentBg: '#CBE4F9',
    badgeColor: '#3888E8'
  },
  {
    monthNumber: 10,
    monthLabel: 'Month 10',
    dateLabel: 'September 2026',
    title: 'Clapping & Cheering',
    caption: 'Clapping his hands to music and showing off his playful personality.',
    image: '/assets/months/month-10.jpg',
    accentBg: '#D3EED8',
    badgeColor: '#2E8540'
  },
  {
    monthNumber: 11,
    monthLabel: 'Month 11',
    dateLabel: 'October 2026',
    title: 'First Little Steps',
    caption: 'Cruising around the living room and getting ready for kickoff!',
    image: '/assets/months/month-11.jpg',
    accentBg: '#FADAD1',
    badgeColor: '#C7654C'
  },
  {
    monthNumber: 12,
    monthLabel: 'Month 12',
    dateLabel: 'November 2026',
    title: 'Almost ONE!',
    caption: 'One whole year of blessings, growth, and unforgettable memories.',
    image: '/assets/months/month-12.jpg',
    accentBg: '#FCF0C4',
    badgeColor: '#B88214'
  }
];

const INITIAL_WISHES: GuestWish[] = [
  {
    id: 'starter-1',
    senderName: 'The Llames Family',
    roleLabel: 'Family',
    message:
      'Happy 1st Birthday & Christening, our sweet Levi Amsthrven! May you always grow in wisdom, health, and God’s grace.',
    createdAt: 'Pinned Note',
    accentBg: '#CBE4F9'
  },
  {
    id: 'starter-2',
    senderName: 'Tita Lea',
    roleLabel: 'Family',
    message:
      'Cheers to your very first year, little champ! Can’t wait to celebrate your big milestone and see your biggest smiles!',
    createdAt: 'Family Wish',
    accentBg: '#D3EED8'
  }
];

const CARD_PASTELS = ['#CBE4F9', '#D3EED8', '#FADAD1', '#FCF0C4'];

function formatNameWithTitle(name: string, type: InviteType): string {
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

function PastelSportsPattern({ opacity = 0.14 }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="inviteSportsTile" width="140" height="140" patternUnits="userSpaceOnUse">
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
      <rect width="100%" height="100%" fill="url(#inviteSportsTile)" />
    </svg>
  );
}

export default function InvitationPage() {
  const initialParsed = parseInviteSearch(window.location.search);

  const [guestName, setGuestName] = useState(initialParsed.guestName);
  const [inviteType, setInviteType] = useState<InviteType>(initialParsed.inviteType);
  const [reservedSeats, setReservedSeats] = useState<number>(initialParsed.seats);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  // Guest Dedication / Message for Levi state
  const [senderInput, setSenderInput] = useState(() =>
    formatNameWithTitle(initialParsed.guestName, initialParsed.inviteType)
  );
  const [messageInput, setMessageInput] = useState('');
  const [wishSubmitted, setWishSubmitted] = useState(false);
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [wishesLoading, setWishesLoading] = useState(true);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const parsed = parseInviteSearch(window.location.search);
    setGuestName(parsed.guestName);
    setInviteType(parsed.inviteType);
    setReservedSeats(parsed.seats);

    const formattedSender = formatNameWithTitle(parsed.guestName, parsed.inviteType);
    if (formattedSender) {
      setSenderInput(formattedSender);
    }
  }, []);

  // Load wishes from API
  useEffect(() => {
    const loadWishes = async () => {
      setWishesLoading(true);
      const fetchedWishes = await fetchWishes();
      setWishes(fetchedWishes);
      setWishesLoading(false);
    };
    loadWishes();
  }, []);

  // Live countdown to Dec 12, 2026 at 1:00 PM (PHT / UTC+8)
  useEffect(() => {
    const targetDate = new Date('2026-12-12T13:00:00+08:00').getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard navigation for the photo modal
  useEffect(() => {
    if (selectedMonthIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMonthIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedMonthIndex((prev) => (prev === null ? null : (prev + 1) % LEVI_MILESTONES.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedMonthIndex((prev) =>
          prev === null ? null : (prev - 1 + LEVI_MILESTONES.length) % LEVI_MILESTONES.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMonthIndex]);

  const scrollGallery = (direction: 'left' | 'right') => {
    const container = galleryRef.current;
    if (!container) return;

    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 280;

    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleGalleryScroll = () => {
    const container = galleryRef.current;
    if (!container || !container.firstElementChild) return;

    const cardWidth = (container.firstElementChild as HTMLElement).offsetWidth + 20;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveSlideIndex(Math.min(LEVI_MILESTONES.length - 1, Math.max(0, index)));
  };

  const scrollToSlide = (index: number) => {
    const container = galleryRef.current;
    if (!container || !container.firstElementChild) return;

    const cardWidth = (container.firstElementChild as HTMLElement).offsetWidth + 20;
    container.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveSlideIndex(index);
  };

  const activeMilestone = selectedMonthIndex !== null ? LEVI_MILESTONES[selectedMonthIndex] : null;

  const venueAddress = 'Kenny Rogers Roasters, Shaw Boulevard, Pasig City, Metro Manila';
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Kenny+Rogers+Roasters+Shaw+Blvd+Pasig';

  const googleCalendarUrl = (() => {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: "Levi Amsthrven's 1st Birthday & Christening",
      dates: '20261212T130000/20261212T170000',
      ctz: 'Asia/Manila',
      location: 'Kenny Rogers Roasters - Pasig Shaw Branch, Shaw Boulevard, Pasig City, Metro Manila',
      details: `Join us as we celebrate Levi Amsthrven turning ONE and getting blessed!\n\nReserved Seats: ${
        reservedSeats === 1 ? '1 Seat' : `${reservedSeats} Seats`
      }\nDress Code: Pastel Paradise`
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  })();

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(venueAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    const rawName = senderInput.trim() || guestName || 'Guest';
    const finalSender =
      rawName === 'Guest'
        ? inviteType === 'ninong'
          ? 'Ninong'
          : inviteType === 'ninang'
          ? 'Ninang'
          : 'Guest'
        : formatNameWithTitle(rawName, inviteType) || rawName;

    const roleLabel =
      inviteType === 'ninong' ? 'Ninong' : inviteType === 'ninang' ? 'Ninang' : 'Guest';

    const accentBg = CARD_PASTELS[wishes.length % CARD_PASTELS.length];

    // Submit to API
    const savedWish = await submitWish({
      senderName: finalSender,
      roleLabel,
      message: trimmedMessage,
      accentBg
    });

    if (savedWish) {
      // Add to local state
      setWishes([savedWish, ...wishes]);
      setMessageInput('');
      setWishSubmitted(true);
      setTimeout(() => setWishSubmitted(false), 3500);
    } else {
      alert('Failed to save your message. Please try again.');
    }
  };

  const isGodparent = inviteType === 'ninong' || inviteType === 'ninang';
  const seatLabelShort =
    reservedSeats === 1 ? '1-Seater' : `${reservedSeats}-Seater`;
  const seatLabelFull =
    reservedSeats === 1
      ? '1 Seat Reserved for You'
      : `${reservedSeats} Seats Reserved for You`;

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#E6F6E2] via-[#EAF7E6] to-[#DCF0E8] text-[#0D266B]"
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

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.8s ease-out both;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#091D54]/60 via-[#1D5EA8]/45 to-[#0D266B]/65 backdrop-blur-[1px]" />

        <div className="relative z-10 mx-auto max-w-6xl text-center w-full">
          {/* Personalized Greeting - Above everything, bigger, no border */}
          <div className="animate-fade-up mb-3">
            <p className="text-2xl font-bold text-white drop-shadow-lg sm:text-3xl md:text-4xl">
              Hi{inviteType === 'ninong' && ', Ninong'}
              {inviteType === 'ninang' && ', Ninang'} {guestName}!
            </p>
          </div>

          {/* Reserved Seat Pill */}
          <div className="animate-fade-up mb-8 flex justify-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D3EED8]/60 bg-[#D3EED8]/20 px-4 py-2 text-xs font-extrabold tracking-wide text-[#D3EED8] uppercase backdrop-blur-md sm:text-sm">
              <span>{seatLabelFull}</span>
            </div>
          </div>

          {/* Main Headline - Centered */}
          <h1 className="animate-fade-up delay-100 mb-5 text-xl font-bold tracking-wide text-white/95 drop-shadow sm:text-2xl md:text-3xl">
            Join us as we celebrate
          </h1>

          {/* Celebrant Name - No bubble */}
          <div className="animate-fade-up delay-200 mb-8 lg:hidden">
            <span className="mb-3 inline-block rounded-full bg-[#FCF0C4]/20 px-3 py-0.5 text-[11px] font-extrabold tracking-widest text-[#FCF0C4] uppercase">
              1st Birthday & Christening
            </span>
            <h2 className="font-fredoka text-4xl leading-none font-bold tracking-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl">
              LEVI
              <span className="mt-1 block bg-gradient-to-r from-[#FCF0C4] via-[#FADAD1] to-[#CBE4F9] bg-clip-text text-transparent">
                AMSTHRVEN
              </span>
            </h2>
          </div>

          {/* Main Content Grid - Two columns on desktop */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            {/* Left Side - Name (desktop only) */}
            <div className="hidden lg:block">
              <span className="mb-3 inline-block rounded-full bg-[#FCF0C4]/20 px-3 py-0.5 text-[11px] font-extrabold tracking-widest text-[#FCF0C4] uppercase">
                1st Birthday & Christening
              </span>
              <h2 className="font-fredoka text-4xl leading-none font-bold tracking-tight text-white drop-shadow-lg sm:text-6xl md:text-7xl lg:text-left">
                LEVI
                <span className="mt-1 block bg-gradient-to-r from-[#FCF0C4] via-[#FADAD1] to-[#CBE4F9] bg-clip-text text-transparent">
                  AMSTHRVEN
                </span>
              </h2>
            </div>

            {/* Right Side - Event Details */}
            <div className="space-y-6">
              {/* Event Date & Time Pills */}
              <div className="animate-fade-up delay-300 flex flex-col lg:flex-row gap-4">
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/35 bg-white/15 px-5 py-3 text-left shadow-xl backdrop-blur-md flex-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow">
                    <Calendar className="h-5 w-5 text-[#3888E8]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-white/75 uppercase">Date</p>
                    <p className="text-sm font-black text-white sm:text-base">Dec. 12, 2026</p>
                    <p className="text-xs font-semibold text-white/85">Saturday</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/35 bg-white/15 px-5 py-3 text-left shadow-xl backdrop-blur-md flex-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow">
                    <Clock className="h-5 w-5 text-[#E89B4C]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-white/75 uppercase">Time</p>
                    <p className="text-sm font-black text-white sm:text-base">1:00 PM</p>
                    <p className="text-xs font-semibold text-white/85">onwards</p>
                  </div>
                </div>
              </div>

              {/* Live Countdown Strip */}
              <div className="animate-fade-up delay-300 rounded-2xl border border-white/25 bg-[#091D54]/45 px-4 py-3.5 backdrop-blur-md">
                <p className="mb-2 text-[11px] font-extrabold tracking-widest text-[#CBE4F9] uppercase">
                  Countdown to Kickoff
                </p>
                <div className="grid grid-cols-4 gap-2 text-white">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Mins', value: timeLeft.minutes },
                    { label: 'Secs', value: timeLeft.seconds }
                  ].map((unit) => (
                    <div key={unit.label} className="rounded-xl bg-white/10 py-2">
                      <p className="font-fraunces text-xl font-black sm:text-2xl">
                        {String(unit.value).padStart(2, '0')}
                      </p>
                      <p className="text-[10px] font-bold tracking-wider text-white/75 uppercase">
                        {unit.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Add to Google Calendar CTA */}
          <div className="animate-fade-up delay-300 mt-8">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-[#0D266B] shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
              <CalendarPlus className="h-4 w-4 text-[#3888E8]" />
              <span>Add to Google Calendar</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#0D266B]/60" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#whats-in-store"
              aria-label="Scroll to invitation details"
              className="flex h-10 w-10 animate-bounce items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronDown className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT SECTION */}
      <section
        id="whats-in-store"
        className="relative overflow-hidden bg-gradient-to-b from-[#DCF0E8] to-[#EAF6E5] px-4 py-20"
      >
        <PastelSportsPattern opacity={0.12} />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FADFD5] to-[#FCF0C4] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#C77324] uppercase shadow-sm">
              What's in Store
            </span>
            <h2 className="font-fraunces mb-2 text-3xl font-black text-[#0D266B] sm:text-5xl">
              A Day Full of Joy & Celebration
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3 md:gap-6">
            {/* Card 1 */}
            <div className="rounded-2xl border-2 border-[#3888E8]/25 bg-white/95 p-4 text-center shadow-lg transition-transform hover:-translate-y-1 md:rounded-3xl md:p-7">
              <h3 className="mb-1 text-xs font-black text-[#0D266B] md:mb-2 md:text-lg">Christening Ceremony</h3>
              <p className="text-[10px] leading-snug text-[#0D266B]/75 md:text-sm md:leading-relaxed">
                A sacred blessing as Levi begins his spiritual journey surrounded by family and godparents.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border-2 border-[#E89B4C]/25 bg-white/95 p-4 text-center shadow-lg transition-transform hover:-translate-y-1 md:rounded-3xl md:p-7">
              <h3 className="mb-1 text-xs font-black text-[#0D266B] md:mb-2 md:text-lg">Fun & Games</h3>
              <p className="text-[10px] leading-snug text-[#0D266B]/75 md:text-sm md:leading-relaxed">
                Sports-themed activities, photo opportunities, and cheerful moments for kids and adults alike.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border-2 border-[#74B488]/30 bg-white/95 p-4 text-center shadow-lg transition-transform hover:-translate-y-1 md:rounded-3xl md:p-7">
              <h3 className="mb-1 text-xs font-black text-[#0D266B] md:mb-2 md:text-lg">Delicious Treats</h3>
              <p className="text-[10px] leading-snug text-[#0D266B]/75 md:text-sm md:leading-relaxed">
                Hearty meals, Levi's first birthday cake smash, and sweet take-home surprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEVI'S FIRST YEAR MILESTONE CAROUSEL GALLERY */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6E5] via-[#F4FAF1] to-[#EAF6E5] px-4 py-20">
        <PastelSportsPattern opacity={0.11} />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#CBE4F9] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#3888E8] uppercase shadow-sm">
              12 Months of Memories
            </span>
            <h2 className="font-fraunces mb-3 text-3xl font-black text-[#0D266B] sm:text-5xl">
              Levi's First Year Gallery
            </h2>
            <p className="mx-auto max-w-xl text-sm font-medium text-[#0D266B]/75 sm:text-base">
              Use the arrows to browse Month 1 to Month 12, or tap any card to read Levi's milestone story.
            </p>
          </div>

          {/* Carousel Wrapper with Left & Right Arrows */}
          <div className="relative flex items-center">
            {/* Left Arrow Button */}
            <button
              type="button"
              onClick={() => scrollGallery('left')}
              aria-label="Scroll gallery left"
              className="absolute -left-2 z-20 hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#0D266B]/10 bg-white/95 text-[#0D266B] shadow-xl backdrop-blur-sm transition-all hover:scale-110 hover:bg-[#0D266B] hover:text-white active:scale-95 sm:flex lg:-left-5"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Horizontal Snap Track */}
            <div
              ref={galleryRef}
              onScroll={handleGalleryScroll}
              className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 py-4"
            >
              {LEVI_MILESTONES.map((item, idx) => (
                <button
                  key={item.monthNumber}
                  type="button"
                  onClick={() => setSelectedMonthIndex(idx)}
                  className="group cream-card flex w-[80%] flex-shrink-0 snap-start flex-col overflow-hidden rounded-3xl border-2 border-white bg-white text-left shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl focus:ring-4 focus:ring-[#3888E8]/30 focus:outline-none sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
                >
                  {/* Photo Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAF6E5]">
                    <img
                      src={item.image}
                      alt={`${item.monthLabel} - ${item.title}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/assets/hero-bg.jpg';
                      }}
                    />

                    {/* Top-left Month Pill */}
                    <div
                      className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-black tracking-wide shadow-md backdrop-blur-sm"
                      style={{
                        backgroundColor: item.accentBg,
                        color: item.badgeColor
                      }}
                    >
                      {item.monthLabel}
                    </div>

                    {/* Subtle Hover Prompt */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D266B]/70 via-[#0D266B]/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-white">
                        View Memory
                      </span>
                    </div>
                  </div>

                  {/* Card Caption Footer */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="mb-1 text-[11px] font-extrabold tracking-wider text-[#0D266B]/55 uppercase">
                        {item.dateLabel}
                      </p>
                      <h3 className="font-fraunces text-base leading-snug font-black text-[#0D266B] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Arrow Button */}
            <button
              type="button"
              onClick={() => scrollGallery('right')}
              aria-label="Scroll gallery right"
              className="absolute -right-2 z-20 hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#0D266B]/10 bg-white/95 text-[#0D266B] shadow-xl backdrop-blur-sm transition-all hover:scale-110 hover:bg-[#0D266B] hover:text-white active:scale-95 sm:flex lg:-right-5"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Navigation Bar (Mobile Arrows + Month Indicator Dots) */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollGallery('left')}
              aria-label="Previous month"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0D266B]/15 bg-white text-[#0D266B] shadow-md transition hover:bg-[#0D266B] hover:text-white sm:hidden"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {LEVI_MILESTONES.map((m, idx) => (
                <button
                  key={m.monthNumber}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Jump to ${m.monthLabel}`}
                  className={`h-2.5 rounded-full transition-all ${
                    activeSlideIndex === idx
                      ? 'w-7 bg-[#0D266B]'
                      : 'w-2.5 bg-[#0D266B]/25 hover:bg-[#0D266B]/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollGallery('right')}
              aria-label="Next month"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0D266B]/15 bg-white text-[#0D266B] shadow-md transition hover:bg-[#0D266B] hover:text-white sm:hidden"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* LIGHTBOX MODAL WHEN A CARD IS CLICKED */}
        {activeMilestone && selectedMonthIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091D54]/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedMonthIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMilestone.monthLabel} Milestone`}
          >
            <div
              className="cream-card relative w-full max-w-2xl overflow-hidden rounded-3xl border-4 border-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMonthIndex(null)}
                aria-label="Close gallery modal"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0D266B] shadow-lg transition hover:scale-105 hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/5] w-full bg-[#EAF6E5] md:aspect-auto md:min-h-[420px]">
                  <img
                    src={activeMilestone.image}
                    alt={`${activeMilestone.monthLabel} - ${activeMilestone.title}`}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/assets/hero-bg.jpg';
                    }}
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-3.5 py-1 text-xs font-black tracking-wide uppercase"
                        style={{
                          backgroundColor: activeMilestone.accentBg,
                          color: activeMilestone.badgeColor
                        }}
                      >
                        {activeMilestone.monthLabel}
                      </span>
                      <span className="text-xs font-extrabold tracking-wider text-[#0D266B]/60 uppercase">
                        {activeMilestone.dateLabel}
                      </span>
                    </div>

                    <h3 className="font-fraunces mb-3 text-2xl font-black text-[#0D266B] sm:text-3xl">
                      {activeMilestone.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#0D266B]/80 sm:text-base">
                      {activeMilestone.caption}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#0D266B]/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMonthIndex(
                          (selectedMonthIndex - 1 + LEVI_MILESTONES.length) %
                            LEVI_MILESTONES.length
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0D266B] shadow-sm transition hover:bg-[#CBE4F9]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev
                    </button>

                    <span className="text-xs font-extrabold text-[#0D266B]/60">
                      {activeMilestone.monthNumber} / {LEVI_MILESTONES.length}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMonthIndex((selectedMonthIndex + 1) % LEVI_MILESTONES.length)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0D266B] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#1A3B8F]"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SCHEDULE SECTION */}
      <section className="bg-gradient-to-b from-[#EAF6E5] to-[#F2F9EF] px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#D6EEFC] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#3888E8] uppercase">
              Event Timeline
            </span>
            <h2 className="font-fraunces text-3xl font-black text-[#0D266B] sm:text-5xl">
              Schedule of Events
            </h2>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-2">
            {/* Arch Photo */}
            <div className="order-2 flex items-center justify-center md:order-1">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#CBE4F9] to-[#D3EED8] opacity-40 blur-2xl" />
                <div className="relative h-96 w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white">
                  <img
                    src="/assets/arc.JPG"
                    alt="Celebration Venue Arch"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Timeline Cards */}
            <div className="order-1 space-y-6 md:order-2">
              <div className="grid gap-4">
                <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-[#D3EED8] to-[#CBE4F9] px-6 py-4 shadow-md">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow">
                    <Calendar className="h-6 w-6 text-[#3888E8]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0D266B]/70 uppercase">Date</p>
                    <p className="text-base font-black text-[#0D266B] sm:text-lg">
                      December 12, 2026 (Saturday)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-[#FADAD1] to-[#FCF0C4] px-6 py-4 shadow-md">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow">
                    <Clock className="h-6 w-6 text-[#E89B4C]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0D266B]/70 uppercase">Time</p>
                    <p className="text-base font-black text-[#0D266B] sm:text-lg">1:00 PM onwards</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border-2 border-[#74B488]/30 bg-white px-6 py-4 shadow-md">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#D3EED8] shadow-inner">
                    <Users className="h-6 w-6 text-[#2E8540]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#0D266B]/70 uppercase">
                      Seat Allocation
                    </p>
                    <p className="text-base font-black text-[#0D266B] sm:text-lg">
                      {reservedSeats === 1
                        ? '1-Seater Reserved (1 Seat)'
                        : `${reservedSeats}-Seater Reserved (${reservedSeats} Seats)`}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#0D266B]/70 uppercase">
                  <Trophy className="h-4 w-4 text-[#E89B4C]" />
                  Party Game Plan
                </p>

                <div className="space-y-3">
                  <div className="flex items-start gap-4 rounded-2xl bg-[#3888E8] px-5 py-4 text-white shadow-lg">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/20 font-black">
                      1
                    </div>
                    <div>
                      <p className="text-xs font-extrabold tracking-wider uppercase opacity-90">1:00 PM</p>
                      <p className="text-base font-bold">Christening & Blessing Ceremony</p>
                      <p className="mt-0.5 text-xs opacity-85">Join us for this sacred milestone</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl bg-[#E89B4C] px-5 py-4 text-white shadow-lg">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/20 font-black">
                      2
                    </div>
                    <div>
                      <p className="text-xs font-extrabold tracking-wider uppercase opacity-90">2:30 PM</p>
                      <p className="text-base font-bold">Reception, Games & Cake Smash</p>
                      <p className="mt-0.5 text-xs opacity-85">Time for food, fun, and celebration!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DRESS CODE SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F9EF] to-[#EAF6E5] px-4 py-20">
        <PastelSportsPattern opacity={0.1} />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FADFD5] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#C77324] uppercase">
              Dress to Impress
            </span>
            <h2 className="font-fraunces mb-3 text-3xl font-black text-[#0D266B] sm:text-5xl">
              Dress Code
            </h2>
            <p className="text-lg font-extrabold text-[#E89B4C] sm:text-xl">Theme: Pastel Paradise</p>
          </div>

          <div className="mb-10 rounded-3xl border-2 border-[#E89B4C]/20 bg-white/90 p-7 text-center shadow-xl backdrop-blur-sm sm:p-8">
            <p className="text-base leading-relaxed font-semibold text-[#0D266B] sm:text-lg">
              Come dressed in your favorite soft pastel hues to match Levi's big day—think sky blues, minty greens, peachy pinks, and buttery yellows!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { name: 'Pastel Blue', hex: '#CBE4F9', desc: 'Soft sky' },
              { name: 'Soft Mint', hex: '#D3EED8', desc: 'Fresh & cool' },
              { name: 'Peach Blush', hex: '#FADAD1', desc: 'Sweet & warm' },
              { name: 'Butter Cream', hex: '#FCF0C4', desc: 'Sunny & bright' }
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-2xl border border-[#0D266B]/10 bg-white/80 p-3 text-center shadow-md transition-transform hover:-translate-y-1"
              >
                <div
                  className="mx-auto mb-3 h-28 w-full rounded-xl border-2 border-white shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="font-extrabold text-[#0D266B]">{swatch.name}</p>
                <p className="text-xs font-medium text-[#0D266B]/65">{swatch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="bg-gradient-to-b from-[#EAF6E5] to-[#D3EED8] px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#CBE4F9] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#3888E8] uppercase">
              Venue Details
            </span>
            <h2 className="font-fraunces text-3xl font-black text-[#0D266B] sm:text-5xl">
              Where to Find Us
            </h2>
          </div>

          <div className="mb-8 rounded-3xl border-2 border-[#3888E8]/20 bg-white/95 p-7 shadow-2xl sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="mb-1.5 text-xs font-extrabold tracking-wider text-[#3888E8] uppercase">
                  Celebration Venue
                </p>
                <h3 className="mb-2 text-2xl font-black text-[#0D266B] sm:text-3xl">
                  Kenny Rogers Roasters
                </h3>
                <p className="text-base font-bold text-[#0D266B]">Pasig Shaw Branch</p>
                <p className="mt-1 text-sm text-[#0D266B]/75">
                  Shaw Boulevard, Pasig City, Metro Manila
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D266B] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0D266B]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#0D266B] shadow-sm transition hover:bg-[#EAF6E5]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-4 w-4 text-[#2E8540]" />
                      <span className="text-[#2E8540]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white">
            <iframe
              title="Kenny Rogers Roasters Pasig Shaw Map"
              src="https://maps.google.com/maps?q=Kenny+Rogers+Roasters+Shaw+Blvd+Pasig&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* SPECIAL NOTE SECTION */}
      <section className="bg-gradient-to-b from-[#D3EED8] to-[#EAF6E5] px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="cream-card rounded-3xl border-2 border-[#E8D7C3] p-8 shadow-2xl sm:p-12">
            {isGodparent && (
              <div className="mb-6 flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#CBE4F9] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#0D266B] uppercase shadow-sm">
                  <Award className="h-4 w-4 text-[#3888E8]" />
                  <span>
                    Special Role: {inviteType === 'ninong' ? 'Ninong' : 'Ninang'} {guestName}
                  </span>
                </div>
              </div>
            )}

            <div className="mb-6 flex items-center justify-center gap-3">
              <h3 className="font-fraunces text-3xl font-black text-[#0D266B]">
                A Special Note
              </h3>
            </div>

            {isGodparent && (
              <p className="mb-5 text-center text-base leading-relaxed font-semibold text-[#8E3524] sm:text-lg">
                Dearest {inviteType === 'ninong' ? 'Ninong' : 'Ninang'} {guestName}, thank you for accepting the special honor of guiding and praying for Levi as he grows in faith and love.
              </p>
            )}

            <p className="mb-5 text-center text-base leading-relaxed text-[#0D266B] sm:text-lg">
              Your presence, prayers, and warm wishes are the greatest gifts Levi could ever receive as he celebrates his first year and receives God's blessing. We have reserved{' '}
              <span className="font-extrabold text-[#8E3524]">
                {reservedSeats === 1 ? '1 seat' : `${reservedSeats} seats`}
              </span>{' '}
              especially for you!
            </p>

            <p className="mb-7 text-center text-sm leading-relaxed text-[#0D266B]/85 sm:text-base">
              Thank you for being part of this joyful milestone in his life. We can't wait to celebrate with you!
            </p>

            <div className="rounded-2xl border-l-4 border-[#E89B4C] bg-white/80 px-6 py-4 shadow-sm">
              <p className="mb-2 text-sm italic leading-relaxed text-[#0D266B]/85">
                "Surely the Lord GOD will do nothing, but he revealeth his secret unto his servants the prophets."
              </p>
              <p className="text-right text-xs font-extrabold text-[#8E3524]">— Amos 3:7</p>
            </div>
          </div>
        </div>
      </section>

      {/* DO YOU HAVE ANY MESSAGE FOR LEVI? */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6E5] via-[#F2F9EF] to-[#EAF6E5] px-4 py-20">
        <PastelSportsPattern opacity={0.11} />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FADAD1] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#8E3524] uppercase shadow-sm">
              Birthday & Christening Wishes
            </span>
            <h2 className="font-fraunces mb-3 text-3xl font-black text-[#0D266B] sm:text-5xl">
              Do you have any message for Levi?
            </h2>
            <p className="mx-auto max-w-xl text-sm font-medium text-[#0D266B]/75 sm:text-base">
              Leave a prayer, blessing, or sweet birthday wish for Levi to read as he grows up!
            </p>
          </div>

          {/* Wish Submission Card */}
          <form
            onSubmit={handleWishSubmit}
            className="cream-card mb-10 rounded-3xl border-2 border-white p-6 shadow-xl sm:p-8"
          >
            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="wish-sender"
                  className="block text-xs font-extrabold tracking-wider text-[#0D266B]/75 uppercase"
                >
                  Your Name
                </label>
                {isGodparent && (
                  <span className="rounded-full bg-[#CBE4F9] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0D266B]">
                    {inviteType === 'ninong' ? 'Ninong' : 'Ninang'}
                  </span>
                )}
              </div>
              <input
                id="wish-sender"
                type="text"
                value={senderInput}
                onChange={(e) => setSenderInput(e.target.value)}
                placeholder={
                  inviteType === 'ninong'
                    ? 'Ninong (Your Name)'
                    : inviteType === 'ninang'
                    ? 'Ninang (Your Name)'
                    : 'Enter your name'
                }
                className="w-full rounded-2xl border-2 border-[#0D266B]/15 bg-white px-4 py-3 text-sm font-bold text-[#0D266B] placeholder-[#0D266B]/40 transition focus:border-[#3888E8] focus:outline-none"
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="wish-message"
                className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#0D266B]/75 uppercase"
              >
                Your Message for Levi
              </label>
              <textarea
                id="wish-message"
                rows={3}
                required
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Write a birthday wish, prayer, or advice for Levi..."
                className="w-full resize-none rounded-2xl border-2 border-[#0D266B]/15 bg-white px-4 py-3 text-sm font-medium text-[#0D266B] placeholder-[#0D266B]/40 transition focus:border-[#3888E8] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {wishSubmitted ? (
                <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#2E8540]">
                  <Check className="h-4 w-4" />
                  Thank you! Your message for Levi has been posted.
                </p>
              ) : (
                <p className="text-xs font-semibold text-[#0D266B]/60">
                  Your note will appear on Levi's celebration wall below.
                </p>
              )}

              <button
                type="submit"
                className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#0D266B] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </div>
          </form>

          {/* Posted Messages Grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {wishes.map((wish) => (
              <div
                key={wish.id}
                className="flex flex-col justify-between rounded-3xl border-2 border-white bg-white/95 p-6 shadow-md transition-transform hover:-translate-y-1"
              >
                <p className="mb-5 text-sm leading-relaxed font-medium text-[#0D266B]/85 sm:text-base">
                  “{wish.message}”
                </p>

                <div className="flex items-center justify-between border-t border-[#0D266B]/10 pt-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-[#0D266B]"
                      style={{ backgroundColor: wish.accentBg }}
                    >
                      {wish.senderName.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#0D266B]">{wish.senderName}</p>
                      <p className="text-[11px] font-bold text-[#8E3524]">{wish.roleLabel}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-[#0D266B]/50">
                    {wish.createdAt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-2 border-[#0D266B]/10 bg-gradient-to-b from-[#EAF6E5] to-[#E6F6E2] px-4 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 text-xl font-bold text-[#0D266B]">
            See you at the celebration!
          </p>
          <p className="mb-1 text-base font-medium text-[#0D266B]/75">With love and gratitude,</p>
          <p className="font-fraunces text-3xl font-black text-[#E89B4C]">The Llames Family</p>
        </div>
      </footer>
    </div>
  );
}