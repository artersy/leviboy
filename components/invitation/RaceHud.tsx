import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Eye,
  Gauge,
  Play,
  Zap
} from 'lucide-react';
import { CameraMode, ITEM_BOXES, ItemBoxData } from './invitationData';

interface RaceHudProps {
  guestName: string;
  isGodparent: boolean;
  godparentTitle: string;
  seatLabelFull: string;
  speedKmh: number;
  cameraMode: CameraMode;
  onCycleCamera: () => void;
  autoCruise: boolean;
  onToggleCruise: () => void;
  muted: boolean;
  onToggleMute: () => void;
  activeBox: ItemBoxData;
  onOpenDrawer: () => void;
  onSelectBox: (box: ItemBoxData) => void;
  setSteerLeft: (v: boolean) => void;
  setSteerRight: (v: boolean) => void;
  setGasHeld: (v: boolean) => void;
  onBoostPress: () => void;
  onBoostRelease: () => void;
}

export function RaceHud({
  guestName,
  isGodparent,
  godparentTitle,
  seatLabelFull,
  speedKmh,
  cameraMode,
  onCycleCamera,
  autoCruise,
  onToggleCruise,
  muted,
  onToggleMute,
  activeBox,
  onOpenDrawer,
  onSelectBox,
  setSteerLeft,
  setSteerRight,
  setGasHeld,
  onBoostPress,
  onBoostRelease
}: RaceHudProps) {
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-3 pt-2.5 sm:px-5">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
          <div className="pointer-events-auto flex items-center gap-2 rounded-2xl border-2 border-white bg-[#091D54]/85 px-3 py-1.5 text-white shadow-lg backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FCF0C4] font-fredoka text-sm font-black text-[#8A5A00]">
              1st
            </span>
            <div>
              <p className="text-[9px] font-extrabold tracking-wider text-[#CBE4F9] uppercase">
                Hi{isGodparent ? ` ${godparentTitle}` : ''} {guestName} • {seatLabelFull}
              </p>
              <p className="font-fredoka text-xs font-bold text-white">
                LEVI AMSTHRVEN • {speedKmh} KM/H
              </p>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={onCycleCamera}
              className="inline-flex items-center gap-1 rounded-full border-2 border-white bg-white/90 px-2.5 py-1.5 text-[11px] font-black text-[#0D266B] shadow backdrop-blur-md active:scale-95"
            >
              <Eye className="h-3.5 w-3.5 text-[#2563EB]" />
              <span className="uppercase">{cameraMode}</span>
            </button>

            <button
              type="button"
              onClick={onToggleCruise}
              className={`inline-flex items-center gap-1 rounded-full border-2 border-white px-2.5 py-1.5 text-[11px] font-black shadow active:scale-95 ${
                autoCruise ? 'bg-[#D3EED8] text-[#1E5631]' : 'bg-white/90 text-[#0D266B]'
              }`}
            >
              <Play className="h-3 w-3" />
              <span>{autoCruise ? 'Cruise ON' : 'Manual'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label="Toggle sound"
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white/90 text-[#0D266B] shadow active:scale-95"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Compact Item Roulette Banner */}
        <div className="pointer-events-auto mx-auto mt-2 flex max-w-xl items-center justify-between gap-2 rounded-2xl border-2 border-white bg-white/90 px-3 py-2 shadow-xl backdrop-blur-md">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase"
                style={{ backgroundColor: activeBox.badgeBg, color: activeBox.badgeColor }}
              >
                {activeBox.code}
              </span>
              <span className="font-fredoka truncate text-sm font-bold text-[#0D266B]">
                {activeBox.title}
              </span>
            </div>
            <p className="truncate text-[11px] font-semibold text-[#0D266B]/70">
              {activeBox.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDrawer}
            className="flex-shrink-0 rounded-full bg-[#0D266B] px-3.5 py-1.5 text-xs font-extrabold text-[#FCF0C4] shadow active:scale-95"
          >
            Open Item
          </button>
        </div>

        {/* Quick Item Box Selector Strip */}
        <div className="pointer-events-auto no-scrollbar mx-auto mt-1.5 flex max-w-xl gap-1.5 overflow-x-auto pb-0.5">
          {ITEM_BOXES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => onSelectBox(b)}
              className={`flex-shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-black transition ${
                activeBox.id === b.id
                  ? 'border-[#0D266B] bg-[#FCF0C4] text-[#0D266B]'
                  : 'border-white/70 bg-[#091D54]/70 text-white'
              }`}
            >
              ? {b.title}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Touch Pedals */}
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-20 px-3 pb-3 sm:px-6">
        <div className="pointer-events-auto mx-auto flex max-w-xl items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-full border-2 border-white bg-[#091D54]/85 p-1.5 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onPointerDown={() => setSteerLeft(true)}
              onPointerUp={() => setSteerLeft(false)}
              onPointerLeave={() => setSteerLeft(false)}
              aria-label="Steer Left"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white active:scale-90 active:bg-white/30"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onPointerDown={() => setSteerRight(true)}
              onPointerUp={() => setSteerRight(false)}
              onPointerLeave={() => setSteerRight(false)}
              aria-label="Steer Right"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white active:scale-90 active:bg-white/30"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="flex items-center gap-2 rounded-full border-2 border-white bg-[#091D54]/85 p-1.5 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onPointerDown={() => setGasHeld(true)}
              onPointerUp={() => setGasHeld(false)}
              onPointerLeave={() => setGasHeld(false)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#D3EED8] px-4 text-xs font-black text-[#14532D] uppercase active:scale-95"
            >
              <Gauge className="h-4 w-4" />
              <span>Gas</span>
            </button>
            <button
              type="button"
              onPointerDown={onBoostPress}
              onPointerUp={onBoostRelease}
              onPointerLeave={onBoostRelease}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#FCF0C4] px-4 text-xs font-black text-[#8A5A00] uppercase active:scale-95"
            >
              <Zap className="h-4 w-4 fill-[#D98218] text-[#D98218]" />
              <span>Boost</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}