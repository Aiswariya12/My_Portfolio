import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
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

function getDomain(url) {
  if (!url) return 'research.station';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function ResearchMonitor({ project, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const domain = getDomain(project.liveUrl);

  return (
    <TiltFrame maxTilt={2.6} className="w-full">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Inspect ${project.name} screenshot and interactive case study`}
        className="group/mon relative block w-full overflow-hidden rounded-2xl border border-[#A5F3E5]/20 bg-[#041422] text-left shadow-[0_24px_64px_-18px_rgba(2,10,18,0.72),0_0_0_1px_rgba(255,255,255,0.06)] transition-all duration-500 hover:border-[#37D6D0]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        {/* Brushed Titanium Research Console Top Bar */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#071f32]/95 px-4 py-2.5">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#37D6D0]/75" />
          </div>

          <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md border border-white/10 bg-[#030e18]/70 px-2.5 py-1 font-mono text-[10.5px] text-[#DCEFF8]/85">
            <Lock className="h-3 w-3 shrink-0 text-[#37D6D0]/85" />
            <span className="truncate">{domain}</span>
          </div>

          <div className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#37D6D0]/30 bg-[#37D6D0]/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#A5F3E5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#37D6D0]" />
            Live View
          </div>
        </div>

        {/* Real Production App Screenshot (16:9 wide display frame) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061B2C]">
          {!imgError && project.screenshot ? (
            <img
              src={project.screenshot}
              alt={`${project.name} live application screenshot`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/mon:scale-[1.03]"
            />
          ) : (
            <ProjectCardArt project={project} />
          )}

          {/* Subtle luxury optical glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#061B2C]/35 via-transparent to-white/10 opacity-75 transition-opacity duration-500 group-hover/mon:opacity-45"
          />

          {/* Expand / Case Study Overlay Pill */}
          <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#041422]/78 backdrop-blur-md px-2.5 sm:px-3 py-1 sm:py-1.5 font-mono text-[9.5px] sm:text-[10.5px] font-medium text-[#F8FCFF] opacity-90 shadow-lg transition-all duration-300 group-hover/mon:bg-[#087EAB]/90 group-hover/mon:opacity-100">
            <Maximize2 className="h-3 w-3" />
            <span>Inspect Station</span>
          </span>
        </div>
      </button>
    </TiltFrame>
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
      className="section-divider relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-18">
          <div className="max-w-2xl">
            <SectionHeader
              eyebrow="Featured Research Displays · 1600m"
              title="Discover My Digital"
              italicWord="Creations"
              description="Three production full-stack platforms captured live—each architected with Spring Boot 3, Spring Security, JWT authentication, Hibernate ORM, relational databases, and React.js."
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
              className="mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--accent-ink)]"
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

        {/* Commanding Alternating Underwater Research Display Panels */}
        <motion.div layout className="space-y-10 sm:space-y-14">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                >
                  <Scroll3DObject
                    depth={20}
                    tiltY={reversed ? -2.8 : 2.8}
                    tiltX={2.8}
                  >
                    <SpotlightCard className="p-5 sm:p-7 lg:p-9 rounded-[26px]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                        {/* Large 7-Col Screenshot Monitor Display */}
                        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                          <ResearchMonitor
                            project={project}
                            onOpen={() => onSelectProject(project)}
                          />
                        </div>

                        {/* Spacious 5-Col Specification Panel */}
                        <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                          <div className="flex flex-wrap items-center gap-2.5 mb-3">
                            <span className="font-serif italic text-2xl leading-none text-[var(--accent-ink)]">
                              {project.index}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                              {project.category}
                            </span>
                            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                              {project.database}
                            </span>
                          </div>

                          <h3 className="text-2xl sm:text-[1.95rem] font-bold tracking-[-0.025em] text-[var(--ink)]">
                            {project.name}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[var(--accent-ink)]">
                            {project.subtitle}
                          </p>

                          <p className="mt-4 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                            {project.summary}
                          </p>

                          {/* Key Features (Always Clearly Visible) */}
                          <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                            {project.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-[13px] text-[var(--ink-secondary)]"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Technology Labels */}
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Functional Action Row */}
                          <div className="mt-7 flex flex-wrap items-center gap-2.5">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#061B2C]" />
                                <span>Live Demo</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
                              >
                                <Github className="h-3.5 w-3.5" />
                                <span>GitHub</span>
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-xs sm:text-[13px] font-semibold text-[var(--accent-ink)] hover:opacity-80 transition-opacity whitespace-nowrap"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Scroll3DObject>
                </motion.article>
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
