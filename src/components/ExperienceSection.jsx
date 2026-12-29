import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { timelineItems } from '../data/portfolioData';
import { EASE_EDITORIAL, SectionHeader, SpotlightCard } from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';

export function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 sm:py-28 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Training, academics & practical"
          italicWord="journey"
          description="Hands-on ReactJS training alongside a Computer Science Engineering degree building full-stack software capabilities."
        />

        <div ref={containerRef} className="relative pl-7 sm:pl-12">
          {/* Static background timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--border-strong)]/60"
          />
          {/* Scroll-drawn progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[var(--accent)] via-emerald-400 to-[var(--warm)]"
          />

          <div className="space-y-7 sm:space-y-9">
            {timelineItems.map((item, idx) => {
              const isInternship = item.type === 'Internship Experience';
              const Icon = isInternship ? Briefcase : GraduationCap;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16, y: 18 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    className={`absolute -left-7 sm:-left-12 top-6 flex h-6 w-6 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 shadow-sm ${
                      isInternship
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-white dark:text-[#081211]'
                        : 'border-[var(--accent-border)] bg-[var(--bg-elevated)] text-[var(--accent-ink)]'
                    }`}
                  >
                    {isInternship && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--accent)]/40 animate-ping"
                      />
                    )}
                    <Icon className="relative z-10 h-3 w-3 sm:h-4 sm:w-4" />
                  </span>

                  <Scroll3DObject
                    depth={22 + idx * 6}
                    tiltY={idx % 2 === 0 ? -3.5 : 3.5}
                    tiltX={4}
                  >
                  <SpotlightCard className="p-5 sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                      <div>
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider mb-2.5 ${
                            isInternship
                              ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          {item.type}
                        </span>
                        <h3 className="text-xl sm:text-[1.35rem] font-bold tracking-tight text-[var(--ink)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--accent-ink)]">
                          {item.organization}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                          {item.meta}
                        </p>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                  </Scroll3DObject>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
