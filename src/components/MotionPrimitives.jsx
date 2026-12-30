import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { handleSpotlightMove } from '../utils/helpers';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#087EAB] via-[#37D6D0] to-[#A5F3E5]"
    />
  );
}

/* Soft ambient glow trailing the desktop pointer (never intercepts clicks or replaces OS cursor) */
export function CursorAura() {
  const [enabled, setEnabled] = useState(false);
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  useEffect(() => {
    const mediaFine = window.matchMedia('(pointer: fine)');
    const mediaReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaFine.matches || mediaReduce.matches) return;
    setEnabled(true);

    const onMove = (e) => {
      rawX.set(e.clientX - 180);
      rawY.set(e.clientY - 180);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, background: 'radial-gradient(circle, var(--spotlight) 0%, transparent 70%)' }}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[360px] w-[360px] rounded-full opacity-80 blur-2xl"
    />
  );
}

/* Floating Back-to-Top button with live SVG scroll-progress ring */
export function ScrollToTopRing() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 26 });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setVisible(v > 0.14);
  });

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = useTransform(smoothProgress, [0, 1], [circumference, 0]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.72, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 14 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          title="Back to top"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[65] inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-xl text-[var(--ink)] shadow-[var(--shadow-elevated)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 46 46"
          >
            <circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="2.5"
            />
            <motion.circle
              cx="23"
              cy="23"
              r={radius}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              style={{ strokeDashoffset }}
            />
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4" strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Smooth animated integer counter (triggered on view or when target changes) */
export function CountUp({ value, suffix = '', pad = 0, duration = 900 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const startVal = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target, duration]);

  const formatted = pad > 0 ? String(display).padStart(pad, '0') : String(display);
  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

/* Subtle 3D spring tilt frame (auto-disabled on touch devices) */
export function TiltFrame({ children, className = '', maxTilt = 4.5 }) {
  const ref = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 220, damping: 22, mass: 0.45 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 22, mass: 0.45 });

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-py * maxTilt * 2);
    rotY.set(px * maxTilt * 2);
  };

  const handleLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      onMouseMove={handleSpotlightMove}
      className={`spotlight-card rounded-2xl overflow-hidden ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  as = 'button',
  ...props
}) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

export function SectionHeader({ eyebrow, title, italicWord, description, align = 'left' }) {
  return (
    <Reveal
      className={`mb-12 md:mb-16 ${
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1 text-[11px] font-mono font-medium uppercase tracking-[0.14em] text-[var(--accent-ink)] mb-5"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
        {eyebrow}
      </motion.div>
      <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.1] text-[var(--ink)]">
        {title}{' '}
        {italicWord && (
          <span
            className="font-normal italic text-[var(--accent-ink)]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {italicWord}
          </span>
        )}
      </h2>
      {/* Animated hairline sweep below heading */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.72, delay: 0.14, ease: EASE_EDITORIAL }}
        className={`mt-4 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#37D6D0] to-[#087EAB] origin-left ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
      {description && (
        <p className="mt-4 text-base sm:text-[1.0625rem] leading-relaxed text-[var(--ink-secondary)]">
          {description}
        </p>
      )}
    </Reveal>
  );
}
