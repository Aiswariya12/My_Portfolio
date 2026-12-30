import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { educationList, internship } from '../data/portfolioData';
import { EASE_EDITORIAL, Reveal, SectionHeader, SpotlightCard } from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';
import { GitHubSection } from './GitHubSection';

export function ExperienceSection() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 78%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Part 1: Internship — Research Station Card */}
        <SectionHeader
          eyebrow="Internship · 2400m"
          title="Learning Beneath the"
          italicWord="Surface"
          description="Hands-on frontend engineering practice at JSPIDERS, strengthening reusable React.js architecture and responsive UI delivery."
        />

        <Reveal className="mb-16 sm:mb-20">
          <Scroll3DObject depth={24} tiltY={3} tiltX={3.5}>
            <SpotlightCard className="p-5 sm:p-8 lg:p-9 border-[var(--accent-border)]">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[var(--border)]">
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="relative flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#087EAB] to-[#37D6D0] text-[#061B2C] shadow-[0_0_24px_rgba(55,214,208,0.35)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-[#37D6D0]/35 animate-ping"
                    />
                    <Briefcase className="relative z-10 h-5 w-5" />
                  </span>
                  <div>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                      Underwater Research Station · Training
                    </span>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">
                      {internship.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--accent-ink)]">
                      {internship.company}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {internship.mode}
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-ink)]">
                  <Calendar className="h-3.5 w-3.5" />
                  {internship.period}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {internship.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {internship.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Scroll3DObject>
        </Reveal>

        {/* Part 2: Academic Journey — Glowing Underwater Waypoint Timeline */}
        <div className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] mb-2">
            Academic Journey
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            Education{' '}
            <span
              className="font-normal italic text-[var(--accent-ink)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Timeline
            </span>
          </h3>
        </div>

        <div ref={railRef} className="relative pl-8 sm:pl-12 mb-16 sm:mb-20">
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--border-strong)]/50"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#37D6D0] via-[#A5F3E5] to-[#087EAB]"
          />

          <div className="space-y-6">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -16, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-12 top-6 flex h-6 w-6 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-[#37D6D0] bg-[var(--bg)] text-[var(--accent-ink)] shadow-[0_0_16px_rgba(55,214,208,0.45)]">
                  <GraduationCap className="h-3 w-3 sm:h-4 sm:w-4" />
                </span>

                <Scroll3DObject depth={18 + idx * 8} tiltY={idx % 2 === 0 ? -3 : 3} tiltX={3.5}>
                  <SpotlightCard className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                          Waypoint · {edu.depth}
                        </span>
                        <h4 className="mt-1 text-lg sm:text-xl font-bold text-[var(--ink)]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-[var(--ink-secondary)]">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-3 py-1 font-mono text-xs text-[var(--accent-ink)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                      {edu.note}
                    </p>
                  </SpotlightCard>
                </Scroll3DObject>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 3: Live GitHub Consistency Calendar (harmonized inside Ocean Explorer) */}
        <GitHubSection embedded />
      </div>
    </section>
  );
}
