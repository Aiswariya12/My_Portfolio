import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/* Scroll-linked 3D perspective stage: smoothly tilts upright as a section enters
   your reading zone and subtly pivots into depth as you scroll past it. */
export function Scroll3DStage({ children, className = '', intensity = 1 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(
    smooth,
    [0, 0.28, 0.72, 1],
    [6 * intensity, 0, 0, -4.5 * intensity]
  );
  const scale = useTransform(
    smooth,
    [0, 0.26, 0.74, 1],
    [0.955, 1, 1, 0.975]
  );
  const y = useTransform(
    smooth,
    [0, 0.28, 0.72, 1],
    [36 * intensity, 0, 0, -24 * intensity]
  );

  return (
    <div ref={ref} style={{ perspective: '1400px' }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          y,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform origin-center"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Individual card/object 3D scroll adjuster: each item rides its own subtle
   depth lane (vertical offset + slight rotateY/rotateX) and settles into flat,
   crisp alignment right inside the center reading zone. */
export function Scroll3DObject({
  children,
  className = '',
  innerClassName = 'h-full',
  depth = 28,
  tiltY = 0,
  tiltX = 4,
}) {
  const ref = useRef(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const factor = compact ? 0.32 : 1;
  // Wide flat reading sweet spot (0.24 -> 0.76) so sibling cards lock dead-level when viewed
  const y = useTransform(smooth, [0, 0.24, 0.76, 1], [depth * factor, 0, 0, -depth * 0.4 * factor]);
  const rotateY = useTransform(smooth, [0, 0.24, 0.76, 1], [tiltY * factor, 0, 0, -tiltY * 0.35 * factor]);
  const rotateX = useTransform(smooth, [0, 0.24, 0.76, 1], [tiltX * factor, 0, 0, -tiltX * 0.35 * factor]);

  return (
    <div ref={ref} style={{ perspective: '1100px' }} className={className}>
      <motion.div
        style={{
          y,
          rotateY,
          rotateX,
          transformStyle: 'preserve-3d',
        }}
        className={`will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

const hudSections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'github', label: 'GitHub' },
  { id: 'experience', label: 'Journey' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

/* Minimal 3D vertical depth rail (shown only on wide desktop screens) */
export function Scroll3DDepthHud() {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current = hudSections[0].id;
      for (const sec of hudSections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) current = sec.id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = hudSections[hudSections.length - 1].id;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <nav
      aria-label="Section depth index"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {hudSections.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.14em] transition-all duration-300 ${
                active
                  ? 'opacity-100 text-[var(--accent-ink)] translate-x-0'
                  : 'opacity-0 translate-x-2 text-[var(--ink-muted)] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-2.5 w-6 bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]'
                  : 'h-2 w-2 bg-[var(--border-strong)] group-hover:bg-[var(--accent)]/60 group-hover:scale-125'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
