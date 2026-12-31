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
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.48, delay: idx * 0.06, ease: EASE_EDITORIAL }}
      className="h-full"
    >
      <Scroll3DObject
        depth={idx === 1 ? 26 : 16}
        tiltY={idx === 0 ? 3.5 : idx === 2 ? -3.5 : 0}
        tiltX={3}
        className="h-full"
      >
        <TiltFrame maxTilt={4.2} className="h-full">
          <SpotlightCard className="group/card h-full rounded-[24px] overflow-hidden border-[var(--border-strong)]/80 hover:border-[#37D6D0]/55 transition-all duration-300">
            <div className="flex h-full flex-col">
              {/* Edge-to-Edge Live Screenshot Preview */}
              <button
                type="button"
                onClick={onOpen}
                aria-label={`Inspect ${project.name} case study`}
                className="relative block w-full aspect-[16/10] shrink-0 overflow-hidden bg-[#041422] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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

                {/* Soft optical bottom scrim melting preview into glass card body */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051828]/82 via-[#051828]/14 to-[#051828]/24 transition-opacity duration-300 group-hover/card:opacity-80"
                />

                {/* Floating Index & Database Pills */}
                <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-[#041422]/75 backdrop-blur-md px-2.5 py-0.5 font-serif italic text-sm leading-none text-[#A5F3E5]">
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#37D6D0]/35 bg-[#041422]/75 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A5F3E5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#37D6D0]" />
                    {project.database}
                  </span>
                </div>

                {/* Hover Inspect Pill */}
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#041422]/80 backdrop-blur-md px-3 py-1 font-mono text-[10px] font-medium text-[#F8FCFF] opacity-0 translate-y-1.5 transition-all duration-300 group-hover/card:opacity-100 group-hover/card:translate-y-0">
                  <Maximize2 className="h-3 w-3" />
                  <span>Inspect</span>
                </span>
              </button>

              {/* Clean Equal-Height Editorial Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                  {project.category}
                </p>

                <h3 className="mt-1.5 text-xl sm:text-[1.35rem] font-bold tracking-[-0.025em] text-[var(--ink)] leading-tight">
                  {project.name}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-[var(--ink-muted)]">
                  {project.subtitle}
                </p>

                <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
                  {project.summary}
                </p>

                {/* Top 3 Core Highlights */}
                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Compact Tech Stack Chips */}
                <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                {/* Dead-Level Bottom Action Bar */}
                <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[var(--border)]">
                  <div className="flex items-center gap-2 min-w-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-3.5 py-1.5 text-xs font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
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
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onOpen}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-ink)] hover:opacity-80 transition-opacity whitespace-nowrap"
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
      className="section-divider relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeader
              eyebrow="Selected Projects · 1600m"
              title="Discover My Digital"
              italicWord="Creations"
              description="Production full-stack platforms built with Spring Boot 3, Spring Security, JWT authentication, Hibernate ORM, relational databases, and React.js."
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

        {/* Sleek Equal-Height 3-Column Glass Showcase Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-6 items-stretch ${
            visibleProjects.length === 1
              ? 'max-w-lg mx-auto'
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
