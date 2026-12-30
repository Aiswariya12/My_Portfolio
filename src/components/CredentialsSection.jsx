import { motion } from 'framer-motion';
import { Award, Presentation, ShieldCheck } from 'lucide-react';
import { certifications, extracurricular } from '../data/portfolioData';
import { EASE_EDITORIAL, Reveal, SectionHeader, SpotlightCard } from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';

export function CredentialsSection() {
  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Certifications · 3200m"
          title="Achievements"
          italicWord="Collected"
          description="Holographic credentials preserved in the underwater gallery—covering Java programming, web development fundamentals, and relational SQL."
        />

        {/* Floating Holographic Certificate Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14 sm:mb-16">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.08}>
              <Scroll3DObject
                depth={18 + (idx % 2) * 14}
                tiltY={idx === 0 ? 5.5 : idx === 2 ? -5.5 : 0}
                tiltX={4}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="h-full"
                >
                  <SpotlightCard className="holo-card h-full p-5 md:p-5 lg:p-6 flex flex-col justify-between border-[var(--accent-border)]/75">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                          <Award className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                          {cert.code}
                        </span>
                      </div>

                      <h3 className="text-base lg:text-lg font-bold tracking-tight text-[var(--ink)] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                        {cert.focus}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent-ink)]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Verified
                      </span>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </Scroll3DObject>
            </Reveal>
          ))}
        </div>

        {/* Extracurricular Activities: Beyond the Technology Ocean */}
        <Reveal delay={0.14}>
          <Scroll3DObject depth={24} tiltX={3.5}>
            <SpotlightCard className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  <Presentation className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                    Beyond the Technology Ocean
                  </p>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                    {extracurricular.title}
                  </h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {extracurricular.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                {extracurricular.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Scroll3DObject>
        </Reveal>
      </div>
    </section>
  );
}
