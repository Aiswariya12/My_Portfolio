import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers, Sparkles } from 'lucide-react';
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

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = project.filterTags.includes(activeFilter);
    const matchesSkill = projectUsesSkill(project, highlightedSkill);
    return matchesFilter && matchesSkill;
  });

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading + Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Selected Work"
              title="Full-stack apps crafted for"
              italicWord="real users"
              description="Deployed end-to-end with Spring Boot 3, Spring Security + JWT, Hibernate ORM, relational databases, and React.js. Open any card for the full interactive demo and architecture."
            />
          </div>

          <div className="flex items-center -mt-6 lg:mt-0 lg:mb-16 max-w-full">
            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-2xl sm:rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1 shadow-sm">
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

        {/* New 3-Column Browser-Mockup Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const coreStack = project.techStack.slice(0, 4);
              const extraCount = project.techStack.length - coreStack.length;
              const tiltDir = idx % 3 === 0 ? 7 : idx % 3 === 2 ? -7 : 0;
              const depthOffset = idx % 3 === 1 ? 18 : 34;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className="h-full"
                >
                  <Scroll3DObject depth={depthOffset} tiltY={tiltDir} tiltX={4.5} className="h-full">
                    <TiltFrame maxTilt={3.5} className="h-full">
                    <SpotlightCard className="group h-full flex flex-col">
                      {/* Bespoke Browser Frame Visual (Click opens interactive Case Study) */}
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Open ${project.name} interactive case study`}
                        className="relative block w-full text-left overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                      >
                        <ProjectCardArt project={project} />
                      </button>

                      {/* Clean Scannable Card Body */}
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-serif italic text-lg leading-none text-[var(--accent-ink)]">
                              {project.index}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] truncate">
                              {project.category.split(' · ')[0]}
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                            {project.database}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--accent-ink)] transition-colors">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 text-[13px] font-medium text-[var(--ink-secondary)]">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-[13.5px] leading-[1.62] text-[var(--ink-muted)] line-clamp-3">
                          {project.summary}
                        </p>

                        {/* Compact Stack Row */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {coreStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ink-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span
                              title={project.techStack.slice(4).join(', ')}
                              className="rounded-md border border-dashed border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-muted)]"
                            >
                              +{extraCount}
                            </span>
                          )}
                        </div>

                        {/* Docked Bottom Action Bar (aligned across all 3 cards) */}
                        <div className="mt-auto pt-5">
                          <div className="flex flex-wrap min-[360px]:flex-nowrap items-center gap-2 sm:gap-2.5 pt-4 border-t border-[var(--border)]">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-shimmer flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-3 sm:px-4 py-2.5 text-[11.5px] sm:text-xs font-semibold text-white dark:text-[#081211] shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap"
                              >
                                <span className="relative flex h-1.5 w-1.5">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/80 dark:bg-[#081211]/70 opacity-75" />
                                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white dark:bg-[#081211]" />
                                </span>
                                <span>Live Demo</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 sm:px-4 py-2.5 text-[11.5px] sm:text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] whitespace-nowrap"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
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

        {/* Subtle Interactive Demo Callout */}
        {visibleProjects.length > 0 && (
          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[var(--ink-muted)] font-mono">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>
              Click <strong className="text-[var(--ink-secondary)]">Case Study</strong> on any card to explore the live interactive demo &amp; architecture flow.
            </span>
          </div>
        )}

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
