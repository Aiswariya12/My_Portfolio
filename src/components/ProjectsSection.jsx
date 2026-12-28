import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { projects, projectUsesSkill } from '../data/portfolioData';
import {
  EASE_EDITORIAL,
  SectionHeader,
  SpotlightCard,
  TiltFrame,
} from './MotionPrimitives';
import { ProjectPreviewSwitch } from './ProjectPreviews';

const filters = ['All', 'Java 17', 'MySQL', 'PostgreSQL'];

export function ProjectsSection({ onSelectProject, highlightedSkill, onClearSkill }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = project.filterTags.includes(activeFilter);
    const matchesSkill = projectUsesSkill(project, highlightedSkill);
    return matchesFilter && matchesSkill;
  });

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Selected Work"
              title="Full-stack systems built with"
              italicWord="real depth"
              description="Each platform combines Spring Boot 3 RESTful APIs, Spring Security with JWT, Hibernate ORM, relational databases, and responsive React.js interfaces."
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center -mt-6 md:mt-0 md:mb-16 max-w-full overflow-x-auto">
            <div className="inline-flex flex-nowrap items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-sm">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative whitespace-nowrap rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-white dark:text-[#081211]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Skill Filter Chip */}
        <AnimatePresence>
          {highlightedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--accent-ink)]"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Showing projects using “{highlightedSkill}”</span>
              <button
                type="button"
                onClick={onClearSkill}
                className="ml-1 underline underline-offset-2 hover:opacity-80"
              >
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Cards */}
        <motion.div layout className="space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                >
                  <SpotlightCard className="p-5 sm:p-7 lg:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
                      {/* Text Content Column */}
                      <div
                        className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="font-serif italic text-xl text-[var(--accent-ink)]">
                            {project.index}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                            {project.category}
                          </span>
                          <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                            {project.featuredTag}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-[1.85rem] font-bold tracking-[-0.025em] text-[var(--ink)]">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--accent-ink)]">
                          {project.subtitle}
                        </p>

                        <p className="mt-4 text-[14.5px] leading-[1.68] text-[var(--ink-secondary)]">
                          {project.summary}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {project.modules.slice(0, 3).map((mod) => (
                            <li
                              key={mod.title}
                              className="flex items-start gap-2.5 text-[13.5px] text-[var(--ink-secondary)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                              <span>
                                <strong className="font-semibold text-[var(--ink)]">
                                  {mod.title}:
                                </strong>{' '}
                                {mod.detail}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack Pills */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#081211] shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            >
                              <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/80 dark:bg-[#081211]/70 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-white dark:bg-[#081211]" />
                              </span>
                              <span>Live Demo</span>
                              <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                          >
                            <span>View Architecture &amp; Case Study</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        </div>
                      </div>

                      {/* Interactive Preview Column */}
                      <div
                        className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                      >
                        <TiltFrame maxTilt={3.2}>
                          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 p-3 sm:p-5">
                            <ProjectPreviewSwitch projectId={project.id} />
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                              <span className="font-mono text-[10.5px] text-[var(--ink-muted)]">
                                Stack: {project.javaVersion} · Spring Boot 3 · {project.database}
                              </span>
                              <span className="font-mono text-[10.5px] text-[var(--accent-ink)]">
                                Try interacting above
                              </span>
                            </div>
                          </div>
                        </TiltFrame>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {visibleProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-10 text-center">
            <p className="text-sm text-[var(--ink-secondary)]">
              No projects match the combined filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                onClearSkill();
              }}
              className="mt-3 text-sm font-semibold text-[var(--accent-ink)] underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
