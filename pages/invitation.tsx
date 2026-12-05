import { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  Clock,
  Navigation,
  ExternalLink,
  CalendarPlus,
  Copy,
  Check,
  Award,
  ChevronDown,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  Trophy,
  Sparkles,
  Cake,
  Heart,
  Star,
  MapPin,
  Ticket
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

const LEVI_MILESTONES: MilestoneItem[] = [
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

function formatWishDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: '2-digit' 
  };
  return date.toLocaleDateString('en-US', options);
}

function PastelSportsPattern({ opacity = 0.16 }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="inviteSportsTile" width="180" height="180" patternUnits="userSpaceOnUse">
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
          {/* Baby Star & Confetti Dots */}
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
      <rect width="100%" height="100%" fill="url(#inviteSportsTile)" />
    </svg>
  );
}

function WaveDivider({ fill = '#EAF6E5', flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}>
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-full sm:h-12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 28C120 56 240 0 360 28C480 56 600 0 720 28C840 56 960 0 1080 28C1200 56 1320 0 1440 28V56H0V28Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default function InvitationPage() {
  const initialParsed = parseInviteSearch(window.location.search);

  const [guestName, setGuestName] = useState(initialParsed.guestName);
  const [inviteType, setInviteType] = useState<InviteType>(initialParsed.inviteType);
  const [reservedSeats, setReservedSeats] = useState<number>(initialParsed.seats);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedSwatch, setCopiedSwatch] = useState<string | null>(null);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  // Guest Dedication / Message for Levi state
  const [senderInput, setSenderInput] = useState(() =>
    formatNameWithTitle(initialParsed.guestName, initialParsed.inviteType)
  );
  const [messageInput, setMessageInput] = useState('');
  const [wishSubmitted, setWishSubmitted] = useState(false);
  const [isSubmittingWish, setIsSubmittingWish] = useState(false);
  const [wishes, setWishes] = useState<GuestWish[]>([]);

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
      const fetchedWishes = await fetchWishes();
      setWishes(fetchedWishes);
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
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Kenny+Rogers+Roasters+Shaw+Blvd+Pasig';

  const googleCalendarUrl = (() => {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: "Levi Amsthrven's 1st Birthday & Dedication",
      dates: '20261212T130000/20261212T170000',
      ctz: 'Asia/Manila',
      location: 'Kenny Rogers Roasters - Pasig Shaw Branch, Shaw Boulevard, Pasig City, Metro Manila',
      details: `Join us as we celebrate Levi Amsthrven turning ONE and his Dedication!\n\nReserved Seats: ${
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

  const handleCopySwatch = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedSwatch(hex);
    setTimeout(() => setCopiedSwatch(null), 1800);
  };

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage || isSubmittingWish) return;

    setIsSubmittingWish(true);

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

    const savedWish = await submitWish({
      senderName: finalSender,
      roleLabel,
      message: trimmedMessage,
      accentBg
    });

    setIsSubmittingWish(false);

    if (savedWish) {
      setWishes([savedWish, ...wishes]);
      setMessageInput('');
      setWishSubmitted(true);
      setTimeout(() => setWishSubmitted(false), 3500);
    } else {
      alert('Failed to save your message. Please try again.');
    }
  };

  const isGodparent = inviteType === 'ninong' || inviteType === 'ninang';
  const godparentTitle =
    inviteType === 'ninong' ? 'Ninong' : inviteType === 'ninang' ? 'Ninang' : '';
  const seatLabelFull =
    reservedSeats === 1 ? '1 VIP Seat Reserved' : `${reservedSeats} VIP Seats Reserved`;

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[#F5FBF3] text-[#0D266B]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

        .font-fraunces { font-family: 'Fraunces', Georgia, serif; }
        .font-fredoka { font-family: 'Fredoka', sans-serif; }

        .cream-card {
          background-color: #FFFDF8;
          background-image: radial-gradient(#E6DEC8 0.9px, transparent 0.9px);
          background-size: 18px 18px;
        }

        .sticker-shadow-blue {
          box-shadow: 0 10px 0 #CBE4F9, 0 18px 30px -8px rgba(13, 38, 107, 0.14);
        }
        .sticker-shadow-peach {
          box-shadow: 0 10px 0 #FADAD1, 0 18px 30px -8px rgba(13, 38, 107, 0.14);
        }
        .sticker-shadow-mint {
          box-shadow: 0 10px 0 #D3EED8, 0 18px 30px -8px rgba(13, 38, 107, 0.14);
        }
        .sticker-shadow-butter {
          box-shadow: 0 10px 0 #FCF0C4, 0 18px 30px -8px rgba(13, 38, 107, 0.14);
        }

        .hero-title-glow {
          text-shadow: 0 6px 26px rgba(9, 29, 84, 0.65);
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
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(-4deg); }
          50% { transform: translateY(-8px) rotate(4deg); }
        }
        .animate-fade-up {
          animation: fadeUp 0.75s ease-out both;
        }
        .animate-float {
          animation: floatSlow 4.5s ease-in-out infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pt-12 pb-12 sm:px-8 sm:pt-14 sm:pb-14">
        {/* Background Photo */}
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/hero-bg.jpg)' }}
        />

        {/* Edge-weighted gradient overlay: darker at top/sides for text contrast, clearer in the middle for Levi */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#091D54]/75 via-[#0D266B]/20 to-[#091D54]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091D54]/65 via-transparent to-[#091D54]/65" />

        {/* Subtle Floating Pastel Sports Stickers */}
        <div className="animate-float pointer-events-none absolute top-28 right-8 hidden h-12 w-12 items-center justify-center rounded-2xl border-2 border-white/40 bg-[#FCF0C4]/20 text-[#FCF0C4] backdrop-blur-md xl:flex">
          <Trophy className="h-6 w-6" />
        </div>
        <div
          className="animate-float pointer-events-none absolute top-28 left-8 hidden h-11 w-11 items-center justify-center rounded-full border-2 border-white/40 bg-[#CBE4F9]/20 text-[#CBE4F9] backdrop-blur-md xl:flex"
          style={{ animationDelay: '1.5s' }}
        >
          <Star className="h-5 w-5 fill-[#CBE4F9]/40" />
        </div>

        {/* 1. TOP GUEST GREETING — Lowered into the balloon arch space right above Levi's hat */}
        <div className="animate-fade-up relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <div className="mb-2.5 flex flex-wrap items-center justify-center gap-2">
            {isGodparent && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBE4F9]/75 bg-[#CBE4F9]/30 px-3.5 py-1 text-xs font-black tracking-wider text-white uppercase shadow-md backdrop-blur-md">
                <Award className="h-3.5 w-3.5 text-[#FCF0C4]" />
                <span>VIP {godparentTitle}</span>
              </span>
            )}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-[#091D54]/65 px-4 py-1 text-xs font-extrabold tracking-wider text-[#FCF0C4] uppercase shadow-md backdrop-blur-md">
              <Ticket className="h-3.5 w-3.5 text-[#FCF0C4]" />
              <span>{seatLabelFull}</span>
            </div>
          </div>

          <p className="font-fredoka text-4xl leading-tight font-bold text-white drop-shadow-lg sm:text-4xl lg:text-4xl">
            Hi{isGodparent ? `, ${godparentTitle}` : ''}{' '}
            <span className="text-[#FCF0C4] underline decoration-[#FADAD1]/85 decoration-wavy decoration-2 underline-offset-4">
              {guestName}
            </span>
            !
          </p>
          <p className="mt-1.5 max-w-md text-sm font-semibold tracking-wide text-white/95 drop-shadow sm:max-w-none sm:text-base">
            You’re on the starting lineup! Join us as we celebrate
          </p>
        </div>

        {/* 2. BOTTOM-FRAMED SPLIT SHOWCASE — Extra top spacing on mobile so Levi's face stays uncovered */}
        <div className="relative z-10 mx-auto mt-auto w-full max-w-[90rem] pt-72 sm:pt-80 lg:pt-20">
          <div className="grid items-end gap-5 lg:grid-cols-12 lg:gap-4">
            {/* Left Wing (Cols 1-5): Celebrant Name & Action Buttons */}
            <div className="animate-fade-up delay-100 flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCF0C4] px-3.5 py-1 text-xs font-black tracking-widest text-[#8A5A00] uppercase shadow-md">
                  <Trophy className="h-3.5 w-3.5 text-[#D98218]" />
                  Rookie • #01
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#091D54]/60 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#D3EED8] uppercase backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  1st Birthday & Dedication
                </span>
              </div>

              <h1 className="hero-title-glow font-fredoka text-5xl leading-[0.94] font-bold tracking-tight text-white sm:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
                LEVI
                <span className="mt-1 block bg-gradient-to-r from-[#FCF0C4] via-[#FADAD1] to-[#CBE4F9] bg-clip-text text-transparent">
                  AMSTHRVEN
                </span>
              </h1>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FCF0C4] px-5 py-3 text-xs font-black text-[#0D266B] shadow-[0_5px_0_#E2C062] transition-all hover:-translate-y-0.5 active:translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <CalendarPlus className="h-4 w-4 text-[#C77324]" />
                  <span>Add to Calendar</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#0D266B]/60" />
                </a>

                <a
                  href="#venue-section"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-white/45 bg-[#091D54]/55 px-4 py-2.5 text-xs font-extrabold text-white backdrop-blur-md transition hover:bg-white/25 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <MapPin className="h-4 w-4 text-[#CBE4F9]" />
                  <span>Venue & Map</span>
                </a>
              </div>
            </div>

            {/* Center Spacer (Cols 6-7 on Desktop): Open window so Levi isn't covered */}
            <div className="hidden lg:col-span-2 lg:block" />

            {/* Right Wing (Cols 8-12): Compact Official Game Pass so it stays low and neat */}
            <div className="animate-fade-up delay-200 mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="relative rounded-3xl border-2 border-white/40 bg-[#091D54]/55 p-3.5 shadow-2xl backdrop-blur-md sm:p-4">
                {/* Decorative Ticket Cutout Notches */}
                <div className="pointer-events-none absolute top-[54%] -left-2.5 h-5 w-5 -translate-y-1/2 rounded-full bg-[#0D266B]" />
                <div className="pointer-events-none absolute top-[54%] -right-2.5 h-5 w-5 -translate-y-1/2 rounded-full bg-[#0D266B]" />

                {/* Ticket Top Header */}
                <div className="mb-2.5 flex items-center justify-between border-b border-dashed border-white/35 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-widest text-[#FCF0C4] uppercase sm:text-[11px]">
                    <Star className="h-3 w-3 fill-[#FCF0C4]" />
                    Official Game Pass
                  </span>
                  <span className="rounded-full bg-[#D3EED8]/25 px-2.5 py-0.5 text-[10px] font-extrabold text-[#D3EED8] uppercase">
                    Pastel Paradise
                  </span>
                </div>

                {/* Date & Time Cards */}
                <div className="mb-2.5 grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 text-left shadow-md">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#CBE4F9]">
                      <Calendar className="h-4 w-4 text-[#2563EB]" />
                    </div>
                    <div>
                      <p className="text-[9px] font-extrabold tracking-wider text-[#0D266B]/55 uppercase">
                        Date
                      </p>
                      <p className="text-xs font-black text-[#0D266B] sm:text-sm">Dec 12, 2026</p>
                      <p className="text-[10px] font-bold text-[#3888E8]">Saturday</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 text-left shadow-md">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#FADAD1]">
                      <Clock className="h-4 w-4 text-[#D96B43]" />
                    </div>
                    <div>
                      <p className="text-[9px] font-extrabold tracking-wider text-[#0D266B]/55 uppercase">
                        Kickoff
                      </p>
                      <p className="text-xs font-black text-[#0D266B] sm:text-sm">1:00 PM</p>
                      <p className="text-[10px] font-bold text-[#D96B43]">Onwards</p>
                    </div>
                  </div>
                </div>

                {/* Compact Stadium Scoreboard Countdown */}
                <div className="rounded-xl border border-white/15 bg-[#091D54]/75 px-3 py-2.5 text-center shadow-inner">
                  <p className="mb-1.5 text-[9px] font-extrabold tracking-widest text-[#CBE4F9] uppercase">
                    Countdown to Kickoff
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      {
                        label: 'Days',
                        value: timeLeft.days,
                        accent: 'border-[#CBE4F9]/40 bg-[#CBE4F9]/15 text-[#CBE4F9]'
                      },
                      {
                        label: 'Hours',
                        value: timeLeft.hours,
                        accent: 'border-[#D3EED8]/40 bg-[#D3EED8]/15 text-[#D3EED8]'
                      },
                      {
                        label: 'Mins',
                        value: timeLeft.minutes,
                        accent: 'border-[#FADAD1]/40 bg-[#FADAD1]/15 text-[#FADAD1]'
                      },
                      {
                        label: 'Secs',
                        value: timeLeft.seconds,
                        accent: 'border-[#FCF0C4]/40 bg-[#FCF0C4]/15 text-[#FCF0C4]'
                      }
                    ].map((unit) => (
                      <div key={unit.label} className={`rounded-lg border py-1.5 ${unit.accent}`}>
                        <p className="font-fredoka text-lg font-bold text-white sm:text-2xl">
                          {String(unit.value).padStart(2, '0')}
                        </p>
                        <p className="text-[9px] font-extrabold tracking-wider uppercase">
                          {unit.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-5 flex justify-center">
            <a
              href="#whats-in-store"
              aria-label="Scroll to invitation details"
              className="flex h-9 w-9 animate-bounce items-center justify-center rounded-full border-2 border-white/40 bg-[#091D54]/45 text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              <ChevronDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Bottom Scalloped Cloud Edge into Next Section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-full sm:h-10"
            preserveAspectRatio="none"
          >
            <path
              d="M0 24C120 48 240 0 360 24C480 48 600 0 720 24C840 48 960 0 1080 24C1200 48 1320 0 1440 24V48H0V24Z"
              fill="#E5F6E8"
            />
          </svg>
        </div>
      </section>

      {/* WHAT TO EXPECT SECTION */}
      <section
        id="whats-in-store"
        className="relative overflow-hidden bg-gradient-to-b from-[#E5F6E8] via-[#EFF9F0] to-[#F5FBF3] px-4 py-20"
      >
        <PastelSportsPattern opacity={0.14} />

        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FCF0C4] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#9C6514] uppercase shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#E89B4C]" />
              Game Plan
            </span>
            <h2 className="font-fredoka text-3xl font-bold text-[#0D266B] sm:text-5xl">
              A Day Full of Joy & Play
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Card 1 */}
            <div className="sticker-shadow-blue rounded-[2rem] border-2 border-[#CBE4F9] bg-white p-7 text-center transition-transform hover:-translate-y-1.5">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CBE4F9] text-[#2563EB] shadow-inner">
                <Heart className="h-7 w-7 fill-[#2563EB]/20" />
              </div>
              <h3 className="font-fredoka mb-2 text-xl font-bold text-[#0D266B]">
                Dedication Blessing
              </h3>
              <p className="text-sm leading-relaxed text-[#0D266B]/75">
                A sacred blessing as Levi is dedicated to the Lord surrounded by family and godparents.
              </p>
            </div>

            {/* Card 2 */}
            <div className="sticker-shadow-peach rounded-[2rem] border-2 border-[#FADAD1] bg-white p-7 text-center transition-transform hover:-translate-y-1.5">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FADAD1] text-[#D96B43] shadow-inner">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="font-fredoka mb-2 text-xl font-bold text-[#0D266B]">
                All-Star Playtime
              </h3>
              <p className="text-sm leading-relaxed text-[#0D266B]/75">
                Sports-themed games, photo booths, and cheerful play moments for little rookies and adults alike.
              </p>
            </div>

            {/* Card 3 */}
            <div className="sticker-shadow-mint rounded-[2rem] border-2 border-[#D3EED8] bg-white p-7 text-center transition-transform hover:-translate-y-1.5">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D3EED8] text-[#2E8540] shadow-inner">
                <Cake className="h-7 w-7" />
              </div>
              <h3 className="font-fredoka mb-2 text-xl font-bold text-[#0D266B]">
                Victory Treats
              </h3>
              <p className="text-sm leading-relaxed text-[#0D266B]/75">
                Hearty meals, Levi’s first birthday cake smash, and sweet take-home party favors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEVI'S FIRST YEAR MILESTONE CAROUSEL GALLERY */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5FBF3] via-[#EEF7FC] to-[#F5FBF3] px-4 py-20">
        <PastelSportsPattern opacity={0.12} />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#CBE4F9] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#2563EB] uppercase shadow-sm">
              <Star className="h-3.5 w-3.5 fill-[#2563EB]" />
              Rookie Season Highlights
            </span>
            <h2 className="font-fredoka mb-3 text-3xl font-bold text-[#0D266B] sm:text-5xl">
              12 Months of Little Wins
            </h2>
            <p className="mx-auto max-w-xl text-sm font-medium text-[#0D266B]/75 sm:text-base">
              Starting with where we are now, swipe through Levi’s rookie year scrapbook!
            </p>
          </div>

          {/* Carousel Wrapper with Left & Right Arrows */}
          <div className="relative flex items-center">
            <button
              type="button"
              onClick={() => scrollGallery('left')}
              aria-label="Scroll gallery left"
              className="absolute -left-2 z-20 hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#CBE4F9] bg-white text-[#0D266B] shadow-xl transition-all hover:scale-110 hover:bg-[#0D266B] hover:text-white active:scale-95 sm:flex lg:-left-5"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Horizontal Snap Track */}
            <div
              ref={galleryRef}
              onScroll={handleGalleryScroll}
              className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 py-5"
            >
              {LEVI_MILESTONES.map((item, idx) => (
                <button
                  key={item.monthNumber}
                  type="button"
                  onClick={() => setSelectedMonthIndex(idx)}
                  className="group flex w-[80%] flex-shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] border-4 border-white bg-white p-3 text-left shadow-[0_12px_28px_-8px_rgba(13,38,107,0.14)] transition-all duration-300 hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl focus:ring-4 focus:ring-[#3888E8]/30 focus:outline-none sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
                >
                  {/* Polaroid Photo Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EAF6E5]">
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
                      className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-black tracking-wide shadow-sm"
                      style={{
                        backgroundColor: item.accentBg,
                        color: item.badgeColor
                      }}
                    >
                      {item.monthLabel}
                    </div>

                    {/* Hover Prompt */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D266B]/75 via-[#0D266B]/20 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-white">
                        Tap to view memory →
                      </span>
                    </div>
                  </div>

                  {/* Polaroid Caption Footer */}
                  <div className="flex flex-1 flex-col justify-between px-1.5 pt-3.5 pb-1">
                    <div>
                      <p className="mb-0.5 text-[11px] font-extrabold tracking-wider text-[#0D266B]/50 uppercase">
                        {item.dateLabel}
                      </p>
                      <h3 className="font-fredoka text-lg leading-snug font-bold text-[#0D266B]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollGallery('right')}
              aria-label="Scroll gallery right"
              className="absolute -right-2 z-20 hidden h-12 w-12 items-center justify-center rounded-full border-2 border-[#CBE4F9] bg-white text-[#0D266B] shadow-xl transition-all hover:scale-110 hover:bg-[#0D266B] hover:text-white active:scale-95 sm:flex lg:-right-5"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Navigation Bar */}
          <div className="mt-5 flex items-center justify-center gap-4">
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
                      ? 'w-7 bg-[#3888E8]'
                      : 'w-2.5 bg-[#0D266B]/20 hover:bg-[#0D266B]/45'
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

        {/* LIGHTBOX MODAL */}
        {activeMilestone && selectedMonthIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091D54]/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedMonthIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMilestone.monthLabel} Milestone`}
          >
            <div
              className="cream-card relative w-full max-w-2xl overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMonthIndex(null)}
                aria-label="Close gallery modal"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0D266B] shadow-lg transition hover:scale-105"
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

                    <h3 className="font-fredoka mb-3 text-2xl font-bold text-[#0D266B] sm:text-3xl">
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
                      {selectedMonthIndex + 1} / {LEVI_MILESTONES.length}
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

      {/* DRESS CODE SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5FBF3] to-[#FFF9F2] px-4 py-20">
        <PastelSportsPattern opacity={0.12} />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FADAD1] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#B84A2E] uppercase shadow-sm">
              Team Colors
            </span>
            <h2 className="font-fredoka mb-2 text-3xl font-bold text-[#0D266B] sm:text-5xl">
              Dress Code: Pastel Paradise
            </h2>
            <p className="mx-auto max-w-xl text-sm font-medium text-[#0D266B]/75 sm:text-base">
              Suit up in soft pastel shades—think sky blues, minty greens, peachy pinks, and buttery yellows!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { name: 'Pastel Blue', hex: '#CBE4F9', desc: 'Soft sky', shadow: 'sticker-shadow-blue' },
              { name: 'Soft Mint', hex: '#D3EED8', desc: 'Fresh & cool', shadow: 'sticker-shadow-mint' },
              { name: 'Peach Blush', hex: '#FADAD1', desc: 'Sweet & warm', shadow: 'sticker-shadow-peach' },
              { name: 'Butter Cream', hex: '#FCF0C4', desc: 'Sunny & bright', shadow: 'sticker-shadow-butter' }
            ].map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => handleCopySwatch(swatch.hex)}
                className={`${swatch.shadow} group rounded-[1.75rem] border-2 border-white bg-white p-3.5 text-center transition-transform hover:-translate-y-1.5`}
              >
                <div
                  className="relative mx-auto mb-3 flex h-28 w-full items-end justify-center rounded-2xl border-2 border-white/80 p-2 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0D266B] opacity-0 transition-opacity group-hover:opacity-100">
                    {copiedSwatch === swatch.hex ? 'Copied!' : swatch.hex}
                  </span>
                </div>
                <p className="font-fredoka text-base font-bold text-[#0D266B]">{swatch.name}</p>
                <p className="text-xs font-semibold text-[#0D266B]/60">{swatch.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fill="#E2F4EA" />

      {/* LOCATION SECTION */}
      <section id="venue-section" className="bg-gradient-to-b from-[#E2F4EA] to-[#D8EFE5] px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#2563EB] uppercase shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-[#3888E8]" />
              Stadium & Arena
            </span>
            <h2 className="font-fredoka text-3xl font-bold text-[#0D266B] sm:text-5xl">
              Where We’ll Celebrate
            </h2>
            <p className="mt-3 text-base font-medium text-[#0D266B]/75">
              Join us at this special spot as we mark Levi’s milestone together!
            </p>
          </div>

          <div className="sticker-shadow-blue mb-8 rounded-[2rem] border-2 border-white bg-white/95 p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="mb-2 inline-block rounded-full bg-[#CBE4F9] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#2563EB] uppercase">
                  Celebration Venue
                </span>
                <h3 className="font-fredoka mb-1 text-2xl font-bold text-[#0D266B] sm:text-3xl">
                  Kenny Rogers Roasters
                </h3>
                <p className="text-base font-bold text-[#0D266B]">Pasig Shaw Branch</p>
                <p className="mt-1 text-sm text-[#0D266B]/70">
                  Shaw Boulevard, Pasig City, Metro Manila
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D266B] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0D266B]/15 bg-[#F5FBF3] px-5 py-3.5 text-sm font-extrabold text-[#0D266B] transition hover:bg-[#CBE4F9]/40"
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

          {/* Venue Photo and Map Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <img
                src="/assets/location.png"
                alt="Kenny Rogers Roasters Pasig Shaw Branch"
                className="h-full min-h-[280px] w-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/assets/hero-bg.jpg';
                }}
              />
            </div>

            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <iframe
                title="Kenny Rogers Roasters Pasig Shaw Map"
                src="https://maps.google.com/maps?q=Kenny+Rogers+Roasters+Shaw+Blvd+Pasig&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#F5FBF3" />

      {/* SPECIAL NOTE & MESSAGE FOR LEVI */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5FBF3] via-[#F2F9EF] to-[#EAF6E5] px-4 py-20">
        <PastelSportsPattern opacity={0.12} />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* LEFT: Special Note */}
            <div className="cream-card sticker-shadow-butter flex flex-col justify-between rounded-[2rem] border-2 border-[#FCF0C4] p-8 sm:p-10">
              <div>
                {isGodparent && (
                  <div className="mb-6 flex justify-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#CBE4F9] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#0D266B] uppercase shadow-sm">
                      <Award className="h-4 w-4 text-[#2563EB]" />
                      <span>
                        Godparent Honor: {godparentTitle} {guestName}
                      </span>
                    </div>
                  </div>
                )}

                <h3 className="font-fredoka mb-5 text-center text-2xl font-bold text-[#0D266B] sm:text-3xl">
                  A Special Note
                </h3>

                {isGodparent && (
                  <p className="mb-5 rounded-2xl bg-[#FADAD1]/45 p-4 text-center text-sm leading-relaxed font-semibold text-[#8E3524] sm:text-base">
                    Dearest {godparentTitle} {guestName}, thank you for accepting the special honor of guiding and praying for Levi as he grows in faith and love.
                  </p>
                )}

                <p className="mb-5 text-center text-sm leading-relaxed text-[#0D266B] sm:text-base">
                  Your presence, prayers, and warm wishes are the greatest gifts Levi could ever receive as he celebrates his first year and his dedication to the Lord. We have reserved{' '}
                  <span className="rounded-lg bg-[#FCF0C4] px-2 py-0.5 font-extrabold text-[#8A5A00]">
                    {reservedSeats === 1 ? '1 seat' : `${reservedSeats} seats`}
                  </span>{' '}
                  especially for you!
                </p>

                <p className="mb-7 text-center text-xs leading-relaxed text-[#0D266B]/80 sm:text-sm">
                  Thank you for being part of this joyful milestone in his life. We can’t wait to celebrate with you!
                </p>
              </div>

              <div className="rounded-2xl border-l-4 border-[#E89B4C] bg-white/90 px-5 py-4 shadow-sm">
                <p className="mb-2 text-xs italic leading-relaxed text-[#0D266B]/85 sm:text-sm">
                  "Surely the Lord GOD will do nothing, but he revealeth his secret unto his servants the prophets."
                </p>
                <p className="text-right text-[11px] font-extrabold text-[#8E3524]">— Amos 3:7</p>
              </div>
            </div>

            {/* RIGHT: Message for Levi */}
            <div className="flex flex-col justify-between">
              <div className="mb-6 text-center">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FADAD1] px-4 py-1.5 text-xs font-extrabold tracking-wider text-[#8E3524] uppercase shadow-sm">
                  Birthday & Dedication Wishes
                </span>
                <h2 className="font-fredoka mb-2 text-2xl font-bold text-[#0D266B] sm:text-4xl">
                  Send a Wish to Levi
                </h2>
                <p className="mx-auto max-w-md text-xs font-medium text-[#0D266B]/75 sm:text-sm">
                  Leave a prayer, blessing, or sweet birthday note for Levi’s keepsake wall!
                </p>
              </div>

              {/* Wish Submission Card */}
              <form
                onSubmit={handleWishSubmit}
                className="cream-card sticker-shadow-peach rounded-[2rem] border-2 border-[#FADAD1] p-6 sm:p-8"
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
                        {godparentTitle}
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
                    className="w-full rounded-2xl border-2 border-[#0D266B]/10 bg-white px-4 py-3 text-sm font-bold text-[#0D266B] placeholder-[#0D266B]/40 transition focus:border-[#3888E8] focus:outline-none"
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
                    rows={4}
                    required
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write a birthday wish, prayer, or advice for our little MVP..."
                    className="w-full resize-none rounded-2xl border-2 border-[#0D266B]/10 bg-white px-4 py-3 text-sm font-medium text-[#0D266B] placeholder-[#0D266B]/40 transition focus:border-[#3888E8] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {wishSubmitted ? (
                    <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#2E8540]">
                      <Check className="h-4 w-4" />
                      Posted to Levi’s celebration wall!
                    </p>
                  ) : (
                    <p className="text-xs font-semibold text-[#0D266B]/60">
                      Appears on the celebration wall below.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingWish}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#0D266B] px-6 py-3 text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmittingWish ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Posted Messages Grid */}
          <div className="mt-16">
            <div className="mb-8 text-center">
              <h3 className="font-fredoka text-2xl font-bold text-[#0D266B] sm:text-4xl">
                Celebration Wall
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#0D266B]/65 sm:text-sm">
                Messages from Levi’s cheering squad
              </p>
            </div>

            {wishes.length === 0 ? (
              <div className="mx-auto max-w-md rounded-3xl border-2 border-dashed border-[#0D266B]/15 bg-white/70 p-8 text-center">
                <p className="font-fredoka text-lg font-bold text-[#0D266B]">
                  Be the first to cheer for Levi!
                </p>
                <p className="mt-1 text-xs text-[#0D266B]/65">
                  Write a birthday wish above to pin the very first note.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {wishes.map((wish) => (
                  <div
                    key={wish.id}
                    className="flex flex-col justify-between rounded-[1.75rem] border-2 border-white bg-white p-6 shadow-[0_10px_25px_-8px_rgba(13,38,107,0.1)] transition-transform hover:-translate-y-1"
                  >
                    <p className="mb-5 text-sm leading-relaxed font-medium text-[#0D266B]/85 sm:text-base">
                      "{wish.message}"
                    </p>

                    <div className="flex items-center justify-between border-t border-[#0D266B]/10 pt-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-black text-[#0D266B] shadow-inner"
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
                        {formatWishDate(wish.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER WITH BACKGROUND IMAGE (/assets/footer.*) */}
      <footer className="relative flex min-h-[430px] flex-col justify-end overflow-hidden border-t-2 border-[#D3EED8] px-4 pt-48 pb-10 text-center sm:min-h-[540px] sm:pt-64 sm:pb-12 lg:min-h-[640px] lg:pb-16">
        <img
          src="/assets/footer.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            if (!img.dataset.triedPng) {
              img.dataset.triedPng = 'true';
              img.src = '/assets/footer.png';
            } else if (!img.dataset.triedUpperJpg) {
              img.dataset.triedUpperJpg = 'true';
              img.src = '/assets/footer.JPG';
            } else {
              img.style.display = 'none';
            }
          }}
        />
        {/* Clear upper/middle area for the family's faces, darker gradient at the bottom for crisp text */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#091D54]/25 via-[#091D54]/20 to-[#091D54]/90" />

        <div className="relative z-10 mx-auto max-w-xl">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/35 bg-[#FCF0C4]/25 text-[#FCF0C4] shadow-md backdrop-blur-md">
            <Trophy className="h-5 w-5" />
          </div>
          <p className="hero-title-glow font-fredoka mb-1.5 text-2xl font-bold text-white sm:text-4xl">
            See you at the celebration!
          </p>
          <p className="mb-0.5 text-xs font-semibold text-white/95 drop-shadow sm:text-base">
            With love and gratitude,
          </p>
          <p className="hero-title-glow font-fraunces bg-gradient-to-r from-[#FCF0C4] via-[#FADAD1] to-[#CBE4F9] bg-clip-text text-2xl font-black text-transparent sm:text-4xl">
            The Llames Family
          </p>
        </div>
      </footer>
    </div>
  );
}