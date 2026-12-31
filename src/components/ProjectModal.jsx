import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Github,
  Monitor,
  PlayCircle,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { ProjectPreviewSwitch } from './ProjectPreviews';

export function ProjectModal({ project, onClose, onSelectProject }) {
  const [viewMode, setViewMode] = useState('screenshot');

  useEffect(() => {
    setViewMode('screenshot');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const idx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    idx >= 0 ? projects[(idx - 1 + projects.length) % projects.length] : null;
  const nextProject =
    idx >= 0 ? projects[(idx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 sm:px-7 py-4 bg-[var(--bg-subtle)]/55">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--accent-ink)]">
                  <span>Project {project.index}</span>
                  <span>·</span>
                  <span>{project.category}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]"
                >
                  {project.name}
                </h2>
                <p className="text-sm text-[var(--ink-secondary)]">{project.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub repository`}
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-3.5 py-2 text-xs font-bold text-[#061B2C] hover:brightness-105 transition-all whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Live Site</span>
                    <span className="sm:hidden">Live</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project case study"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
              {/* Architecture Flow Strip */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  Request &amp; Data Flow
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  {project.architecture.map((step, i) => (
                    <div key={step} className="inline-flex items-center gap-2">
                      <span className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-ink)]">
                        {step}
                      </span>
                      {i < project.architecture.length - 1 && (
                        <ChevronRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggle Between Live Screenshot & Interactive Simulator */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Station Display
                  </span>
                  <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('screenshot')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        viewMode === 'screenshot'
                          ? 'bg-[var(--accent)] text-[#061B2C]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span>Live Screenshot</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('demo')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        viewMode === 'demo'
                          ? 'bg-[var(--accent)] text-[#061B2C]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>Interactive Demo</span>
                    </button>
                  </div>
                </div>

                {viewMode === 'screenshot' && project.screenshot ? (
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#041422] shadow-lg">
                    <img
                      src={project.screenshot}
                      alt={`${project.name} live screenshot`}
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-3 sm:p-5">
                    <ProjectPreviewSwitch projectId={project.id} scope="modal" />
                  </div>
                )}
              </div>

              {/* Resume Highlights */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  Implementation Highlights
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Modules Grid */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  Key Modules
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.modules.map((mod) => (
                    <div
                      key={mod.title}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/45 p-3.5"
                    >
                      <p className="text-sm font-semibold text-[var(--ink)]">
                        {mod.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {mod.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Stack */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2.5">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/55 px-5 sm:px-7 py-3.5 gap-3">
              <button
                type="button"
                onClick={() => prevProject && onSelectProject(prevProject)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="truncate max-w-[110px] sm:max-w-none">
                  {prevProject?.name}
                </span>
              </button>

              <button
                type="button"
                onClick={() => nextProject && onSelectProject(nextProject)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <span className="truncate max-w-[110px] sm:max-w-none">
                  {nextProject?.name}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
