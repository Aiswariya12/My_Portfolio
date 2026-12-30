import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { projects, projectUsesSkill, skillGroups } from '../data/portfolioData';
import {
  EASE_EDITORIAL,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';

const groupIcons = {
  languages: Code2,
  concepts: Cpu,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

const toneStyles = {
  cyan: 'border-[var(--accent-border)] bg-[var(--accent-soft)]',
  turquoise: 'border-[var(--warm-border)] bg-[var(--warm-soft)]',
  ocean: 'border-[var(--border-strong)] bg-[var(--bg-subtle)]/80',
};

function matchesAnyProject(skill) {
  return projects.some((p) => projectUsesSkill(p, skill));
}

export function SkillsSection({ highlightedSkill, onPickSkill }) {
  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical Skills · 800m"
          title="My Technology"
          italicWord="Ecosystem"
          description="Floating glass capsules organizing the languages, frameworks, databases, and tools behind my full-stack applications. Click any glowing skill to filter matching projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            const col = idx % 3;
            const tiltDir = col === 0 ? 5.5 : col === 2 ? -5.5 : 0;
            const depthVal = col === 1 ? 18 : 30;

            return (
              <Reveal key={group.id} delay={idx * 0.055}>
                <Scroll3DObject depth={depthVal} tiltY={tiltDir} tiltX={3.8} className="h-full">
                  <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${toneStyles[group.tone] || toneStyles.cyan} text-[var(--accent-ink)]`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {String(group.items.length).padStart(2, '0')} tech
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-[var(--ink)]">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 pt-2">
                      {group.items.map((item, itemIdx) => {
                        const linkable = matchesAnyProject(item);
                        const isActive = highlightedSkill === item;

                        if (!linkable) {
                          return (
                            <motion.span
                              key={item}
                              initial={{ opacity: 0, scale: 0.9, y: 8 }}
                              whileInView={{ opacity: 1, scale: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.32,
                                delay: idx * 0.03 + itemIdx * 0.03,
                                ease: EASE_EDITORIAL,
                              }}
                              className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--ink-secondary)]"
                            >
                              {item}
                            </motion.span>
                          );
                        }

                        return (
                          <motion.button
                            key={item}
                            type="button"
                            initial={{ opacity: 0, scale: 0.9, y: 8 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={{ y: -2, scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{
                              duration: 0.3,
                              delay: idx * 0.03 + itemIdx * 0.03,
                              ease: EASE_EDITORIAL,
                            }}
                            onClick={() => {
                              onPickSkill(isActive ? null : item);
                              if (!isActive) {
                                document
                                  .getElementById('projects')
                                  ?.scrollIntoView({ behavior: 'smooth' });
                              }
                            }}
                            title={`Filter projects using ${item}`}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-all ${
                              isActive
                                ? 'border-[var(--accent)] bg-[var(--accent)] text-[#061B2C] shadow-[0_0_18px_rgba(55,214,208,0.45)]'
                                : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] hover:border-[var(--accent)]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isActive
                                  ? 'bg-[#061B2C]'
                                  : 'bg-[var(--accent)] shadow-[0_0_6px_#37D6D0]'
                              }`}
                            />
                            {item}
                          </motion.button>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </Scroll3DObject>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
