import { motion } from 'framer-motion';
import { Award, Presentation } from 'lucide-react';
import { certifications, extracurricular } from '../data/portfolioData';
import { EASE_EDITORIAL, Reveal, SectionHeader, SpotlightCard } from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';

export function CredentialsSection() {
  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 border-t border-[var(--border)] bg-[var(--bg-subtle)]/18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Credentials & Campus"
          title="Certifications &"
          italicWord="recognition"
          description="Continuous learning across Java programming, web development fundamentals, SQL, and collaborative exhibition presentations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Certifications Column */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.07}>
                <Scroll3DObject depth={18 + idx * 8} tiltY={5} tiltX={3.5} className="h-full">
                <motion.div
                  whileHover={{ x: 5, y: -2 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="h-full"
                >
                  <SpotlightCard className="group h-full p-5 flex flex-col sm:flex-row md:flex-col lg:flex-row items-start sm:items-center md:items-start lg:items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                      <Award className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-[var(--ink)] tracking-tight">
                          {cert.title}
                        </h3>
                        <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ink-secondary)]">
                          {cert.issuer}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                        {cert.focus}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
                </Scroll3DObject>
              </Reveal>
            ))}
          </div>

          {/* Featured Extracurricular Card */}
          <Reveal delay={0.18} className="lg:col-span-5">
            <Scroll3DObject depth={30} tiltY={-6} tiltX={4} className="h-full">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="h-full"
            >
              <SpotlightCard className="group h-full p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[var(--bg-elevated)] via-[var(--bg-elevated)] to-[var(--accent-soft)]">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--warm-border)] bg-[var(--warm-soft)] text-[var(--warm)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Presentation className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[var(--warm-border)] bg-[var(--warm-soft)] px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-[var(--warm)]">
                      Extracurricular
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {extracurricular.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-ink)]">
                    {extracurricular.role}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {extracurricular.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap gap-2">
                  {extracurricular.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
            </Scroll3DObject>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
