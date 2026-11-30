import React, { useState } from 'react';
import { Mail, Heart, ArrowRight, Copy, Check, Users } from 'lucide-react';

type InviteType = 'regular' | 'ninong' | 'ninang';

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

export default function LandingPage() {
  const [guestName, setGuestName] = useState('');
  const [inviteType, setInviteType] = useState<InviteType>('regular');
  const [seats, setSeats] = useState<number>(1);
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const link = buildInviteUrl('envelope', guestName, inviteType, seats);
    setGeneratedLink(link);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#E6F6E2] via-[#EAF7E6] to-[#DCF0E8] text-[#0D266B]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap');

        .font-fraunces { font-family: 'Fraunces', Georgia, serif; }
        .font-fredoka { font-family: 'Fredoka', sans-serif; }
        .title-3d-blue {
          font-family: 'Fredoka', sans-serif;
          color: #3888E8;
          text-shadow:
            0 2px 0 #1759AD,
            0 4px 0 #11458A,
            0 8px 18px rgba(13, 38, 107, 0.22);
        }
        .floating-shapes {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
      `}</style>

      {/* Decorative floating elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="floating-shapes absolute top-20 left-10 h-32 w-32 rounded-full bg-[#CBE4F9]/30 blur-3xl" />
        <div
          className="floating-shapes absolute bottom-32 right-10 h-40 w-40 rounded-full bg-[#FADAD1]/25 blur-3xl"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="floating-shapes absolute top-1/2 left-1/3 h-24 w-24 rounded-full bg-[#D3EED8]/20 blur-2xl"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="mx-auto w-full max-w-md text-center">


          {/* Main Heading */}
          <h1 className="title-3d-blue mb-2 text-5xl font-bold uppercase tracking-wider sm:text-6xl">
            Create
          </h1>
          <p className="mb-6 text-xl font-bold text-[#0D266B] sm:text-2xl">
            Personalized <span className="text-[#E89B4C]">Invitations</span>
          </p>

          {/* Descriptive Text */}
          <div className="mb-8 space-y-2">
            <p className="text-sm font-medium text-[#0D266B]/75">
              For Levi's 1st Birthday & Christening
            </p>
            <p className="text-xs text-[#0D266B]/60">
              Enter each guest's name and reserved seat count to generate their link
            </p>
          </div>

          {/* Input Card */}
          {!generatedLink ? (
            <form onSubmit={handleGenerateLink} className="space-y-5">
              {/* Invitation Type Selection */}
              <div className="rounded-2xl border-2 border-[#3888E8]/20 bg-white/80 px-6 py-5 shadow-lg backdrop-blur-sm">
                <label className="mb-4 block text-xs font-bold uppercase tracking-wide text-[#0D266B]/70">
                  Who is this for?
                </label>
                <div className="space-y-2.5">
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#3888E8]/5">
                    <input
                      type="radio"
                      name="inviteType"
                      value="regular"
                      checked={inviteType === 'regular'}
                      onChange={(e) => setInviteType(e.target.value as InviteType)}
                      className="h-4 w-4 cursor-pointer text-[#3888E8]"
                    />
                    <span className="font-semibold text-[#0D266B]">Regular Guest</span>
                    <span className="text-xs text-[#0D266B]/60">(Friend or Family)</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#E89B4C]/5">
                    <input
                      type="radio"
                      name="inviteType"
                      value="ninong"
                      checked={inviteType === 'ninong'}
                      onChange={(e) => setInviteType(e.target.value as InviteType)}
                      className="h-4 w-4 cursor-pointer text-[#E89B4C]"
                    />
                    <span className="font-semibold text-[#0D266B]">Ninong</span>
                    <span className="text-xs text-[#0D266B]/60">(Godfather)</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#D4A84F]/5">
                    <input
                      type="radio"
                      name="inviteType"
                      value="ninang"
                      checked={inviteType === 'ninang'}
                      onChange={(e) => setInviteType(e.target.value as InviteType)}
                      className="h-4 w-4 cursor-pointer text-[#D4A84F]"
                    />
                    <span className="font-semibold text-[#0D266B]">Ninang</span>
                    <span className="text-xs text-[#0D266B]/60">(Godmother)</span>
                  </label>
                </div>
              </div>

              {/* Reserved Seat Selector */}
              <div className="rounded-2xl border-2 border-[#3888E8]/20 bg-white/80 px-6 py-5 shadow-lg backdrop-blur-sm">
                <label className="mb-3 flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0D266B]/70">
                  <span>Reserved Seats</span>
                </label>

                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setSeats(count)}
                      className={`rounded-xl py-2.5 text-sm font-extrabold transition-all ${ seats === count ? 'scale-105 bg-[#3888E8] text-white shadow-md' : 'bg-[#EAF6E5] text-[#0D266B] hover:bg-[#CBE4F9]' }`} > {count} </button> ))} </div>  <p className="mt-2.5 text-xs font-bold text-[#8E3524]"> {seats === 1 ? '1-Seater Reserved' : `${seats}-Seater Reserved (${seats} Seats)`} </p> </div>  {/* Guest Name Input */} <div className="rounded-2xl border-2 border-[#3888E8]/20 bg-white/80 px-6 py-4 shadow-lg backdrop-blur-sm"> <label htmlFor="guestName" className="mb-3 block text-xs font-bold uppercase tracking-wide text-[#0D266B]/70" > Guest's Name </label> <input id="guestName" type="text" placeholder="Enter guest name..." value={guestName} onChange={(e) => setGuestName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleGenerateLink(e)} className="w-full border-0 bg-transparent text-center text-lg font-bold text-[#0D266B] placeholder-[#0D266B]/30 outline-none" autoFocus /> </div>  {/* Generate Button */} <button type="submit" disabled={!guestName.trim()} className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#3888E8] to-[#1759AD] px-6 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50" > <div className="flex items-center justify-center gap-2"> <span>Generate Invitation Link</span> <ArrowRight className="h-4 w-4" /> </div> </button> </form> ) : ( /* Generated Link Display */ <div className="space-y-4"> <div className="rounded-2xl border-2 border-[#E89B4C]/30 bg-gradient-to-r from-[#FADFD5]/30 to-[#FCF0C4]/30 p-6 backdrop-blur-sm"> <p className="mb-2 text-sm font-bold text-[#0D266B]"> Invitation for <span className="text-[#E89B4C]">{guestName}</span> </p> <div className="mb-3 flex flex-wrap justify-center gap-2 text-xs font-semibold text-[#0D266B]/70"> <span> Type:{' '} <span className="text-[#3888E8]"> {inviteType === 'ninong' ? 'Ninong (Godfather)' : inviteType === 'ninang' ? 'Ninang (Godmother)' : 'Regular Guest'} </span> </span> <span>•</span> <span className="font-extrabold text-[#8E3524]"> {seats === 1 ? '1-Seater Reserved' : `${seats} Seats Reserved`}
                  </span>
                </div>
                <p className="mb-4 break-all rounded-lg bg-white/60 px-3 py-2 font-mono text-xs text-[#0D266B]">
                  {generatedLink}
                </p>
                <button
                  onClick={handleCopyLink}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#3888E8] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#1759AD]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>

              {/* Generate Another */}
              <button
                onClick={() => {
                  setGeneratedLink('');
                  setGuestName('');
                  setInviteType('regular');
                  setSeats(1);
                }}
                className="w-full rounded-full border-2 border-[#3888E8] px-6 py-3 font-bold text-[#3888E8] transition-all hover:bg-[#3888E8]/10"
              >
                Create Another Invitation
              </button>
            </div>
          )}

          {/* Decorative Bottom Text */}
          <div className="mt-8 space-y-2">
            <p className="flex items-center justify-center gap-1 text-xs text-[#0D266B]/60">
              <span>Share the link via email, SMS, or social media</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}