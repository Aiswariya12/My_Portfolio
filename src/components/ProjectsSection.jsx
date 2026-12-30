import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { projects, projectUsesSkill } from '../data/portfolioData';
import {
  EASE_EDITORIAL,
  SectionHeader,
  SpotlightCard,
  TiltFrame,
} from './MotionPrimitives';
import { ProjectCardArt } from './ProjectCardArt';
import { Scroll3DObject } from './Scroll3D';

const filters = ['All', 'Java 17', 'MySQL', 'PostgreSQL'];

export function ProjectsSection({ onSelectProject, highlightedSkill, onClearSkill }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = project.filterTags.includes(activeFilter);
    const matchesSkill = projectUsesSkill(project, highlightedSkill);
    return matchesFilter && matchesSkill;
  });

  return (
    <section
      id="projects"
      className="section-divider relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Projects · 1600m"
              title="Discover My Digital"
              italicWord="Creations"
              description="Floating underwater research stations—each built full-stack with Spring Boot 3, Spring Security, JWT authentication, Hibernate ORM, relational databases, and React.js."
            />
          </div>

          <div className="flex items-center -mt-6 lg:mt-0 lg:mb-16 max-w-full">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-2xl sm:rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] backdrop-blur-xl p-1 shadow-sm">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative whitespace-nowrap rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-[#061B2C]'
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

        <AnimatePresence>
          {highlightedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--accent-ink)]"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Showing stations using “{highlightedSkill}”</span>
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

        {/* Floating Glass Island Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const expanded = expandedId === project.id;
              const tiltDir = idx % 3 === 0 ? 6.5 : idx % 3 === 2 ? -6.5 : 0;
              const depthOffset = idx % 3 === 1 ? 18 : 30;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                  className="h-full"
                >
                  <Scroll3DObject depth={depthOffset} tiltY={tiltDir} tiltX={4} className="h-full">
                    <TiltFrame maxTilt={3.5} className="h-full">
                      <SpotlightCard className="group h-full flex flex-col">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Inspect ${project.name} architecture and interactive demo`}
                          className="relative block w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                        >
                          <ProjectCardArt project={project} />
                        </button>

                        <div className="flex flex-1 flex-col p-4 sm:p-6">
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                              {project.stationCode} // {project.javaVersion.toUpperCase()}
                            </span>
                            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                              {project.database}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent-ink)] transition-colors">
                            {project.name}
                          </h3>
                          <p className="mt-0.5 text-[13px] font-medium text-[var(--ink-secondary)]">
                            {project.subtitle}
                          </p>

                          <p className="mt-3 text-[13.5px] leading-[1.64] text-[var(--ink-muted)] line-clamp-4 min-h-[5.5rem]">
                            {project.summary}
                          </p>

                          {/* Tech Stack Capsules */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Expandable Key Features Drawer */}
                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={() => setExpandedId(expanded ? null : project.id)}
                              aria-expanded={expanded}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ink)] hover:opacity-85 transition-opacity"
                            >
                              <span>{expanded ? 'Hide Key Features' : 'View Key Features'}</span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                  expanded ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {expanded && (
                                <motion.ul
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                                  className="mt-2.5 space-y-1.5 overflow-hidden border-t border-[var(--border)] pt-2.5"
                                >
                                  {project.features.map((feat) => (
                                    <li
                                      key={feat}
                                      className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Docked Action Bar: Live Demo + GitHub + Case Study */}
                          <div className="mt-auto pt-5">
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-4 border-t border-[var(--border)]">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-shimmer flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-2.5 sm:px-3 py-2 text-[11px] sm:text-[11.5px] font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#061B2C]" />
                                  <span>Live Demo</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                              {project.githubUrl && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${project.name} GitHub repository`}
                                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-2.5 sm:px-3 py-2 text-[11px] sm:text-[11.5px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                title="Open interactive demo & architecture"
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--accent-ink)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </TiltFrame>
                  </Scroll3DObject>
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
