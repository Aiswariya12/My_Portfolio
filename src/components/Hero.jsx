import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { heroStats, profile } from '../data/portfolioData';
import {
  CountUp,
  EASE_EDITORIAL,
  MagneticButton,
  SpotlightCard,
} from './MotionPrimitives';
import { HeroSpotlight } from './HeroSpotlight';

export function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const orbReverseY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const headlineRotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const cardRotateY = useTransform(scrollYProgress, [0, 1], [0, -9]);
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const statsY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      id="about"
      ref={heroRef}
      className="relative pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Ambient Background with Scroll Parallax */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-editorial-grid absolute inset-0" />
        <motion.div
          style={{ background: 'var(--orb-1)', y: orbParallaxY }}
          className="animate-float-slow absolute -top-28 left-[8%] h-[380px] w-[380px] rounded-full blur-[110px]"
        />
        <motion.div
          style={{ background: 'var(--orb-2)', y: orbReverseY }}
          className="animate-float-reverse absolute top-12 right-[4%] h-[340px] w-[340px] rounded-full blur-[120px]"
        />
        <div
          className="absolute bottom-0 left-[38%] h-[260px] w-[260px] rounded-full blur-[100px]"
          style={{ background: 'var(--orb-3)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6" style={{ perspective: '1400px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column with 3D Scroll Depth */}
          <motion.div
            style={{ y: headlineY, rotateX: headlineRotateX, transformStyle: 'preserve-3d' }}
            className="lg:col-span-7 origin-bottom will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Open to entry-level Software &amp; Java Full Stack roles</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.08, ease: EASE_EDITORIAL }}
                className="text-[2.25rem] min-[400px]:text-[2.65rem] sm:text-6xl lg:text-[4.15rem] font-extrabold tracking-[-0.038em] leading-[1.04] text-[var(--ink)]"
              >
                {profile.firstName}{' '}
                <span
                  className="font-normal italic text-[var(--accent-ink)] tracking-[-0.01em]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {profile.lastName}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_EDITORIAL }}
              className="mt-4 text-lg sm:text-xl font-medium tracking-[-0.01em] text-[var(--ink)]"
            >
              {profile.role}
              <span className="mx-2.5 text-[var(--ink-muted)] font-light">/</span>
              <span className="text-[var(--ink-secondary)] font-normal">
                Spring Boot 3 · React.js · SQL
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-xl text-[15.5px] sm:text-base leading-[1.7] text-[var(--ink-secondary)]"
            >
              {profile.tagline}
            </motion.p>

            {/* Meta Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EASE_EDITORIAL }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-[var(--ink-secondary)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                {profile.institutionShort} ({profile.degreeHighlight.split('· ')[1]})
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white dark:text-[#081211] shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
              >
                <FileText className="h-4 w-4" />
                <span>Resume Preview</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Personal Studio Identity Spotlight with 3D Scroll Pivot */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.22, ease: EASE_EDITORIAL }}
            style={{
              y: cardParallaxY,
              rotateY: cardRotateY,
              rotateX: cardRotateX,
              scale: cardScale,
              transformStyle: 'preserve-3d',
            }}
            className="lg:col-span-5 will-change-transform"
          >
            <HeroSpotlight />
          </motion.div>
        </div>

        {/* Summary & Quick Snapshot Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.54, ease: EASE_EDITORIAL }}
          style={{ y: statsY }}
          className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {heroStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
            >
              <SpotlightCard className="p-4 sm:p-5 h-full">
                <p className="font-serif italic text-3xl sm:text-[2.25rem] leading-none text-[var(--accent-ink)]">
                  <CountUp
                    value={Number(stat.value)}
                    pad={stat.value.length === 2 ? 2 : 0}
                    duration={850 + idx * 140}
                  />
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--ink)] tracking-tight">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{stat.detail}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
