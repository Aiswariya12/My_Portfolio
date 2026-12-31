import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  certifications,
  educationList,
  extracurricular,
  internship,
  profile,
  projects,
  skillGroups,
} from '../data/portfolioData';
import { copyToClipboard } from '../utils/helpers';
import { EASE_EDITORIAL } from './MotionPrimitives';

export function ResumeModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);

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

  const handleCopyEmail = async () => {
    try {
      await copyToClipboard(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          id="resume-modal-root"
          className="fixed inset-0 z-[95] flex items-center justify-center p-2.5 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="resume-backdrop fixed inset-0 bg-[#031320]/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="resume-shell relative z-10 flex max-h-[92svh] w-full max-w-[860px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-2xl shadow-[var(--shadow-elevated)]"
          >
            {/* Responsive Executive Toolbar */}
            <div className="resume-toolbar flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/85 px-3.5 sm:px-5 py-2.5 sm:py-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  <FileText className="h-3.5 w-3.5" />
                </span>
                <span
                  id="resume-modal-title"
                  className="truncate text-xs sm:text-sm font-semibold text-[var(--ink)]"
                >
                  {profile.name}
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--accent-ink)]">
                  A4 · ATS Ready
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 sm:px-3 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy Email'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-shimmer inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-3 sm:px-4 text-[11.5px] font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-all duration-300 hover:rotate-90 hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean A4 Paper Stage */}
            <div className="resume-scroll-stage overflow-y-auto bg-[#d8ecf5]/70 dark:bg-[#081726] p-3 sm:p-6">
              <article
                id="printable-resume"
                className="mx-auto w-full max-w-[760px] rounded-xl bg-white text-[#0b1f2e] shadow-[0_18px_48px_-14px_rgba(4,24,40,0.28)] border border-[#cfe3ee] p-5 sm:p-9 text-[11.5px] sm:text-[12px] leading-[1.52]"
              >
                {/* Header */}
                <header className="pb-4 border-b-2 border-[#087EAB]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <h1 className="text-2xl sm:text-[1.9rem] font-extrabold tracking-tight text-[#061B2C] leading-none">
                        {profile.name}
                      </h1>
                      <p className="mt-1 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#087EAB]">
                        {profile.role}
                      </p>
                    </div>
                    <p className="inline-flex items-center gap-1 text-[11px] text-[#35546a]">
                      <MapPin className="h-3 w-3 shrink-0 text-[#087EAB]" />
                      <span>{profile.location}</span>
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#244358]">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1 hover:text-[#087EAB]"
                    >
                      <Mail className="h-3 w-3 text-[#087EAB]" />
                      <span>{profile.email}</span>
                    </a>
                    <a
                      href={`tel:${profile.phone}`}
                      className="inline-flex items-center gap-1 hover:text-[#087EAB]"
                    >
                      <Phone className="h-3 w-3 text-[#087EAB]" />
                      <span>{profile.phone}</span>
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#066a91] underline underline-offset-2"
                    >
                      <Linkedin className="h-3 w-3" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#066a91] underline underline-offset-2"
                    >
                      <Github className="h-3 w-3" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </header>

                {/* Professional Summary */}
                <section className="mt-4">
                  <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                    Professional Summary
                  </h2>
                  <p className="mt-1.5 text-[#1f3d52] leading-[1.58]">{profile.summary}</p>
                </section>

                {/* Education */}
                <section className="mt-4">
                  <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                    Education
                  </h2>
                  <div className="mt-2 space-y-2">
                    {educationList.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4"
                      >
                        <div>
                          <p className="font-bold text-[#061B2C]">{edu.degree}</p>
                          <p className="text-[#35546a]">{edu.institution}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#066a91] tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Technical Skills */}
                <section className="mt-4">
                  <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                    Technical Skills
                  </h2>
                  <div className="mt-2 space-y-1">
                    {skillGroups.map((g) => (
                      <div
                        key={g.id}
                        className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-0.5 sm:gap-3"
                      >
                        <span className="font-bold text-[#061B2C]">{g.category}:</span>
                        <span className="text-[#1f3d52]">{g.items.join(', ')}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Projects */}
                <section className="mt-4">
                  <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                    Projects
                  </h2>
                  <div className="mt-2 space-y-2.5">
                    {projects.map((p) => (
                      <div key={p.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-bold text-[#061B2C]">
                            {p.name}{' '}
                            <span className="font-normal text-[#35546a]">— {p.subtitle}</span>
                          </p>
                          <div className="flex items-center gap-2.5 text-[10.5px] font-semibold">
                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#066a91] underline underline-offset-2"
                              >
                                Live Demo
                              </a>
                            )}
                            {p.githubUrl && (
                              <a
                                href={p.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#066a91] underline underline-offset-2"
                              >
                                GitHub
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="font-mono text-[10px] text-[#066a91] mt-0.5">
                          {p.techStack.join(' · ')}
                        </p>
                        <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#1f3d52]">
                          {p.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Internship */}
                {internship && (
                  <section className="mt-4">
                    <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                      Internship Experience
                    </h2>
                    <div className="mt-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                        <p className="font-bold text-[#061B2C]">
                          {internship.role}{' '}
                          <span className="font-normal text-[#35546a]">— {internship.company}</span>
                        </p>
                        <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#066a91]">
                          {internship.period}
                        </span>
                      </div>
                      <p className="italic text-[10.5px] text-[#45677e]">{internship.mode}</p>
                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#1f3d52]">
                        {internship.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </section>
                )}

                {/* Certifications + Extracurricular */}
                <section className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                      Certifications
                    </h2>
                    <ul className="mt-1.5 list-disc pl-4 space-y-0.5 text-[#1f3d52]">
                      {certifications.map((c) => (
                        <li key={c.id}>
                          <span className="font-semibold text-[#061B2C]">{c.title}</span> — {c.issuer}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#061B2C] border-b border-[#d4e6ef] pb-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#087EAB]" />
                      Extracurricular Activities
                    </h2>
                    <p className="mt-1.5 text-[#1f3d52]">
                      <span className="font-semibold text-[#061B2C]">{extracurricular.title}:</span>{' '}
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
