import React, { useState, useRef } from 'react';
import {
  Calendar,
  Clock,
  Navigation,
  ExternalLink,
  CalendarPlus,
  Copy,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  Trophy,
  Cake,
  Heart,
  MapPin
} from 'lucide-react';
import {
  GuestWish,
  ITEM_BOXES,
  InviteType,
  ItemBoxData,
  LEVI_MILESTONES
} from './invitationData';

interface ItemDrawerProps {
  open: boolean;
  onClose: () => void;
  activeBox: ItemBoxData;
  onSelectBox: (box: ItemBoxData) => void;
  guestName: string;
  inviteType: InviteType;
  isGodparent: boolean;
  godparentTitle: string;
  reservedSeats: number;
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  onOpenMilestone: (index: number) => void;
  senderInput: string;
  setSenderInput: (v: string) => void;
  messageInput: string;
  setMessageInput: (v: string) => void;
  wishSubmitted: boolean;
  isSubmittingWish: boolean;
  onWishSubmit: (e: React.FormEvent) => void;
  wishes: GuestWish[];
}

export function ItemDrawer({
  open,
  onClose,
  activeBox,
  onSelectBox,
  guestName,
  isGodparent,
  godparentTitle,
  reservedSeats,
  timeLeft,
  onOpenMilestone,
  senderInput,
  setSenderInput,
  messageInput,
  setMessageInput,
  wishSubmitted,
  isSubmittingWish,
  onWishSubmit,
  wishes
}: ItemDrawerProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedSwatch, setCopiedSwatch] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  if (!open) return null;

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

  const scrollGallery = (dir: 'left' | 'right') => {
    const c = galleryRef.current;
    if (!c) return;
    const w = c.firstElementChild ? (c.firstElementChild as HTMLElement).offsetWidth + 14 : 220;
    c.scrollBy({ left: dir === 'left' ? -w : w, behavior: 'smooth' });
  };

  const handleGalleryScroll = () => {
    const c = galleryRef.current;
    if (!c || !c.firstElementChild) return;
    const w = (c.firstElementChild as HTMLElement).offsetWidth + 14;
    setActiveSlideIndex(
      Math.min(LEVI_MILESTONES.length - 1, Math.max(0, Math.round(c.scrollLeft / w)))
    );
  };

  const scrollToSlide = (idx: number) => {
    const c = galleryRef.current;
    if (!c || !c.firstElementChild) return;
    const w = (c.firstElementChild as HTMLElement).offsetWidth + 14;
    c.scrollTo({ left: idx * w, behavior: 'smooth' });
    setActiveSlideIndex(idx);
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-[#091D54]/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[76dvh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border-4 border-white bg-white p-4 shadow-2xl select-text sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[#0D266B]/10 pb-2.5">
          <div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase"
              style={{ backgroundColor: activeBox.badgeBg, color: activeBox.badgeColor }}
            >
              {activeBox.code}
            </span>
            <h2 className="font-fredoka mt-1 text-xl font-bold text-[#0D266B] sm:text-2xl">
              {activeBox.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to track"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5FBF3] text-[#0D266B] shadow-sm"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* STARTING LINE */}
        {activeBox.id === 'start' && (
          <div>
            <p className="font-fredoka text-2xl font-bold text-[#0D266B]">
              Hi{isGodparent ? `, ${godparentTitle}` : ''}{' '}
              <span className="text-[#2563EB]">{guestName}</span>!
            </p>
            <p className="mt-1 text-sm text-[#0D266B]/80">
              Join us as we celebrate <strong>Levi Amsthrven</strong> turning ONE and his Dedication!
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#CBE4F9] bg-[#F4F9FE] p-3">
                <Calendar className="h-5 w-5 text-[#2563EB]" />
                <div>
                  <p className="text-[10px] font-extrabold text-[#0D266B]/60 uppercase">Date</p>
                  <p className="text-sm font-black text-[#0D266B]">Dec 12, 2026</p>
                  <p className="text-xs font-bold text-[#3888E8]">Saturday</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#FADAD1] bg-[#FFF7F5] p-3">
                <Clock className="h-5 w-5 text-[#D96B43]" />
                <div>
                  <p className="text-[10px] font-extrabold text-[#0D266B]/60 uppercase">Kickoff</p>
                  <p className="text-sm font-black text-[#0D266B]">1:00 PM</p>
                  <p className="text-xs font-bold text-[#D96B43]">Onwards</p>
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-2xl bg-[#091D54] p-3 text-center text-white">
              <p className="mb-1.5 text-[10px] font-extrabold tracking-widest text-[#CBE4F9] uppercase">
                Countdown to Kickoff
              </p>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'Days', val: timeLeft.days },
                  { label: 'Hours', val: timeLeft.hours },
                  { label: 'Mins', val: timeLeft.minutes },
                  { label: 'Secs', val: timeLeft.seconds }
                ].map((u) => (
                  <div key={u.label} className="rounded-xl bg-white/10 py-1.5">
                    <p className="font-fredoka text-lg font-bold">
                      {String(u.val).padStart(2, '0')}
                    </p>
                    <p className="text-[10px] font-bold uppercase">{u.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-2">
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FCF0C4] px-4 py-2.5 text-xs font-black text-[#0D266B]"
              >
                <CalendarPlus className="h-4 w-4 text-[#C77324]" />
                <span>Add to Calendar</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onSelectBox(ITEM_BOXES[4])}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0D266B] px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <MapPin className="h-4 w-4 text-[#CBE4F9]" />
                <span>Venue & Map</span>
              </button>
            </div>
          </div>
        )}

        {/* GAME PLAN */}
        {activeBox.id === 'gameplan' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border-2 border-[#CBE4F9] bg-[#F4F9FE] p-4 text-center">
              <Heart className="mx-auto mb-2 h-6 w-6 text-[#2563EB]" />
              <h3 className="font-fredoka font-bold text-[#0D266B]">Dedication Blessing</h3>
              <p className="mt-1 text-xs text-[#0D266B]/75">
                A sacred blessing as Levi is dedicated to the Lord surrounded by family and godparents.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#FADAD1] bg-[#FFF7F5] p-4 text-center">
              <Trophy className="mx-auto mb-2 h-6 w-6 text-[#D96B43]" />
              <h3 className="font-fredoka font-bold text-[#0D266B]">All-Star Playtime</h3>
              <p className="mt-1 text-xs text-[#0D266B]/75">
                Sports-themed games, photo booths, and cheerful play moments for little rookies and adults alike.
              </p>
            </div>
            <div className="rounded-2xl border-2 border-[#D3EED8] bg-[#F2FBF4] p-4 text-center">
              <Cake className="mx-auto mb-2 h-6 w-6 text-[#2E8540]" />
              <h3 className="font-fredoka font-bold text-[#0D266B]">Victory Treats</h3>
              <p className="mt-1 text-xs text-[#0D266B]/75">
                Hearty meals, Levi’s first birthday cake smash, and sweet take-home party favors.
              </p>
            </div>
          </div>
        )}

        {/* 12 MONTHS CAROUSEL */}
        {activeBox.id === 'milestones' && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-[#0D266B]/75">
                Tap any month to open full memory card:
              </p>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollGallery('left')}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0D266B]/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGallery('right')}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0D266B]/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={galleryRef}
              onScroll={handleGalleryScroll}
              className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto py-1"
            >
              {LEVI_MILESTONES.map((item, idx) => (
                <button
                  key={item.monthNumber}
                  type="button"
                  onClick={() => onOpenMilestone(idx)}
                  className="w-[65%] flex-shrink-0 snap-start rounded-2xl border-2 border-[#CBE4F9] bg-[#F8FAFC] p-2 text-left sm:w-[38%]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EAF6E5]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/assets/hero-bg.jpg';
                      }}
                    />
                    <span
                      className="absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[10px] font-black"
                      style={{ backgroundColor: item.accentBg, color: item.badgeColor }}
                    >
                      {item.monthLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] font-bold text-[#0D266B]/55 uppercase">
                    {item.dateLabel}
                  </p>
                  <p className="font-fredoka truncate text-sm font-bold text-[#0D266B]">
                    {item.title}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-2 flex justify-center gap-1">
              {LEVI_MILESTONES.map((m, idx) => (
                <button
                  key={m.monthNumber}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full ${
                    activeSlideIndex === idx ? 'w-5 bg-[#3888E8]' : 'w-2 bg-[#0D266B]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* DRESS CODE */}
        {activeBox.id === 'dresscode' && (
          <div>
            <p className="mb-3 text-xs font-semibold text-[#0D266B]/75">
              Suit up in soft pastel shades—tap a swatch to copy hex:
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { name: 'Pastel Blue', hex: '#CBE4F9', desc: 'Soft sky' },
                { name: 'Soft Mint', hex: '#D3EED8', desc: 'Fresh & cool' },
                { name: 'Peach Blush', hex: '#FADAD1', desc: 'Sweet & warm' },
                { name: 'Butter Cream', hex: '#FCF0C4', desc: 'Sunny & bright' }
              ].map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => handleCopySwatch(s.hex)}
                  className="rounded-2xl border border-[#0D266B]/10 bg-[#F8FAFC] p-2.5 text-center"
                >
                  <div
                    className="mx-auto mb-2 flex h-16 w-full items-end justify-center rounded-xl p-1.5"
                    style={{ backgroundColor: s.hex }}
                  >
                    <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-extrabold">
                      {copiedSwatch === s.hex ? 'Copied!' : s.hex}
                    </span>
                  </div>
                  <p className="font-fredoka text-sm font-bold">{s.name}</p>
                  <p className="text-[11px] text-[#0D266B]/60">{s.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* VENUE & MAP */}
        {activeBox.id === 'venue' && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold text-[#0D266B]">Kenny Rogers Roasters • Pasig Shaw Branch</p>
                <p className="text-xs text-[#0D266B]/70">{venueAddress}</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D266B] px-3.5 py-2 text-xs font-extrabold text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1 rounded-full border border-[#0D266B]/20 px-3 py-2 text-xs font-extrabold"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E8540]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <img
                src="/assets/location.png"
                alt="Kenny Rogers Roasters Pasig Shaw"
                className="h-44 w-full rounded-2xl object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/assets/hero-bg.jpg';
                }}
              />
              <iframe
                title="Kenny Rogers Roasters Pasig Shaw Map"
                src="https://maps.google.com/maps?q=Kenny+Rogers+Roasters+Shaw+Blvd+Pasig&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-44 w-full rounded-2xl border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        )}

        {/* FINISH LINE: NOTE, WISHES FORM, WALL & FAMILY FOOTER */}
        {activeBox.id === 'finish' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#FCF0C4] bg-[#FFFDF8] p-3.5">
              {isGodparent && (
                <p className="mb-1.5 text-xs font-extrabold text-[#8E3524]">
                  Dearest {godparentTitle} {guestName}, thank you for accepting the special honor of guiding and praying for Levi as he grows in faith and love.
                </p>
              )}
              <p className="text-xs leading-relaxed text-[#0D266B]">
                We have reserved{' '}
                <span className="rounded bg-[#FCF0C4] px-1.5 py-0.5 font-extrabold">
                  {reservedSeats === 1 ? '1 seat' : `${reservedSeats} seats`}
                </span>{' '}
                especially for you!
              </p>
              <p className="mt-2 border-l-2 border-[#E89B4C] pl-2.5 text-[11px] italic text-[#0D266B]/80">
                "Surely the Lord GOD will do nothing, but he revealeth his secret unto his servants the prophets." — Amos 3:7
              </p>
            </div>

            <form
              onSubmit={onWishSubmit}
              className="rounded-2xl border border-[#FADAD1] bg-[#FFF8F6] p-3.5"
            >
              <h3 className="font-fredoka mb-2 text-base font-bold">Send a Wish to Levi</h3>
              <input
                type="text"
                value={senderInput}
                onChange={(e) => setSenderInput(e.target.value)}
                placeholder="Your Name"
                className="mb-2 w-full rounded-xl border border-[#0D266B]/15 bg-white px-3 py-2 text-xs font-bold"
              />
              <textarea
                rows={3}
                required
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Write a birthday wish, prayer, or advice for Levi..."
                className="mb-2 w-full resize-none rounded-xl border border-[#0D266B]/15 bg-white px-3 py-2 text-xs"
              />
              <div className="flex items-center justify-between">
                {wishSubmitted ? (
                  <span className="text-xs font-extrabold text-[#2E8540]">Posted!</span>
                ) : (
                  <span className="text-[11px] text-[#0D266B]/60">Celebration Wall</span>
                )}
                <button
                  type="submit"
                  disabled={isSubmittingWish}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D266B] px-4 py-2 text-xs font-extrabold text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                  {isSubmittingWish ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>

            <div className="space-y-2">
              {wishes.map((w) => (
                <div key={w.id} className="rounded-xl border border-[#0D266B]/10 bg-[#F8FAFC] p-3">
                  <p className="text-xs text-[#0D266B]/85">"{w.message}"</p>
                  <p className="mt-1 text-[11px] font-extrabold text-[#0D266B]">
                    — {w.senderName} ({w.roleLabel})
                  </p>
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl p-4 text-center text-white">
              <img
                src="/assets/footer.jpg"
                alt="The Llames Family"
                className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#091D54]/30 to-[#091D54]/90" />
              <div className="relative z-10 pt-14">
                <p className="font-fredoka text-base font-bold">See you at the celebration!</p>
                <p className="font-fraunces text-lg font-black text-[#FCF0C4]">
                  The Llames Family
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}