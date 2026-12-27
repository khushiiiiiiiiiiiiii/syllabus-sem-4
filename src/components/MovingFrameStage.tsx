import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { VISUAL_FRAMES, type VisualFrame } from '../data/semesterData';

interface MovingFrameStageProps {
  onOpenLightbox: (frameId: string) => void;
  motionEnabled: boolean;
}

export function MovingFrameStage({ onOpenLightbox, motionEnabled }: MovingFrameStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VISUAL_FRAMES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeFrame: VisualFrame = VISUAL_FRAMES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + VISUAL_FRAMES.length) % VISUAL_FRAMES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VISUAL_FRAMES.length);
  };

  return (
    <div className="relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-2xl border border-[#38bdf8]/20 bg-[#050a14] lg:min-h-[470px]">
      {/* Animated Frame Viewport */}
      <div className="relative flex-1 overflow-hidden">
        {VISUAL_FRAMES.map((frame, idx) => {
          const isCurrent = idx === activeIndex;
          const isFailed = failedIds[frame.id];

          return (
            <div
              key={frame.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'z-10 opacity-100' : 'z-0 opacity-0'
              }`}
            >
              {isFailed ? (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#060d1f] via-[#0a1838] to-[#03050a] p-8 text-center">
                  <div>
                    <p className="font-mono text-xs text-[#7dd3fc]">Visual Frame</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-white">
                      {frame.title}
                    </p>
                  </div>
                </div>
              ) : (
                <img
                  src={frame.src}
                  alt={frame.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [frame.id]: true }))
                  }
                  style={{ objectPosition: frame.focalPosition || 'center center' }}
                  className={`h-full w-full object-cover ${
                    motionEnabled ? frame.motionClass : 'scale-110'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#03050a] via-[#03050a]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-[#38bdf8]/15"
        />

        {/* Top-right expand affordance */}
        <button
          type="button"
          onClick={() => onOpenLightbox(activeFrame.id)}
          aria-label="Open moving frame in fullscreen"
          className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#03050a]/70 text-[#dbeafe] backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
        >
          <Maximize2 className="h-4 w-4" />
        </button>

        {/* Frame Caption & Playback Controls */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#93c5fd]">
              <span className="font-mono tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(VISUAL_FRAMES.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeFrame.note}</span>
            </div>
            <h2 className="mt-1 truncate font-display text-xl font-semibold tracking-tight text-white">
              {activeFrame.title}
            </h2>
            <p className="mt-0.5 line-clamp-1 text-sm text-[#cbd5e1]">
              {activeFrame.caption}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous frame"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#03050a]/75 text-[#e0f2fe] backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause frame slideshow' : 'Play frame slideshow'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#38bdf8]/35 bg-[#0c1a36]/85 text-[#bae6fd] backdrop-blur-md transition-colors hover:border-[#38bdf8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next frame"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#03050a]/75 text-[#e0f2fe] backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Progress Selector Bar */}
      <div className="flex items-center gap-1.5 border-t border-[#38bdf8]/10 bg-[#050a14] px-4 py-3">
        {VISUAL_FRAMES.map((frame, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={frame.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View frame ${frame.title}`}
              className={`h-1.5 flex-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                active ? 'bg-[#38bdf8]' : 'bg-white/12 hover:bg-white/25'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
