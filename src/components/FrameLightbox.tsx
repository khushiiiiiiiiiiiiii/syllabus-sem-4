import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { VISUAL_FRAMES } from '../data/semesterData';

interface FrameLightboxProps {
  frameId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function FrameLightbox({
  frameId,
  onClose,
  onSelect,
  motionEnabled,
  onToggleMotion,
}: FrameLightboxProps) {
  const [autoPlay, setAutoPlay] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const currentIndex = frameId
    ? VISUAL_FRAMES.findIndex((f) => f.id === frameId)
    : -1;

  useEffect(() => {
    if (currentIndex === -1) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = VISUAL_FRAMES[(currentIndex + 1) % VISUAL_FRAMES.length];
        onSelect(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          VISUAL_FRAMES[
            (currentIndex - 1 + VISUAL_FRAMES.length) % VISUAL_FRAMES.length
          ];
        onSelect(prev.id);
      }
    };

    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [currentIndex, onClose, onSelect]);

  useEffect(() => {
    if (!autoPlay || currentIndex === -1) return;
    const timer = window.setInterval(() => {
      const next = VISUAL_FRAMES[(currentIndex + 1) % VISUAL_FRAMES.length];
      onSelect(next.id);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay, currentIndex, onSelect]);

  if (currentIndex === -1) return null;

  const frame = VISUAL_FRAMES[currentIndex];
  const isBroken = failed[frame.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={frame.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020409]/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#38bdf8]/25 bg-[#050a14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3 text-sm">
            <span className="font-mono text-xs tabular-nums text-[#7dd3fc]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(VISUAL_FRAMES.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <h3 className="truncate font-display text-base font-semibold text-white">
              {frame.title}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleMotion}
              className="whitespace-nowrap rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#dbeafe] transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              {motionEnabled ? 'Pause Drift' : 'Resume Drift'}
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#dbeafe] transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoPlay ? 'Stop Reel' : 'Auto Reel'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close frame viewer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#dbeafe] transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Media stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#03050a]">
          {isBroken ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#060d1f] via-[#0d1f47] to-[#03050a] text-center">
              <p className="font-display text-2xl text-white">{frame.title}</p>
            </div>
          ) : (
            <img
              key={frame.id}
              src={frame.src}
              alt={frame.title}
              referrerPolicy="no-referrer"
              onError={() => setFailed((prev) => ({ ...prev, [frame.id]: true }))}
              style={{ objectPosition: frame.focalPosition || 'center center' }}
              className={`h-full w-full object-cover ${
                motionEnabled ? frame.motionClass : 'scale-105'
              }`}
            />
          )}

          {/* Side arrow buttons */}
          <button
            type="button"
            onClick={() =>
              onSelect(
                VISUAL_FRAMES[
                  (currentIndex - 1 + VISUAL_FRAMES.length) % VISUAL_FRAMES.length
                ].id
              )
            }
            aria-label="Previous frame"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#03050a]/70 text-white backdrop-blur-md transition-colors hover:border-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              onSelect(VISUAL_FRAMES[(currentIndex + 1) % VISUAL_FRAMES.length].id)
            }
            aria-label="Next frame"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#03050a]/70 text-white backdrop-blur-md transition-colors hover:border-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Footer caption */}
        <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#cbd5e1]">{frame.caption}</p>
          <span className="text-xs text-[#94a3b8]">Use arrow keys or Esc to navigate</span>
        </div>
      </div>
    </div>
  );
}
