import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Menu,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  BASE_PROJECTS,
  COURSES,
  MINOR_PROJECT_TIMELINE,
  OPEN_ELECTIVES,
  PDF_SYLLABUS_URL,
  VISUAL_FRAMES,
  type Course,
} from './data/semesterData';
import { VoidCanvas } from './components/VoidCanvas';
import { MovingFrameStage } from './components/MovingFrameStage';
import { FrameLightbox } from './components/FrameLightbox';
import { MotionGalleryStrip } from './components/MotionGalleryStrip';
import { ProjectsSection, type ProjectStatus } from './components/ProjectsSection';
import { OpenElectivePicker } from './components/OpenElectivePicker';
import { TimelineAndRubric } from './components/TimelineAndRubric';
import { CourseModal } from './components/CourseModal';

const STORAGE_KEY = 'sem4_aiml_hub_state_v1';

interface SavedState {
  selectedElectiveId: string;
  completedItems: Record<string, boolean>;
  projectStatuses: Record<string, ProjectStatus>;
  completedMilestones: Record<string, boolean>;
  courseNotes: Record<string, string>;
}

const DEFAULT_STATE: SavedState = {
  selectedElectiveId: 'oec-creative-coding',
  completedItems: {},
  projectStatuses: {},
  completedMilestones: {},
  courseNotes: {},
};

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All (9)' },
  { id: 'Major', label: 'Major' },
  { id: 'DSE', label: 'Specialization' },
  { id: 'OEC', label: 'Open Elective' },
  { id: 'SEC', label: 'Coding' },
  { id: 'Project', label: 'Project' },
] as const;

function loadState(): SavedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      selectedElectiveId: parsed.selectedElectiveId || DEFAULT_STATE.selectedElectiveId,
      completedItems: parsed.completedItems || {},
      projectStatuses: parsed.projectStatuses || {},
      completedMilestones: parsed.completedMilestones || {},
      courseNotes: parsed.courseNotes || {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<SavedState>(() => loadState());
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [lightboxFrameId, setLightboxFrameId] = useState<string | null>(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [brokenCards, setBrokenCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeElective =
    OPEN_ELECTIVES.find((e) => e.id === state.selectedElectiveId) || OPEN_ELECTIVES[0];

  const activeCourse: Course | null = useMemo(
    () => COURSES.find((c) => c.id === activeCourseId) || null,
    [activeCourseId]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (categoryFilter !== 'all' && course.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        course.code,
        course.title,
        course.category,
        course.projectHighlight,
        course.perspective,
        course.id === 'open-elective-2' ? activeElective.title : '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, searchQuery, activeElective.title]);

  // Compute overall semester progress across labs, units, DSA sessions, milestones & active projects
  const overallProgress = useMemo(() => {
    const totalTrackable =
      COURSES.reduce((acc, c) => {
        if (c.id === 'open-elective-2') return acc + activeElective.units.length;
        return acc + c.units.length + c.labs.length + (c.codingSessions?.length || 0);
      }, 0) + MINOR_PROJECT_TIMELINE.length;

    const doneTrackable =
      Object.values(state.completedItems).filter(Boolean).length +
      Object.values(state.completedMilestones).filter(Boolean).length;

    const activeProjects = BASE_PROJECTS.filter(
      (p) => !p.isElectiveId || p.isElectiveId === state.selectedElectiveId
    );
    const doneProjects = activeProjects.filter(
      (p) => state.projectStatuses[p.id] === 'completed'
    ).length;

    const pct = totalTrackable > 0 ? Math.min(100, Math.round((doneTrackable / totalTrackable) * 100)) : 0;

    return {
      pct,
      doneTrackable,
      totalTrackable,
      doneProjects,
      totalProjects: activeProjects.length,
    };
  }, [state, activeElective.units.length]);

  const getCourseProgress = (course: Course) => {
    if (course.id === 'open-elective-2') {
      const total = activeElective.units.length;
      const done = activeElective.units.filter(
        (u) => state.completedItems[`${activeElective.id}-unit-${u.number}`]
      ).length;
      return { done, total };
    }
    if (course.id === 'minor-project-2') {
      const total = MINOR_PROJECT_TIMELINE.length;
      const done = MINOR_PROJECT_TIMELINE.filter(
        (m) => state.completedMilestones[m.week]
      ).length;
      return { done, total };
    }
    const unitDone = course.units.filter(
      (u) => state.completedItems[`${course.id}-unit-${u.number}`]
    ).length;
    const labDone = course.labs.filter((l) => state.completedItems[l.id]).length;
    const ccDone = (course.codingSessions || []).filter(
      (s) => state.completedItems[s.id]
    ).length;
    const total =
      course.units.length + course.labs.length + (course.codingSessions?.length || 0);
    return { done: unitDone + labDone + ccDone, total };
  };

  const handleToggleItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      completedItems: {
        ...prev.completedItems,
        [id]: !prev.completedItems[id],
      },
    }));
  };

  const handleToggleMilestone = (week: string) => {
    setState((prev) => ({
      ...prev,
      completedMilestones: {
        ...prev.completedMilestones,
        [week]: !prev.completedMilestones[week],
      },
    }));
  };

  const handleCycleProjectStatus = (projectId: string) => {
    setState((prev) => {
      const current = prev.projectStatuses[projectId] || 'not_started';
      const next: ProjectStatus =
        current === 'not_started'
          ? 'in_progress'
          : current === 'in_progress'
          ? 'completed'
          : 'not_started';
      return {
        ...prev,
        projectStatuses: {
          ...prev.projectStatuses,
          [projectId]: next,
        },
      };
    });
  };

  const handleSelectElective = (electiveId: string) => {
    setState((prev) => ({
      ...prev,
      selectedElectiveId: electiveId,
    }));
  };

  const handleUpdateNotes = (courseId: string, val: string) => {
    setState((prev) => ({
      ...prev,
      courseNotes: {
        ...prev.courseNotes,
        [courseId]: val,
      },
    }));
  };

  const handleResetAll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    setState(DEFAULT_STATE);
    setConfirmReset(false);
  };

  return (
    <div className="min-h-screen bg-[#03050a] text-[#eef4ff]">
      {/* Strictly 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#03050a]/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single text brand wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-[#7dd3fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            Limitless IV
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#b4c6e3] md:flex">
            <a
              href="#courses"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Courses
            </a>
            <a
              href="#projects"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Projects
            </a>
            <a
              href="#electives"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Electives
            </a>
            <a
              href="#timeline"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Timeline
            </a>
            <a
              href="#frames"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              Frames
            </a>
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu trigger) */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={PDF_SYLLABUS_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden whitespace-nowrap shrink-0 items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Syllabus PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 text-[#dbeafe] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-white/10 bg-[#050a14] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#cbd5e1]">
              <a href="#courses" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-white">
                Courses
              </a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-white">
                Projects
              </a>
              <a href="#electives" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-white">
                Electives
              </a>
              <a href="#timeline" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-white">
                Timeline
              </a>
              <a href="#frames" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-white">
                Frames
              </a>
              <a
                href={PDF_SYLLABUS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <FileText className="h-4 w-4" />
                <span>Open Syllabus PDF</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Split-Screen Hero Section */}
        <section className="relative overflow-hidden border-b border-white/8">
          <VoidCanvas />

          <div className="relative z-10 mx-auto max-w-[1200px] px-6 pb-12 pt-14 lg:px-8 lg:pb-16 lg:pt-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Typographic Anchor */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-xs font-medium text-[#7dd3fc]">
                  B.Tech CSE · AI &amp; ML · Even Semester IV
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                  Every Course &amp; Project in One Place.
                </h1>

                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#b4c6e3] sm:text-base">
                  Explore all 9 subjects, 26 credits, hands-on labs, capstone builds, Open Elective options, and the 14-week Minor Project-II schedule—framed in obsidian black and deep sapphire.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#courses"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <span>Explore Courses</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#38bdf8]/35 bg-[#071124]/80 px-5 py-2.5 text-sm font-medium text-[#dbeafe] transition-colors hover:border-[#38bdf8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <span>View Projects</span>
                  </a>
                </div>

                {/* Live Overall Completion Readout */}
                <div className="mt-10 border-t border-white/10 pt-5">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-[#9fb3d4]">Semester Checklist Progress</span>
                    <span className="font-mono font-semibold tabular-nums text-[#7dd3fc]">
                      {overallProgress.pct}% ({overallProgress.doneTrackable}/{overallProgress.totalTrackable})
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] transition-all duration-300"
                      style={{ width: `${overallProgress.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Right Living Moving Frame Reel */}
              <div className="lg:col-span-7">
                <MovingFrameStage
                  onOpenLightbox={(id) => setLightboxFrameId(id)}
                  motionEnabled={motionEnabled}
                />
              </div>
            </div>

            {/* Full-Width 4-Column Semester Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:grid-cols-4">
              <div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  26
                </p>
                <p className="mt-1 text-xs text-[#9fb3d4]">Total Credits (20L · 0T · 12P)</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  9
                </p>
                <p className="mt-1 text-xs text-[#9fb3d4]">Courses &amp; Co-Curriculars</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                  {overallProgress.doneProjects}/{overallProgress.totalProjects}
                </p>
                <p className="mt-1 text-xs text-[#9fb3d4]">Active Projects Completed</p>
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-semibold text-[#7dd3fc] sm:text-xl">
                  {activeElective.title.split('&')[0].trim()}
                </p>
                <p className="mt-1 text-xs text-[#9fb3d4]">Selected Open Elective-II</p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div className="overflow-hidden border-b border-white/8 bg-[#050a14] py-3.5">
          <div className="animate-marquee flex w-max items-center gap-10 text-xs font-medium text-[#7dd3fc]/80">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 whitespace-nowrap">
                <span>Nand to Tetris-II · Jack Compiler</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>Advanced Machine Learning · Churn Capstone</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>Cloud Computing &amp; DevOps · Terraform &amp; Docker</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>OOP with Java · JDBC Library System</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>Competitive Coding II · 20 DSA Sessions</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>Minor Project-II · Projexa 14-Week Build</span>
                <span aria-hidden="true" className="text-white/20">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Courses Catalog Section */}
        <section id="courses" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#7dd3fc]">Semester IV Curriculum</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                All Courses &amp; What You&apos;ll Build
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9fb3d4] sm:text-base">
                Every subject card highlights its required project or capstone. Click any course to open its full syllabus, lab checklist, textbooks, and notes.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c93ba]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course, code, project..."
                className="w-full rounded-xl border border-white/12 bg-[#060c18] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#64748b] transition-colors focus:border-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-[#38bdf8]"
              />
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-2">
            <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#050a14] p-1">
              {CATEGORY_FILTERS.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                      active
                        ? 'bg-[#112244] text-[#e0f2fe]'
                        : 'text-[#94a3b8] hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#060c18] p-12 text-center">
              <p className="text-sm text-[#b4c6e3]">
                No courses match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                }}
                className="mt-4 rounded-lg border border-[#38bdf8]/40 px-4 py-2 text-xs font-medium text-[#7dd3fc] hover:text-white"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => {
                const frame =
                  VISUAL_FRAMES.find((f) => f.id === course.frameId) || VISUAL_FRAMES[0];
                const prog = getCourseProgress(course);
                const progPct =
                  prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
                const isOEC = course.id === 'open-elective-2';
                const cardBroken = brokenCards[course.id];

                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setActiveCourseId(course.id)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#060c18] text-left transition-colors duration-200 hover:border-[#38bdf8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    {/* Card Moving Frame Header */}
                    <div className="relative h-36 w-full shrink-0 overflow-hidden bg-[#040812]">
                      {cardBroken ? (
                        <div className="h-full w-full bg-gradient-to-br from-[#060f24] via-[#0c214a] to-[#03050a]" />
                      ) : (
                        <img
                          src={frame.src}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenCards((prev) => ({ ...prev, [course.id]: true }))
                          }
                          style={{ objectPosition: frame.focalPosition || 'center 25%' }}
                          className={`h-full w-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100 ${
                            motionEnabled ? frame.motionClass : 'scale-110'
                          }`}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060c18] via-[#060c18]/40 to-transparent"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center gap-2 text-xs text-[#7dd3fc]">
                          <span className="font-mono font-medium">{course.code}</span>
                          <span aria-hidden="true" className="text-white/25">·</span>
                          <span className="text-[#9fb3d4]">{course.category}</span>
                          <span aria-hidden="true" className="text-white/25">·</span>
                          <span className="font-mono tabular-nums text-[#cbd5e1]">
                            {course.credits} Cr
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-white group-hover:text-[#bae6fd]">
                          {isOEC ? `Open Elective-II` : course.title}
                        </h3>
                        {isOEC && (
                          <p className="mt-0.5 text-xs font-medium text-[#60a5fa]">
                            {activeElective.title}
                          </p>
                        )}

                        <p className="mt-3 text-sm leading-relaxed text-[#a8bddc]">
                          {isOEC ? activeElective.capstoneSummary : course.projectHighlight}
                        </p>
                      </div>

                      {/* Bottom Footer & Progress */}
                      <div className="mt-5 border-t border-white/8 pt-4">
                        <div className="flex items-center justify-between text-xs text-[#8ea4c9] tabular-nums">
                          <span>L-T-P {course.ltp} · {course.contactHours}</span>
                          <span className="font-mono text-[#7dd3fc]">
                            {prog.total > 0 ? `${prog.done}/${prog.total}` : 'Open'}
                          </span>
                        </div>

                        {prog.total > 0 && (
                          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-[#38bdf8] transition-all duration-300"
                              style={{ width: `${progPct}%` }}
                            />
                          </div>
                        )}

                        <div className="mt-3 flex items-center justify-between text-xs font-medium text-[#93c5fd] group-hover:text-white">
                          <span>Inspect Syllabus &amp; Labs</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Dedicated Projects & Capstones Section */}
        <div className="border-t border-white/8 bg-[#040812]">
          <ProjectsSection
            selectedElectiveId={state.selectedElectiveId}
            projectStatuses={state.projectStatuses}
            onCycleProjectStatus={handleCycleProjectStatus}
            onOpenCourse={(courseId) => setActiveCourseId(courseId)}
          />
        </div>

        {/* Interactive Open Elective-II Picker */}
        <div className="border-t border-white/8">
          <OpenElectivePicker
            selectedElectiveId={state.selectedElectiveId}
            onSelectElective={handleSelectElective}
          />
        </div>

        {/* Minor Project-II Timeline & Interactive 100-Mark Rubric */}
        <div className="border-t border-white/8 bg-[#040812]">
          <TimelineAndRubric
            completedMilestones={state.completedMilestones}
            onToggleMilestone={handleToggleMilestone}
          />
        </div>

        {/* Moving Frames Gallery */}
        <div className="border-t border-white/8">
          <MotionGalleryStrip
            onOpenLightbox={(id) => setLightboxFrameId(id)}
            motionEnabled={motionEnabled}
            onToggleMotion={() => setMotionEnabled((p) => !p)}
          />
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#03050a]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#8ea4c9] sm:flex-row sm:items-center lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-semibold text-white">
              Limitless IV
            </span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span>B.Tech CSE (AI &amp; ML) Semester IV</span>
            <span aria-hidden="true" className="text-white/20">·</span>
            <span>Progress saved locally in browser</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PDF_SYLLABUS_URL}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              View Source PDF
            </a>
            <button
              type="button"
              onClick={handleResetAll}
              className={`inline-flex items-center gap-1.5 transition-colors ${
                confirmReset ? 'text-[#f87171]' : 'hover:text-white'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{confirmReset ? 'Click again to reset' : 'Reset Progress'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Course Deep-Dive Modal */}
      <CourseModal
        course={activeCourse}
        selectedElectiveId={state.selectedElectiveId}
        onSelectElective={handleSelectElective}
        completedItems={state.completedItems}
        onToggleItem={handleToggleItem}
        notes={activeCourse ? state.courseNotes[activeCourse.id] || '' : ''}
        onUpdateNotes={(val) => {
          if (activeCourse) handleUpdateNotes(activeCourse.id, val);
        }}
        onClose={() => setActiveCourseId(null)}
      />

      {/* Fullscreen Moving Frame Lightbox */}
      <FrameLightbox
        frameId={lightboxFrameId}
        onClose={() => setLightboxFrameId(null)}
        onSelect={(id) => setLightboxFrameId(id)}
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled((p) => !p)}
      />
    </div>
  );
}
