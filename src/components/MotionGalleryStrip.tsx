import { useState } from 'react';
import { Maximize2, Pause, Play } from 'lucide-react';
import { VISUAL_FRAMES } from '../data/semesterData';

interface MotionGalleryStripProps {
  onOpenLightbox: (frameId: string) => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
}

export function MotionGalleryStrip({
  onOpenLightbox,
  motionEnabled,
  onToggleMotion,
}: MotionGalleryStripProps) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <section id="frames" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#7dd3fc]">Visual Frames</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Moving Key Frames
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9fb3d4] sm:text-base">
            Six obsidian and deep sapphire anime frames set in slow continuous motion. Select any frame to inspect it fullscreen.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleMotion}
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#38bdf8]/30 bg-[#0a1224] px-4 py-2.5 text-sm font-medium text-[#dbeafe] transition-colors hover:border-[#38bdf8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] sm:self-auto"
        >
          {motionEnabled ? <Pause className="h-4 w-4 text-[#38bdf8]" /> : <Play className="h-4 w-4 text-[#38bdf8]" />}
          <span>{motionEnabled ? 'Pause Motion' : 'Resume Motion'}</span>
        </button>
      </div>

      {/* Editorial Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {VISUAL_FRAMES.map((frame, index) => {
          const isFailed = failedIds[frame.id];
          // Dynamic bento layout spans
          let spanClass = 'lg:col-span-4 aspect-[4/3]';
          if (index === 0) spanClass = 'lg:col-span-8 aspect-[16/9]';
          if (index === 1) spanClass = 'lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-full';
          if (index === 2) spanClass = 'lg:col-span-5 aspect-[4/3]';
          if (index === 3) spanClass = 'lg:col-span-7 aspect-[16/9]';
          if (index === 4) spanClass = 'lg:col-span-5 aspect-[3/4] md:aspect-[4/3] lg:aspect-[4/3]';
          if (index === 5) spanClass = 'lg:col-span-7 aspect-[16/9] lg:aspect-[4/3]';

          return (
            <button
              key={frame.id}
              type="button"
              onClick={() => onOpenLightbox(frame.id)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#050a14] text-left transition-colors duration-200 hover:border-[#38bdf8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${spanClass}`}
            >
              {isFailed ? (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#060d1f] via-[#0b1b3d] to-[#03050a] p-6">
                  <span className="font-display text-lg font-semibold text-white">
                    {frame.title}
                  </span>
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
                  className={`h-full w-full object-cover transition-opacity duration-300 ${
                    motionEnabled ? frame.motionClass : 'scale-105'
                  }`}
                />
              )}

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050a]/92 via-[#03050a]/25 to-transparent"
              />

              {/* Hover Expand Icon */}
              <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#03050a]/70 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>

              {/* Bottom caption */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center gap-2 text-xs text-[#93c5fd]">
                  <span className="font-mono tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{frame.note}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-white">
                  {frame.title}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#cbd5e1] sm:text-sm">
                  {frame.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
