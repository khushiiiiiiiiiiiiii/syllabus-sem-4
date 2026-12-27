import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { BASE_PROJECTS, type ProjectItem } from '../data/semesterData';

export type ProjectStatus = 'not_started' | 'in_progress' | 'completed';

interface ProjectsSectionProps {
  selectedElectiveId: string;
  projectStatuses: Record<string, ProjectStatus>;
  onCycleProjectStatus: (projectId: string) => void;
  onOpenCourse: (courseId: string) => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'Capstone', label: 'Capstones' },
  { id: 'Minor Project', label: 'Minor Project' },
  { id: 'Lab Project', label: 'Lab Builds' },
  { id: 'Portfolio', label: 'Portfolio' },
  { id: 'Elective Capstone', label: 'Electives' },
] as const;

export function ProjectsSection({
  selectedElectiveId,
  projectStatuses,
  onCycleProjectStatus,
  onOpenCourse,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>('all');

  const visibleProjects = useMemo(() => {
    const items = BASE_PROJECTS.filter((project) => {
      if (filter === 'all') {
        // Show all core projects plus only the user's selected Open Elective capstone by default
        if (project.isElectiveId && project.isElectiveId !== selectedElectiveId) {
          return false;
        }
        return true;
      }
      return project.type === filter;
    });
    return items;
  }, [filter, selectedElectiveId]);

  const counts = useMemo(() => {
    const activeSet = BASE_PROJECTS.filter(
      (p) => !p.isElectiveId || p.isElectiveId === selectedElectiveId
    );
    let completed = 0;
    let inProgress = 0;
    activeSet.forEach((p) => {
      const st = projectStatuses[p.id] || 'not_started';
      if (st === 'completed') completed += 1;
      if (st === 'in_progress') inProgress += 1;
    });
    return { total: activeSet.length, completed, inProgress };
  }, [projectStatuses, selectedElectiveId]);

  const renderStatusLabel = (status: ProjectStatus) => {
    if (status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7dd3fc]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Completed
        </span>
      );
    }
    if (status === 'in_progress') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60a5fa]">
          <Clock className="h-3.5 w-3.5" />
          In Progress
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94a3b8]">
        <Circle className="h-3.5 w-3.5" />
        Not Started
      </span>
    );
  };

  return (
    <section id="projects" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#7dd3fc]">Deliverables &amp; Builds</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Semester Projects &amp; Capstones
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9fb3d4] sm:text-base">
            Every graded project, capstone system, and portfolio deliverable specified in your syllabus. Click any status button to cycle progress.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-4 text-sm text-[#cbd5e1] tabular-nums">
          <span>
            <strong className="font-mono text-white">{counts.completed}</strong> / {counts.total} done
          </span>
          <span aria-hidden="true" className="text-white/20">·</span>
          <span>
            <strong className="font-mono text-[#7dd3fc]">{counts.inProgress}</strong> active
          </span>
        </div>
      </div>

      {/* Interactive Filter Segmented Bar */}
      <div className="mt-7 flex items-center gap-1.5 overflow-x-auto pb-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#050a14] p-1">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                  active
                    ? 'bg-[#112244] text-[#e0f2fe]'
                    : 'text-[#94a3b8] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project: ProjectItem) => {
          const status = projectStatuses[project.id] || 'not_started';
          const isSelectedElective =
            project.isElectiveId && project.isElectiveId === selectedElectiveId;

          return (
            <article
              key={project.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 ${
                status === 'completed'
                  ? 'border-[#38bdf8]/40 bg-[#0a162d]'
                  : isSelectedElective
                  ? 'border-[#2563eb]/45 bg-[#081226]'
                  : 'border-white/10 bg-[#070d1b] hover:border-[#38bdf8]/35'
              }`}
            >
              <div>
                {/* Unboxed metadata line */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7dd3fc]">
                    <span className="font-mono font-medium">{project.courseCode}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#9fb3d4]">{project.type}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-[#9fb3d4]">{project.mappedCO}</span>
                    {isSelectedElective && (
                      <>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-[#bae6fd]">Selected Track</span>
                      </>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#60a5fa]">
                  {project.courseTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#b4c6e3]">
                  {project.summary}
                </p>

                {/* Deliverables list */}
                <div className="mt-5 border-t border-white/8 pt-4">
                  <p className="text-xs font-medium text-[#7dd3fc]">Key Deliverables</p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#dbeafe]">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38bdf8]"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Rubric weights when specified in PDF */}
                {project.rubric && (
                  <div className="mt-5 border-t border-white/8 pt-4">
                    <p className="text-xs font-medium text-[#7dd3fc]">Evaluation Breakdown</p>
                    <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#cbd5e1] tabular-nums">
                      {project.rubric.map((r) => (
                        <span key={r.label}>
                          {r.label}{' '}
                          <span className="font-mono font-semibold text-white">
                            {r.weight}%
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tools unboxed text line */}
                <p className="mt-4 text-xs text-[#8ea4c9]">
                  Stack: {project.tools.join(' · ')}
                </p>
              </div>

              {/* Action row */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/8 pt-4">
                <button
                  type="button"
                  onClick={() => onCycleProjectStatus(project.id)}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-white/12 bg-[#0b152a] px-3.5 py-2 transition-colors hover:border-[#38bdf8]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  {renderStatusLabel(status)}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCourse(project.courseId)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#93c5fd] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  <span>Course Syllabus</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
