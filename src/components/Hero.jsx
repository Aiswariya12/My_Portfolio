import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Compass,
  Download,
  Github,
  Linkedin,
  Mail,
  Waves,
} from 'lucide-react';
import { floatingHeroBadges, profile } from '../data/portfolioData';
import { EASE_EDITORIAL, MagneticButton, TiltFrame } from './MotionPrimitives';

const badgePositions = [
  'hidden sm:flex -top-3.5 left-2 lg:-left-3 xl:-left-6 animate-drift-chip',
  'hidden sm:flex top-8 -right-1 lg:-right-2 xl:-right-5 animate-drift-chip-delayed',
  'hidden sm:flex bottom-16 -left-2 lg:-left-3 xl:-left-6 animate-drift-chip-delayed',
  'hidden sm:flex -bottom-3.5 right-4 xl:right-5 animate-drift-chip',
];

export function Hero({ onOpenResume }) {
  const heroRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const podY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const podRotateY = useTransform(scrollYProgress, [0, 1], [0, -8]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-14 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      <div
        className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6"
        style={{ perspective: '1400px' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] mb-6"
            >
              <Waves className="h-3.5 w-3.5" />
              <span>{profile.heroEyebrow}</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
                className="text-[2.05rem] min-[360px]:text-[2.35rem] min-[410px]:text-[2.85rem] sm:text-6xl lg:text-[4.15rem] font-extrabold tracking-[-0.036em] leading-[1.04] text-[var(--ink)] uppercase"
              >
                {profile.firstName}{' '}
                <span
                  className="block sm:inline font-normal italic normal-case bg-gradient-to-r from-[#064B6B] via-[#087EAB] to-[#0E9C98] dark:from-[#37D6D0] dark:via-[#A5F3E5] dark:to-[#37D6D0] bg-clip-text text-transparent"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {profile.lastName}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
              className="mt-4 text-lg sm:text-[1.35rem] font-semibold tracking-tight text-[var(--accent-ink)]"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: EASE_EDITORIAL }}
              className="mt-2 font-serif italic text-xl sm:text-2xl text-[var(--ink)]/90"
            >
              “{profile.motto}”
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-xl text-[15px] sm:text-base leading-[1.72] text-[var(--ink-secondary)]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.44, ease: EASE_EDITORIAL }}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-4 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" />
                <span>Let’s Connect</span>
              </a>
            </motion.div>

            {/* Scroll Cue (shown on wide desktops so it never meets the Ocean Live pill on 1024x768) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-10 hidden xl:inline-flex items-center gap-2.5 text-xs font-mono text-[var(--ink-muted)]"
            >
              <span className="h-6 w-[1.5px] bg-gradient-to-b from-[var(--accent)] to-transparent" />
              <span>Scroll to dive deeper · Surface 0m</span>
            </motion.div>
          </motion.div>

          {/* Right Floating Explorer Pod + Floating Tech Badges */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.82, delay: 0.24, ease: EASE_EDITORIAL }}
            style={{ y: podY, rotateY: podRotateY, transformStyle: 'preserve-3d' }}
            className="lg:col-span-5 relative mx-auto w-full max-w-[380px] lg:max-w-[400px] will-change-transform"
          >
            {/* Four requested floating technology badges with subtle interactive lift */}
            {floatingHeroBadges.map((badge, idx) => (
              <motion.div
                key={badge}
                whileHover={{ scale: 1.08, y: -4 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className={`${badgePositions[idx]} absolute z-20 items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass-strong)] backdrop-blur-xl px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--accent-ink)] shadow-[0_8px_28px_rgba(4,17,29,0.35)] hover:border-[var(--accent)]`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_#37D6D0]" />
                <span>{badge}</span>
              </motion.div>
            ))}

            <TiltFrame maxTilt={4.5}>
              <div className="relative rounded-[30px] p-[1.5px] overflow-hidden shadow-[var(--shadow-elevated)]">
                {/* Rotating bioluminescent aqua rim */}
                <div
                  aria-hidden="true"
                  className="animate-slow-spin pointer-events-none absolute -inset-[65%] opacity-65"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #37D6D0, transparent 28%, #087EAB 52%, transparent 76%, #A5F3E5)',
                  }}
                />

                <div className="relative rounded-[28.5px] bg-[var(--bg-glass-strong)] backdrop-blur-2xl p-5 sm:p-7 text-center">
                  {/* Profile Portrait in Ocean Frame */}
                  <div className="relative mx-auto h-28 w-28 sm:h-36 sm:w-36 rounded-full p-[3px] bg-gradient-to-br from-[#37D6D0] via-[#A5F3E5] to-[#087EAB] shadow-[0_0_40px_rgba(55,214,208,0.28)]">
                    {!imgFailed && profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        onError={() => setImgFailed(true)}
                        className="h-full w-full rounded-full object-cover bg-[#061B2C]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-[#061B2C] font-serif italic text-3xl text-[#A5F3E5]">
                        {profile.initials}
                      </div>
                    )}
                    <span
                      title="Available for opportunities"
                      className="absolute bottom-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg)]"
                    >
                      <span className="h-3 w-3 rounded-full bg-[#37D6D0] shadow-[0_0_10px_#37D6D0]" />
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--accent-ink)] inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5" />
                    Deep Stack Explorer
                  </p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--ink)]">
                    {profile.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {profile.institution} · {profile.graduation}
                  </p>

                  {/* Compact Mobile Tech Pills (visible on <sm when corner floating badges hide) */}
                  <div className="mt-4 flex sm:hidden flex-wrap justify-center gap-1.5">
                    {floatingHeroBadges.map((b) => (
                      <span
                        key={b}
                        className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  {/* Quick External Links */}
                  <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-center gap-3">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </TiltFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
