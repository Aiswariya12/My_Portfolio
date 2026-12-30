import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  MapPin,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { profile, projects } from '../data/portfolioData';
import { EASE_EDITORIAL, SpotlightCard, TiltFrame } from './MotionPrimitives';

const appDotColors = {
  interviewprep: 'bg-teal-500',
  publicvoice: 'bg-amber-500',
  eduadmit: 'bg-sky-500',
};

const shortNames = {
  interviewprep: 'InterviewPrep',
  publicvoice: 'PublicVoice',
  eduadmit: 'EduAdmit',
};

const quickTiles = [
  {
    label: 'Primary Focus',
    value: 'Java Full Stack',
    sub: 'Spring Boot · React',
    icon: Code2,
    tone: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]',
  },
  {
    label: 'Live Apps',
    value: '3 Deployed',
    sub: 'Vercel & Railway',
    icon: Rocket,
    tone: 'border-[var(--warm-border)] bg-[var(--warm-soft)] text-[var(--warm)]',
    href: '#projects',
  },
  {
    label: 'Training',
    value: 'JSPIDERS',
    sub: 'ReactJS Trainee',
    icon: Briefcase,
    tone: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400',
    href: '#experience',
  },
  {
    label: 'Degree',
    value: 'B.Tech CSE',
    sub: '2023 – 2027',
    icon: GraduationCap,
    tone: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]',
    href: '#experience',
  },
];

export function HeroSpotlight() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative mx-auto max-w-[460px] lg:max-w-none">
      {/* Subtle Ambient Floating Badges (desktop only to keep mobile crisp) */}
      <motion.div
        initial={{ opacity: 0, x: -14, y: -6 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.52, ease: EASE_EDITORIAL }}
        className="hidden xl:flex animate-drift-chip items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 backdrop-blur-md px-3.5 py-1.5 shadow-[var(--shadow-elevated)] absolute -top-4 -left-7 z-20"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span className="font-mono text-[11px] font-medium text-[var(--ink)]">
          Spring Security · JWT
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 14, y: 6 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.64, ease: EASE_EDITORIAL }}
        className="hidden xl:flex animate-drift-chip-delayed items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 backdrop-blur-md px-3.5 py-1.5 shadow-[var(--shadow-elevated)] absolute -bottom-4 -right-5 z-20"
      >
        <Layers className="h-3.5 w-3.5 text-[var(--warm)]" />
        <span className="font-mono text-[11px] font-medium text-[var(--ink)]">
          React.js · Tailwind · Vite
        </span>
      </motion.div>

      <TiltFrame maxTilt={4}>
        {/* Animated conic gradient outer ring */}
        <div className="relative rounded-[26px] p-[1.5px] overflow-hidden shadow-[var(--shadow-elevated)]">
          <div
            aria-hidden="true"
            className="animate-slow-spin pointer-events-none absolute -inset-[65%] opacity-55 dark:opacity-65"
            style={{
              background:
                'conic-gradient(from 0deg, var(--accent), transparent 28%, var(--warm) 52%, transparent 78%, var(--accent))',
            }}
          />

          <SpotlightCard
            style={{ border: 'none' }}
            className="relative rounded-[24.5px] p-4 sm:p-6"
          >
            {/* Soft Inner Radial Tint */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full blur-3xl opacity-55"
              style={{ background: 'var(--orb-1)' }}
            />

            {/* Profile Identity Row (3D elevated layer) */}
            <div
              style={{ transform: 'translateZ(20px)' }}
              className="relative z-10 flex items-center justify-between gap-2 sm:gap-3 pb-4 sm:pb-5 border-b border-[var(--border)]"
            >
              <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                <div className="relative shrink-0">
                  <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl p-[2px] bg-gradient-to-br from-[var(--accent)] via-emerald-400 to-[var(--warm)] shadow-sm">
                    {!imgFailed && profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt={profile.name}
                        onError={() => setImgFailed(true)}
                        className="h-full w-full rounded-[14px] object-cover bg-[var(--bg-subtle)]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[var(--bg-elevated)] font-serif italic text-xl font-semibold text-[var(--accent-ink)]">
                        {profile.initials}
                      </div>
                    )}
                  </div>
                  <span
                    title="Open to full-time roles"
                    className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-elevated)]"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                </div>

                <div className="min-w-0">
                  <h2 className="text-[1.0625rem] font-bold tracking-tight text-[var(--ink)] truncate">
                    {profile.name}
                  </h2>
                  <p className="font-mono text-[11.5px] text-[var(--accent-ink)] truncate">
                    @{profile.githubUsername}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11.5px] text-[var(--ink-muted)] truncate">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{profile.location}</span>
                  </p>
                </div>
              </div>

              {/* Compact Social Icon Links */}
              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub (@Aiswariya12)"
                  className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/80 text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)]"
                >
                  <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/80 text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)]"
                >
                  <Linkedin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </div>
            </div>

            {/* Clean 2x2 At-a-Glance Snapshot Grid (3D elevated layer) */}
            <div
              style={{ transform: 'translateZ(16px)' }}
              className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3 my-4 sm:my-5"
            >
              {quickTiles.map((tile) => {
                const Icon = tile.icon;
                const inner = (
                  <div className="group/tile h-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3 sm:p-3.5 transition-all duration-250 hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${tile.tone}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      {tile.href && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5 group-hover/tile:text-[var(--accent-ink)]" />
                      )}
                    </div>
                    <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      {tile.label}
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-bold tracking-tight text-[var(--ink)]">
                      {tile.value}
                    </p>
                    <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                      {tile.sub}
                    </p>
                  </div>
                );

                return tile.href ? (
                  <a key={tile.label} href={tile.href} className="block h-full">
                    {inner}
                  </a>
                ) : (
                  <div key={tile.label} className="h-full">
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Deployed Live Apps Quick Dock (3D elevated layer) */}
            <div
              style={{ transform: 'translateZ(24px)' }}
              className="relative z-10 pt-4 border-t border-[var(--border)]"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  Deployed Live
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  Quick Launch
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {projects.map((p) => (
                  <a
                    key={p.id}
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/app inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)]"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${appDotColors[p.id] || 'bg-[var(--accent)]'}`}
                    />
                    <span>{shortNames[p.id] || p.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--ink-muted)] transition-transform duration-200 group-hover/app:translate-x-0.5 group-hover/app:-translate-y-0.5 group-hover/app:text-[var(--accent-ink)]" />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </TiltFrame>
    </div>
  );
}
