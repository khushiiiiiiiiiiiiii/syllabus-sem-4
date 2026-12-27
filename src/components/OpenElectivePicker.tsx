import { Check } from 'lucide-react';
import { OPEN_ELECTIVES } from '../data/semesterData';

interface OpenElectivePickerProps {
  selectedElectiveId: string;
  onSelectElective: (id: string) => void;
}

export function OpenElectivePicker({
  selectedElectiveId,
  onSelectElective,
}: OpenElectivePickerProps) {
  const activeOption =
    OPEN_ELECTIVES.find((o) => o.id === selectedElectiveId) || OPEN_ELECTIVES[0];

  return (
    <section id="electives" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 lg:px-8">
      <div className="border-b border-white/10 pb-8">
        <p className="text-xs font-medium text-[#7dd3fc]">Open Elective-II · Choose 1 of 5</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
          Innovation, Design &amp; Society
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9fb3d4] sm:text-base">
          Compare all five university elective options, inspect their capstone project and weekly units, and lock in your chosen track for the semester.
        </p>
      </div>

      {/* Selector Tabs (Clean horizontal / stacked split) */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left List of 5 Options */}
        <div className="flex flex-col gap-2.5 lg:col-span-5">
          {OPEN_ELECTIVES.map((opt) => {
            const isSelected = opt.id === selectedElectiveId;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectElective(opt.id)}
                className={`flex w-full items-start justify-between gap-4 rounded-xl border px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                  isSelected
                    ? 'border-[#38bdf8]/60 bg-[#0d1c38] text-white'
                    : 'border-white/10 bg-[#060c18] text-[#b4c6e3] hover:border-[#38bdf8]/30 hover:text-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-[#7dd3fc]">0{opt.number}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#8ea4c9]">3 Credits · 45 hrs</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-white">
                    {opt.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">
                    {opt.tagline}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isSelected
                      ? 'border-[#38bdf8] bg-[#38bdf8] text-[#03050a]'
                      : 'border-white/20 bg-transparent'
                  }`}
                >
                  {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Full Detail Panel */}
        <div className="rounded-2xl border border-[#38bdf8]/20 bg-[#070f20] p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-medium text-[#7dd3fc]">
                Selected Track · Option 0{activeOption.number}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                {activeOption.title}
              </h3>
            </div>
            <span className="font-mono text-xs text-[#bae6fd] tabular-nums">
              3 Credits · 3-0-2
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#c6d6ee]">
            {activeOption.perspective}
          </p>

          {/* Capstone Project Highlight */}
          <div className="mt-6 rounded-xl bg-[#0c1a34] p-5">
            <p className="text-xs font-medium text-[#7dd3fc]">Final Project &amp; Portfolio</p>
            <p className="mt-2 text-sm leading-relaxed text-white">
              {activeOption.capstoneSummary}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-[#cbd5e1]">
              {activeOption.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#8ea4c9]">
              Tools: {activeOption.tools.join(' · ')}
            </p>
          </div>

          {/* 4 Units Breakdown */}
          <div className="mt-7">
            <h4 className="font-display text-base font-semibold text-white">
              Syllabus Units
            </h4>
            <div className="mt-4 divide-y divide-white/8">
              {activeOption.units.map((unit) => (
                <div key={unit.number} className="py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h5 className="text-sm font-semibold text-[#e0f2fe]">
                      Unit {unit.number}: {unit.title}
                    </h5>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#7dd3fc]">
                      {unit.hours} hrs
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9fb3d4]">
                    {unit.topics.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Textbooks */}
          <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#94a3b8]">
            <p>
              <strong className="font-medium text-[#cbd5e1]">Textbook:</strong>{' '}
              {activeOption.textbook}
            </p>
            <p className="mt-1">
              <strong className="font-medium text-[#cbd5e1]">Reference:</strong>{' '}
              {activeOption.reference}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
