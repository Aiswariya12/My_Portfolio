import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Radar,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import { MagneticButton } from './MotionPrimitives';

export function Hero({ onOpenResume, onSonarPing }) {
  const heroRef = useRef(null);
  const [depth, setDepth] = useState(0);

  // GSAP cinematic staggered entrance timeline
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-stagger]', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setDepth(Math.round(pct * 4000));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex items-center pt-24 pb-20 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Content Column (Right half stays wide open for the 3D submarine!) */}
          <div className="lg:col-span-6">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>{profile.heroEyebrow}</span>
            </div>

            <div className="overflow-hidden">
              <h1
                data-hero-stagger
                className="text-[2.2rem] min-[360px]:text-[2.5rem] min-[410px]:text-[3rem] sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-[-0.036em] leading-[1.03] text-[var(--ink)] uppercase"
              >
                {profile.firstName}{' '}
                <span
                  className="block font-normal italic normal-case bg-gradient-to-r from-[#064B6B] via-[#087EAB] to-[#0E9C98] dark:from-[#37D6D0] dark:via-[#A5F3E5] dark:to-[#37D6D0] bg-clip-text text-transparent"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {profile.lastName}
                </span>
              </h1>
            </div>

            <p
              data-hero-stagger
              className="mt-4 text-lg sm:text-[1.35rem] font-semibold tracking-tight text-[var(--accent-ink)]"
            >
              {profile.role}
            </p>

            <p
              data-hero-stagger
              className="mt-2 font-serif italic text-xl sm:text-2xl text-[var(--ink)]/90"
            >
              “{profile.motto}”
            </p>

            <p
              data-hero-stagger
              className="mt-5 max-w-xl text-[15px] sm:text-base leading-[1.74] text-[var(--ink-secondary)]"
            >
              {profile.heroDescription}
            </p>

            {/* Primary Recruiter CTAs */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <MagneticButton
                as="a"
                href="#projects"
                onClick={() => onSonarPing?.()}
                className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all whitespace-nowrap"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => {
                  onSonarPing?.();
                  onOpenResume();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <a
                href="#contact"
                onClick={() => onSonarPing?.()}
                className="inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" />
                <span>Let’s Connect</span>
              </a>
            </div>

            {/* Easy-Access Recruiter Links + Live Sonar Hint */}
            <div
              data-hero-stagger
              className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border)] max-w-md"
            >
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--ink-muted)] ml-auto tabular-nums">
                <Radar className="h-3.5 w-3.5 text-[var(--accent)] animate-spin" style={{ animationDuration: '6s' }} />
                <span>{depth}m · Dive</span>
              </span>
            </div>
          </div>

          {/* Open Right Stage: Reserved for the Interactive Cursor-Steered 3D Submarine */}
          <div className="lg:col-span-6 h-[180px] sm:h-[220px] lg:h-[420px] pointer-events-none" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
