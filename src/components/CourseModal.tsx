import { useEffect, useState } from 'react';
import { BookOpen, Check, ClipboardList, Layers, X } from 'lucide-react';
import {
  OPEN_ELECTIVES,
  VISUAL_FRAMES,
  type Course,
} from '../data/semesterData';

interface CourseModalProps {
  course: Course | null;
  selectedElectiveId: string;
  onSelectElective: (id: string) => void;
  completedItems: Record<string, boolean>;
  onToggleItem: (itemId: string) => void;
  notes: string;
  onUpdateNotes: (val: string) => void;
  onClose: () => void;
}

type ModalTab = 'syllabus' | 'projects' | 'resources';

export function CourseModal({
  course,
  selectedElectiveId,
  onSelectElective,
  completedItems,
  onToggleItem,
  notes,
  onUpdateNotes,
  onClose,
}: CourseModalProps) {
  const [tab, setTab] = useState<ModalTab>('syllabus');

  useEffect(() => {
    setTab('syllabus');
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prev;
    };
  }, [course, onClose]);

  if (!course) return null;

  const frame = VISUAL_FRAMES.find((f) => f.id === course.frameId) || VISUAL_FRAMES[0];
  const isOEC = course.id === 'open-elective-2';
  const activeElective =
    OPEN_ELECTIVES.find((o) => o.id === selectedElectiveId) || OPEN_ELECTIVES[0];

  const effectiveUnits = isOEC ? activeElective.units : course.units;
  const effectiveOutcomes = isOEC
    ? activeElective.outcomes.map((text, idx) => ({ id: `CO${idx + 1}`, text }))
    : course.outcomes;
  const effectiveTextbooks = isOEC
    ? [activeElective.textbook, activeElective.reference]
    : [...course.textbooks, ...(course.references || [])];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={course.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020409]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#38bdf8]/25 bg-[#050a14]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cinematic Top Banner */}
        <div className="relative h-44 shrink-0 overflow-hidden sm:h-52">
          <img
            src={frame.src}
            alt={frame.title}
            referrerPolicy="no-referrer"
            style={{ objectPosition: frame.focalPosition || 'center center' }}
            className="h-full w-full object-cover animate-kb-a"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a14] via-[#050a14]/65 to-[#050a14]/25"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course detail"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#03050a]/75 text-white backdrop-blur-md transition-colors hover:border-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#93c5fd]">
              <span className="font-mono font-medium">{course.code}</span>
              <span aria-hidden="true">·</span>
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{course.credits} Credits</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">L-T-P {course.ltp}</span>
              <span aria-hidden="true">·</span>
              <span>{course.contactHours}</span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {isOEC ? `Open Elective-II: ${activeElective.title}` : course.title}
            </h2>
            {course.altCodeNote && (
              <p className="mt-1 text-xs text-[#8ea4c9]">Note: {course.altCodeNote}</p>
            )}
          </div>
        </div>

        {/* Interactive Tab Strip */}
        <div className="flex shrink-0 items-center gap-2 border-b border-white/10 px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#03050a] p-1">
            <TabButton
              active={tab === 'syllabus'}
              icon={<Layers className="h-3.5 w-3.5" />}
              label={course.codingSessions ? '20 DSA Sessions' : 'Units & Outcomes'}
              onClick={() => setTab('syllabus')}
            />
            <TabButton
              active={tab === 'projects'}
              icon={<ClipboardList className="h-3.5 w-3.5" />}
              label="Labs & Projects"
              onClick={() => setTab('projects')}
            />
            <TabButton
              active={tab === 'resources'}
              icon={<BookOpen className="h-3.5 w-3.5" />}
              label="Books & Notes"
              onClick={() => setTab('resources')}
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Open Elective quick switcher inside modal */}
          {isOEC && (
            <div className="mb-6 flex flex-wrap gap-2 border-b border-white/8 pb-5">
              {OPEN_ELECTIVES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectElective(opt.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    opt.id === selectedElectiveId
                      ? 'border-[#38bdf8] bg-[#10244a] text-white'
                      : 'border-white/10 bg-[#070f1e] text-[#9fb3d4] hover:text-white'
                  }`}
                >
                  0{opt.number}. {opt.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
          )}

          {tab === 'syllabus' && (
            <div className="space-y-8">
              <p className="text-sm leading-relaxed text-[#c6d6ee]">
                {isOEC ? activeElective.perspective : course.perspective}
              </p>

              {/* Competitive Coding 20 Interactive Sessions */}
              {course.codingSessions && (
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Session-by-Session DSA Checklist
                  </h3>
                  <div className="mt-4 divide-y divide-white/8 rounded-xl border border-white/10 bg-[#070f20]">
                    {course.codingSessions.map((session) => {
                      const done = Boolean(completedItems[session.id]);
                      return (
                        <button
                          key={session.id}
                          type="button"
                          onClick={() => onToggleItem(session.id)}
                          className="flex w-full items-start gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#0d1a33]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                              done
                                ? 'border-[#38bdf8] bg-[#38bdf8] text-[#03050a]'
                                : 'border-white/25'
                            }`}
                          >
                            {done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  done ? 'text-[#9fb3d4] line-through' : 'text-white'
                                }`}
                              >
                                Session {session.number}: {session.title}
                              </span>
                              <span className="shrink-0 font-mono text-xs tabular-nums text-[#7dd3fc]">
                                {session.hours}h
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#94a3b8]">
                              {session.problems.join(' · ')}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Standard Course Units */}
              {effectiveUnits.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Course Units (Click to Check Off)
                  </h3>
                  <div className="mt-4 space-y-3">
                    {effectiveUnits.map((unit) => {
                      const key = `${isOEC ? activeElective.id : course.id}-unit-${unit.number}`;
                      const done = Boolean(completedItems[key]);
                      return (
                        <div
                          key={key}
                          className={`rounded-xl border p-4 transition-colors ${
                            done
                              ? 'border-[#38bdf8]/40 bg-[#0b1a34]'
                              : 'border-white/10 bg-[#070e1c]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onToggleItem(key)}
                            className="flex w-full items-start gap-3 text-left"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                                done
                                  ? 'border-[#38bdf8] bg-[#38bdf8] text-[#03050a]'
                                  : 'border-white/25'
                              }`}
                            >
                              {done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4
                                  className={`text-sm font-semibold ${
                                    done ? 'text-[#93c5fd]' : 'text-white'
                                  }`}
                                >
                                  Unit {unit.number}: {unit.title}
                                </h4>
                                <span className="font-mono text-xs tabular-nums text-[#7dd3fc]">
                                  {unit.hours} hrs
                                </span>
                              </div>
                              <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-[#b4c6e3]">
                                {unit.topics.map((topic) => (
                                  <li key={topic} className="flex items-start gap-2">
                                    <span
                                      aria-hidden="true"
                                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                                    />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                              {unit.useCase && (
                                <p className="mt-2.5 text-xs text-[#7dd3fc]">
                                  Use Case: {unit.useCase}
                                </p>
                              )}
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Course Outcomes */}
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Course Outcomes
                </h3>
                <div className="mt-3 divide-y divide-white/8 text-sm">
                  {effectiveOutcomes.map((co) => (
                    <div key={co.id} className="flex gap-4 py-2.5">
                      <span className="w-12 shrink-0 font-mono text-xs font-semibold text-[#7dd3fc]">
                        {co.id}
                      </span>
                      <span className="text-[#c6d6ee]">{co.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              {isOEC ? (
                <div className="rounded-xl border border-[#38bdf8]/35 bg-[#09152b] p-5">
                  <p className="text-xs font-medium text-[#7dd3fc]">Elective Capstone</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {activeElective.title} — Final Project
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6d6ee]">
                    {activeElective.capstoneSummary}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-[#dbeafe]">
                    {activeElective.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#8ea4c9]">
                    Tools: {activeElective.tools.join(' · ')}
                  </p>
                </div>
              ) : course.labs.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-[#070e1c] p-6">
                  <p className="text-sm text-[#c6d6ee]">{course.projectHighlight}</p>
                  <p className="mt-2 text-xs text-[#94a3b8]">
                    Switch to the 20 DSA Sessions tab to check off each weekly problem set.
                  </p>
                </div>
              ) : (
                course.labs.map((lab) => {
                  const done = Boolean(completedItems[lab.id]);
                  return (
                    <div
                      key={lab.id}
                      className={`rounded-xl border p-5 transition-colors ${
                        done
                          ? 'border-[#38bdf8]/45 bg-[#0b1a34]'
                          : lab.isCapstone
                          ? 'border-[#2563eb]/45 bg-[#081327]'
                          : 'border-white/10 bg-[#070e1c]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleItem(lab.id)}
                        className="flex w-full items-start gap-3 text-left"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            done
                              ? 'border-[#38bdf8] bg-[#38bdf8] text-[#03050a]'
                              : 'border-white/25'
                          }`}
                        >
                          {done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#7dd3fc]">
                              {lab.isCapstone ? 'Capstone Project' : 'Lab Experiment'} · {lab.mappedCO}
                            </span>
                            <span className="text-xs text-[#8ea4c9]">
                              {done ? 'Completed' : 'Click to mark done'}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-lg font-semibold text-white">
                            {lab.title}
                          </h3>
                          {lab.scenario && (
                            <p className="mt-2 text-xs leading-relaxed text-[#93c5fd]">
                              Scenario: {lab.scenario}
                            </p>
                          )}
                          <ul className="mt-3 space-y-1.5 text-sm text-[#cbd5e1]">
                            {lab.objectives.map((obj) => (
                              <li key={obj} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                                />
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                          {lab.extensions && lab.extensions.length > 0 && (
                            <div className="mt-3 border-t border-white/8 pt-3 text-xs text-[#9fb3d4]">
                              <p className="font-medium text-[#bae6fd]">Sub-task Extensions</p>
                              <ul className="mt-1.5 space-y-1">
                                {lab.extensions.map((ext) => (
                                  <li key={ext}>{ext}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {lab.rubric && (
                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/8 pt-3 text-xs tabular-nums text-[#cbd5e1]">
                              {lab.rubric.map((r) => (
                                <span key={r.label}>
                                  {r.label}{' '}
                                  <strong className="font-mono text-white">{r.weight}%</strong>
                                </span>
                              ))}
                            </div>
                          )}
                          {lab.tools && lab.tools.length > 0 && (
                            <p className="mt-3 text-xs text-[#8ea4c9]">
                              Tools: {lab.tools.join(' · ')}
                            </p>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'resources' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Prerequisites
                </h3>
                <p className="mt-1.5 text-sm text-[#c6d6ee]">{course.prerequisite}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Textbooks &amp; References
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#c6d6ee]">
                  {effectiveTextbooks.map((book) => (
                    <li key={book} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                      />
                      <span>{book}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <label
                  htmlFor="course-notes-input"
                  className="font-display text-lg font-semibold text-white"
                >
                  Personal Study &amp; Project Notes
                </label>
                <p className="mt-1 text-xs text-[#8ea4c9]">
                  Saved automatically in your browser. Jot down team links, exam dates, or project ideas.
                </p>
                <textarea
                  id="course-notes-input"
                  rows={6}
                  value={notes}
                  onChange={(e) => onUpdateNotes(e.target.value)}
                  placeholder="Write your notes, GitHub repo URL, mentor feedback, or study reminders here..."
                  className="mt-3 w-full rounded-xl border border-white/12 bg-[#03050a] p-4 text-sm text-white placeholder-[#64748b] transition-colors focus:border-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-[#38bdf8]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

function TabButton({ active, icon, label, onClick }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
        active
          ? 'bg-[#12264d] text-[#e0f2fe]'
          : 'text-[#94a3b8] hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
