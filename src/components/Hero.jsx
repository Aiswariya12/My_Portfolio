import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Database,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { architectureLayers, heroStats, profile } from '../data/portfolioData';
import {
  CountUp,
  EASE_EDITORIAL,
  MagneticButton,
  SpotlightCard,
  TiltFrame,
} from './MotionPrimitives';

const layerIcons = {
  frontend: Layers,
  security: ShieldCheck,
  backend: Server,
  database: Database,
};

export function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const orbReverseY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveLayerIdx((prev) => (prev + 1) % architectureLayers.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeLayer = architectureLayers[activeLayerIdx];
  const ActiveIcon = layerIcons[activeLayer.id];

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

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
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
                className="text-[2.65rem] sm:text-6xl lg:text-[4.15rem] font-extrabold tracking-[-0.038em] leading-[1.03] text-[var(--ink)]"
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
          </div>

          {/* Right Interactive Full-Stack Architecture Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.22, ease: EASE_EDITORIAL }}
            style={{ y: cardParallaxY }}
            className="lg:col-span-5"
          >
            <TiltFrame maxTilt={3.5}>
            <SpotlightCard className="border-[var(--border-strong)] shadow-[var(--shadow-elevated)]">
              {/* Console Top Bar */}
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    fullstack-flow.java
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAutoPlay((p) => !p)}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  {autoPlay ? 'Auto' : 'Paused'}
                </button>
              </div>

              {/* Layer Step Selector */}
              <div className="px-4 pt-4">
                <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-[var(--bg-subtle)] p-1 border border-[var(--border)]">
                  {architectureLayers.map((layer, idx) => {
                    const isActive = idx === activeLayerIdx;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => {
                          setActiveLayerIdx(idx);
                          setAutoPlay(false);
                        }}
                        className={`relative rounded-lg px-2 py-2 text-center transition-colors ${
                          isActive
                            ? 'text-[var(--ink)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="arch-active-tab"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-sm"
                          />
                        )}
                        <span className="relative z-10 block font-mono text-[10px] text-[var(--accent-ink)] leading-none">
                          {layer.step}
                        </span>
                        <span className="relative z-10 mt-1 block text-[11px] font-semibold whitespace-nowrap">
                          <span className="sm:hidden">{layer.shortLabel}</span>
                          <span className="hidden sm:inline">{layer.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Progress Pipeline Track with live travelling pulse */}
                <div className="relative mt-4 flex items-center justify-between px-3">
                  <div className="absolute left-5 right-5 top-1/2 h-[2px] -translate-y-1/2 bg-[var(--border)]" />
                  <motion.div
                    className="absolute left-5 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[var(--accent)] to-emerald-400"
                    animate={{
                      width: `${(activeLayerIdx / (architectureLayers.length - 1)) * 88}%`,
                    }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  />
                  {architectureLayers.map((layer, idx) => {
                    const reached = idx <= activeLayerIdx;
                    const current = idx === activeLayerIdx;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        aria-label={`Inspect ${layer.label} layer`}
                        onClick={() => {
                          setActiveLayerIdx(idx);
                          setAutoPlay(false);
                        }}
                        className={`relative z-10 h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                          current
                            ? 'bg-[var(--accent)] border-[var(--accent)] scale-125 animate-packet shadow-[0_0_12px_var(--accent)]'
                            : reached
                            ? 'bg-[var(--accent)] border-[var(--accent)] scale-105'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-strong)]'
                        }`}
                      />
                    );
                  })}
                </div>
                {autoPlay && (
                  <div className="mt-3 h-[2px] w-full rounded-full bg-[var(--border)] overflow-hidden">
                    <motion.div
                      key={activeLayerIdx}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.5, ease: 'linear' }}
                      className="h-full origin-left bg-[var(--accent)]/70"
                    />
                  </div>
                )}
              </div>

              {/* Active Layer Details & Code */}
              <div className="p-4 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLayer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                          <ActiveIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] text-[var(--accent-ink)]">
                            {activeLayer.tech}
                          </p>
                          <h3 className="text-base font-bold text-[var(--ink)] tracking-tight">
                            {activeLayer.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {activeLayer.description}
                    </p>

                    <div className="mt-4 rounded-xl border border-[var(--border)] bg-[#0f141a] text-[#e5e9f0] p-3.5 overflow-x-auto">
                      <pre className="font-mono text-[11px] leading-[1.65]">
                        <code>{activeLayer.snippet}</code>
                      </pre>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {activeLayer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
            </TiltFrame>
          </motion.div>
        </div>

        {/* Summary & Quick Snapshot Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.54, ease: EASE_EDITORIAL }}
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
