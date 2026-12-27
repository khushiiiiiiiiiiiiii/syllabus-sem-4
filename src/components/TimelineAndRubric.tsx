import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  MINOR_PROJECT_DELIVERABLES,
  MINOR_PROJECT_MODULES,
  MINOR_PROJECT_ROLES,
  MINOR_PROJECT_TIMELINE,
} from '../data/semesterData';

interface TimelineAndRubricProps {
  completedMilestones: Record<string, boolean>;
  onToggleMilestone: (week: string) => void;
}

export function TimelineAndRubric({
  completedMilestones,
  onToggleMilestone,
}: TimelineAndRubricProps) {
  const [phaseA, setPhaseA] = useState(16);
  const [phaseB, setPhaseB] = useState(28);
  const [phaseC, setPhaseC] = useState(29);
  const [phaseD, setPhaseD] = useState(8);
  const [modifier, setModifier] = useState(1);

  const totalScore = Math.max(0, Math.min(103, phaseA + phaseB + phaseC + phaseD + modifier));
  const passA = phaseA >= 8;   // 40% of 20
  const passB = phaseB >= 14;  // 40% of 35
  const passC = phaseC >= 14;  // 40% of 35
  const passOverall = totalScore >= 50;
  const isPassing = passA && passB && passC && passOverall;

  const doneCount = MINOR_PROJECT_TIMELINE.filter(
    (item) => completedMilestones[item.week]
  ).length;

  const resetScores = () => {
    setPhaseA(16);
    setPhaseB(28);
    setPhaseC(29);
    setPhaseD(8);
    setModifier(1);
  };

  return (
    <section id="timeline" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#7dd3fc]">ETCCPR405 · Projexa Workflow</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Minor Project-II Timeline &amp; Rubric
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9fb3d4] sm:text-base">
            Track every milestone across the 14-week block and simulate your 100-mark evaluation against the official pass rule.
          </p>
        </div>
        <span className="shrink-0 font-mono text-sm tabular-nums text-[#bae6fd]">
          {doneCount} / {MINOR_PROJECT_TIMELINE.length} milestones
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive 14-Week Checklist */}
        <div className="rounded-2xl border border-white/10 bg-[#060c18] lg:col-span-7">
          <div className="divide-y divide-white/8">
            {MINOR_PROJECT_TIMELINE.map((step) => {
              const checked = Boolean(completedMilestones[step.week]);
              return (
                <button
                  key={step.week}
                  type="button"
                  onClick={() => onToggleMilestone(step.week)}
                  className="flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-[#0b152a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38bdf8]"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-[#38bdf8] bg-[#38bdf8] text-[#03050a]'
                        : 'border-white/25 bg-transparent'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          checked ? 'text-[#7dd3fc]' : 'text-white'
                        }`}
                      >
                        {step.week}
                      </span>
                      <span className="text-xs text-[#8ea4c9]">{step.status}</span>
                    </div>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        checked ? 'text-[#9fb3d4] line-through' : 'text-[#eef4ff]'
                      }`}
                    >
                      {step.deliverable}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7c93ba]">{step.action}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive 100-Mark Rubric Calculator + Deliverables */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#071022] p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#7dd3fc]">Interactive Calculator</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">
                  100-Mark Evaluation Scheme
                </h3>
              </div>
              <button
                type="button"
                onClick={resetScores}
                aria-label="Reset rubric scores"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-[#93c5fd] transition-colors hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Live Score Readout */}
            <div className="mt-5 flex items-baseline justify-between border-y border-white/10 py-4">
              <div>
                <span className="font-mono text-4xl font-semibold tabular-nums text-white">
                  {totalScore}
                </span>
                <span className="ml-1.5 text-sm text-[#8ea4c9]">/ 100</span>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-semibold ${
                    isPassing ? 'text-[#7dd3fc]' : 'text-[#f87171]'
                  }`}
                >
                  {isPassing ? 'Meets Pass Criteria' : 'Below Threshold'}
                </p>
                <p className="text-xs text-[#8ea4c9]">
                  ≥50 total &amp; ≥40% Phases A–C
                </p>
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-5 space-y-4">
              <SliderRow
                label="Phase A · Proposal (Wk 1–2)"
                value={phaseA}
                max={20}
                min={0}
                passMin={8}
                hint="Mentor 5 · PEC 15"
                onChange={setPhaseA}
              />
              <SliderRow
                label="Phase B · Mid-term (Wk 5)"
                value={phaseB}
                max={35}
                min={0}
                passMin={14}
                hint="Mentor 15 · PEC 20"
                onChange={setPhaseB}
              />
              <SliderRow
                label="Phase C · Final (Wk 12)"
                value={phaseC}
                max={35}
                min={0}
                passMin={14}
                hint="Mentor 15 · PEC 20"
                onChange={setPhaseC}
              />
              <SliderRow
                label="Phase D · Scholarly (Wk 13)"
                value={phaseD}
                max={10}
                min={0}
                hint="PEC 10"
                onChange={setPhaseD}
              />
              <SliderRow
                label="Continuous Effort Modifier"
                value={modifier}
                max={3}
                min={-3}
                hint="Mentor (±3)"
                showSign
                onChange={setModifier}
              />
            </div>
          </div>

          {/* Format Standards */}
          <div className="rounded-2xl border border-white/10 bg-[#060c18] p-6">
            <h3 className="font-display text-lg font-semibold text-white">
              Mandatory Deliverables &amp; Format
            </h3>
            <div className="mt-4 divide-y divide-white/8 text-xs">
              {MINOR_PROJECT_DELIVERABLES.map((item) => (
                <div key={item.artefact} className="flex items-start justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                  <span className="font-medium text-[#e0f2fe]">{item.artefact}</span>
                  <span className="text-right text-[#9fb3d4]">{item.format}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Projexa Modules & Roles Reference Row */}
      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 md:grid-cols-2">
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Projexa Platform Modules
          </h3>
          <div className="mt-3 space-y-2 text-sm text-[#9fb3d4]">
            {MINOR_PROJECT_MODULES.map((mod) => (
              <p key={mod.name}>
                <strong className="font-medium text-[#e0f2fe]">{mod.name}:</strong>{' '}
                {mod.purpose}
              </p>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Roles &amp; Responsibilities
          </h3>
          <div className="mt-3 space-y-2 text-sm text-[#9fb3d4]">
            {MINOR_PROJECT_ROLES.map((item) => (
              <p key={item.role}>
                <strong className="font-medium text-[#e0f2fe]">{item.role}:</strong>{' '}
                {item.responsibility}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  passMin?: number;
  hint: string;
  showSign?: boolean;
  onChange: (val: number) => void;
}

function SliderRow({
  label,
  value,
  min,
  max,
  passMin,
  hint,
  showSign,
  onChange,
}: SliderRowProps) {
  const belowMin = passMin !== undefined && value < passMin;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-[#dbeafe]">{label}</span>
        <span
          className={`font-mono tabular-nums ${
            belowMin ? 'text-[#f87171]' : 'text-[#7dd3fc]'
          }`}
        >
          {showSign && value > 0 ? `+${value}` : value} / {max}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="midnight-slider mt-2 w-full"
      />
      <p className="mt-1 text-[11px] text-[#7c93ba]">
        {hint}
        {passMin !== undefined && ` · Min pass ${passMin}`}
      </p>
    </div>
  );
}
