import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Maximize2,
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

function ProjectShowcaseCard({ project, idx, onOpen }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_EDITORIAL }}
      className="h-full"
    >
      <Scroll3DObject
        depth={idx === 1 ? 22 : 14}
        tiltY={idx === 0 ? 3 : idx === 2 ? -3 : 0}
        tiltX={2.5}
        className="h-full"
      >
        <TiltFrame maxTilt={4} className="h-full">
          <SpotlightCard className="group/card h-full rounded-[22px] overflow-hidden border-[var(--border-strong)]/80 hover:border-[var(--accent)] transition-all duration-300">
            <div className="flex h-full flex-col">
              {/* Compact Edge-to-Edge Live Screenshot Preview */}
              <button
                type="button"
                onClick={onOpen}
                aria-label={`Inspect ${project.name} case study`}
                className="relative block w-full h-36 sm:h-40 shrink-0 overflow-hidden bg-[#041422] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {!imgError && project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt={`${project.name} live application screenshot`}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
                  />
                ) : (
                  <ProjectCardArt project={project} />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051828]/78 via-[#051828]/12 to-[#051828]/22 transition-opacity duration-300 group-hover/card:opacity-75"
                />

                <div className="pointer-events-none absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-white/25 bg-[#041422]/75 backdrop-blur-md px-2 py-0.5 font-serif italic text-xs leading-none text-[#A5F3E5]">
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#37D6D0]/35 bg-[#041422]/75 backdrop-blur-md px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#A5F3E5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#37D6D0]" />
                    {project.database}
                  </span>
                </div>

                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#041422]/82 backdrop-blur-md px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#F8FCFF] opacity-0 translate-y-1 transition-all duration-300 group-hover/card:opacity-100 group-hover/card:translate-y-0">
                  <Maximize2 className="h-2.5 w-2.5" />
                  <span>Inspect</span>
                </span>
              </button>

              {/* Compact Equal-Height Editorial Body */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                  {project.category}
                </p>

                <h3 className="mt-1 text-lg sm:text-[1.2rem] font-bold tracking-[-0.025em] text-[var(--ink)] leading-tight">
                  {project.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)] truncate">
                  {project.subtitle}
                </p>

                <p className="mt-2.5 text-[12.5px] sm:text-[13px] leading-[1.58] text-[var(--ink-secondary)] line-clamp-2">
                  {project.summary}
                </p>

                {/* Top 2 Core Highlights */}
                <ul className="mt-3 space-y-1">
                  {project.features.slice(0, 2).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-1.5 text-[12px] leading-snug text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Compact Tech Stack Chips */}
                <div className="mt-3 mb-3.5 flex flex-wrap gap-1">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2 py-0.5 font-mono text-[9.5px] font-medium text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[9.5px] font-medium text-[var(--accent-ink)]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Dead-Level Bottom Action Bar */}
                <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[var(--border)]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-3 py-1 text-[11.5px] font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
                      >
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
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/80 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onOpen}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11.5px] font-semibold text-[var(--accent-ink)] hover:opacity-80 transition-opacity whitespace-nowrap"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </TiltFrame>
      </Scroll3DObject>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject, highlightedSkill, onClearSkill }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = projects.filter((project) => {
    const matchesFilter = project.filterTags.includes(activeFilter);
    const matchesSkill = projectUsesSkill(project, highlightedSkill);
    return matchesFilter && matchesSkill;
  });

  return (
    <section
      id="projects"
      className="section-divider relative py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 md:mb-10">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeader
              eyebrow="Selected Projects · 1600m"
              title="Discover My Digital"
              italicWord="Creations"
              description="Production full-stack platforms built with Spring Boot 3, Spring Security, JWT, Hibernate ORM, and React.js."
            />
          </div>

          <div className="flex items-center shrink-0 max-w-full">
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
                        ? 'text-white dark:text-[#061B2C]'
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
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--accent-ink)]"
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

        {/* Sleek Compact 3-Column Equal-Height Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 items-stretch ${
            visibleProjects.length === 1
              ? 'max-w-md mx-auto'
              : visibleProjects.length === 2
              ? 'md:grid-cols-2 max-w-4xl mx-auto'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectShowcaseCard
                key={project.id}
                project={project}
                idx={idx}
                onOpen={() => onSelectProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visibleProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center">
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
