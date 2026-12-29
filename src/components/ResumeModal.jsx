import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  certifications,
  extracurricular,
  profile,
  projects,
  skillGroups,
  timelineItems,
} from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const internship = timelineItems.find((t) => t.id === 'jspiders');
  const education = timelineItems.filter((t) => t.type === 'Education');

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-elevated)]"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-3.5">
              <span
                id="resume-modal-title"
                className="font-mono text-xs font-medium text-[var(--ink)]"
              >
                Resume Preview — {profile.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#081211] hover:opacity-90 transition-opacity"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:text-[var(--accent-ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Sheet */}
            <div className="overflow-y-auto bg-neutral-100 dark:bg-[#0d1117] p-4 sm:p-8">
              <article
                id="printable-resume"
                className="mx-auto max-w-2xl rounded-lg bg-white text-neutral-900 shadow-md border border-neutral-200 p-6 sm:p-10 text-[12.5px] leading-relaxed"
              >
                <header className="text-center border-b border-neutral-300 pb-4">
                  <h1 className="text-2xl font-bold tracking-tight text-neutral-950 font-serif">
                    {profile.name}
                  </h1>
                  <p className="mt-1 text-[11.5px] text-neutral-700">
                    {profile.email} &nbsp;|&nbsp; {profile.phone}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-neutral-700">
                    {profile.linkedinUrl && (
                      <>
                        <a
                          href={profile.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-700 underline underline-offset-2"
                        >
                          LinkedIn
                        </a>
                        {' '}&nbsp;|&nbsp;{' '}
                      </>
                    )}
                    {profile.githubUrl && (
                      <>
                        <a
                          href={profile.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-700 underline underline-offset-2"
                        >
                          GitHub
                        </a>
                        {' '}&nbsp;|&nbsp;{' '}
                      </>
                    )}
                    {profile.location}
                  </p>
                </header>

                <section className="mt-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                    Professional Summary
                  </h2>
                  <p className="mt-2 text-neutral-800">{profile.summary}</p>
                </section>

                <section className="mt-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                    Education
                  </h2>
                  <div className="mt-2 space-y-2">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                        <div>
                          <p className="font-semibold text-neutral-950">{edu.title}</p>
                          <p className="text-neutral-700">{edu.organization}</p>
                        </div>
                        <span className="shrink-0 text-neutral-700">{edu.period}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                    Technical Skills
                  </h2>
                  <ul className="mt-2 space-y-1 text-neutral-800">
                    {skillGroups.map((g) => (
                      <li key={g.id}>
                        <span className="font-semibold text-neutral-950">
                          {g.category}:
                        </span>{' '}
                        {g.items.join(', ')}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-4">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                    Projects
                  </h2>
                  <div className="mt-2 space-y-3">
                    {projects.map((p) => (
                      <div key={p.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-neutral-950">
                            {p.name} – {p.subtitle}
                          </p>
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-medium text-teal-700 underline underline-offset-2"
                            >
                              Live Demo
                            </a>
                          )}
                        </div>
                        <p className="italic text-[11.5px] text-neutral-700">
                          Tech Stack: {p.techStack.join(' | ')}
                        </p>
                        <ul className="mt-1 list-disc pl-5 space-y-0.5 text-neutral-800">
                          {p.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {internship && (
                  <section className="mt-4">
                    <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                      Internship Experience
                    </h2>
                    <div className="mt-2">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                        <p className="font-semibold text-neutral-950">
                          {internship.title} – {internship.organization}
                        </p>
                        <span className="shrink-0 text-neutral-700">
                          {internship.period}
                        </span>
                      </div>
                      <p className="italic text-[11.5px] text-neutral-700">
                        {internship.meta}
                      </p>
                      <ul className="mt-1 list-disc pl-5 space-y-0.5 text-neutral-800">
                        {internship.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </section>
                )}

                <section className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                      Certifications
                    </h2>
                    <ul className="mt-2 list-disc pl-5 space-y-0.5 text-neutral-800">
                      {certifications.map((c) => (
                        <li key={c.id}>
                          {c.title} – {c.issuer}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-300 pb-1 text-neutral-900">
                      Extracurricular Activities
                    </h2>
                    <p className="mt-2 text-neutral-800">
                      <span className="font-semibold text-neutral-950">
                        {extracurricular.title}:
                      </span>{' '}
                      {extracurricular.description}
                    </p>
                  </div>
                </section>
              </article>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
