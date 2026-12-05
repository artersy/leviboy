import { X } from 'lucide-react';
import { LEVI_MILESTONES } from './invitationData';

interface MilestoneLightboxProps {
  selectedIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function MilestoneLightbox({
  selectedIndex,
  onClose,
  onChangeIndex
}: MilestoneLightboxProps) {
  if (selectedIndex === null) return null;
  const activeMilestone = LEVI_MILESTONES[selectedIndex];
  if (!activeMilestone) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091D54]/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border-4 border-white bg-[#FFFDF8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0D266B] shadow"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="grid sm:grid-cols-2">
          <img
            src={activeMilestone.image}
            alt={activeMilestone.title}
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="flex flex-col justify-between p-5">
            <div>
              <span
                className="rounded-full px-3 py-0.5 text-xs font-black"
                style={{
                  backgroundColor: activeMilestone.accentBg,
                  color: activeMilestone.badgeColor
                }}
              >
                {activeMilestone.monthLabel}
              </span>
              <h3 className="font-fredoka mt-2 text-xl font-bold text-[#0D266B]">
                {activeMilestone.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#0D266B]/80">
                {activeMilestone.caption}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between pt-3">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex(
                    (selectedIndex - 1 + LEVI_MILESTONES.length) % LEVI_MILESTONES.length
                  )
                }
                className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold shadow"
              >
                Prev
              </button>
              <span className="text-xs font-bold">
                {selectedIndex + 1} / {LEVI_MILESTONES.length}
              </span>
              <button
                type="button"
                onClick={() => onChangeIndex((selectedIndex + 1) % LEVI_MILESTONES.length)}
                className="rounded-full bg-[#0D266B] px-3 py-1.5 text-xs font-extrabold text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}