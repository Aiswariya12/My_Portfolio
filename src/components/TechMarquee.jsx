import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { techMarquee } from '../data/portfolioData';

export function TechMarquee() {
  const repeated = [...techMarquee, ...techMarquee];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const shiftX = useTransform(scrollYProgress, [0, 1], [80, -140]);

  return (
    <section
      ref={ref}
      aria-label="Core technology stack"
      className="relative py-7 border-y border-[var(--border)] bg-[var(--bg-subtle)]/28 backdrop-blur-sm overflow-hidden"
    >
      <motion.div style={{ x: shiftX }} className="marquee-wrapper marquee-mask will-change-transform">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
          {repeated.map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-8 sm:gap-12 text-sm font-mono font-medium tracking-tight text-[var(--ink-secondary)] whitespace-nowrap select-none hover:text-[var(--accent-ink)] transition-colors"
            >
              <span>{tech}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/50"
              />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
