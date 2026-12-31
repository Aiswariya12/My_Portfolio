import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import {
  Award,
  ArrowUpRight,
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  certifications,
  educationList,
  extracurricular,
  internship,
  profile,
  projects,
  skillGroups,
} from '../data/portfolioData';

const PORTAL_META = {
  about: {
    eyebrow: 'Portal 01 · 200m Sunlit Zone',
    title: 'About',
    italic: 'Me',
    icon: User,
    sectionHref: '#about',
    sectionLabel: 'Open Full About Section',
  },
  skills: {
    eyebrow: 'Portal 02 · 900m Reef Zone',
    title: 'Technical',
    italic: 'Skills',
    icon: Code2,
    sectionHref: '#skills',
    sectionLabel: 'Explore Full Skills Ecosystem',
  },
  projects: {
    eyebrow: 'Portal 03 · 1600m Research Stations',
    title: 'Featured',
    italic: 'Projects',
    icon: FolderGit2,
    sectionHref: '#projects',
    sectionLabel: 'Inspect Full Project Stations',
  },
  experience: {
    eyebrow: 'Portal 04 · 2400m Trench',
    title: 'Training &',
    italic: 'Experience',
    icon: Briefcase,
    sectionHref: '#experience',
    sectionLabel: 'View Full Experience Timeline',
  },
  certifications: {
    eyebrow: 'Portal 05 · 3100m Vault',
    title: 'Verified',
    italic: 'Certifications',
    icon: Award,
    sectionHref: '#certifications',
    sectionLabel: 'View Full Credentials Gallery',
  },
  contact: {
    eyebrow: 'Portal 06 · 4000m Abyss',
    title: "Let's",
    italic: 'Connect',
    icon: Mail,
    sectionHref: '#contact',
    sectionLabel: 'Open Message in a Bottle',
  },
};

function AboutContent() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4" data-popup-stagger>
        <img
          src={profile.avatarUrl}
          alt={profile.name}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover border border-[#37D6D0]/50 shadow-[0_0_24px_rgba(55,214,208,0.25)]"
        />
        <div className="min-w-0">
          <h4 className="text-lg font-bold text-[var(--ink)]">{profile.name}</h4>
          <p className="text-sm font-medium text-[var(--accent-ink)]">{profile.role}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--ink-muted)]">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>{profile.location}</span>
          </p>
        </div>
      </div>

      <p
        data-popup-stagger
        className="text-sm leading-relaxed text-[var(--ink-secondary)]"
      >
        {profile.summary}
      </p>

      <div
        data-popup-stagger
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
      >
        <div className="rounded-xl border border-[#A5F3E5]/20 bg-[var(--bg-subtle)]/55 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Education
          </p>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--ink)]">
            {profile.educationShort}
          </p>
          <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
            {profile.institution} · {profile.graduation}
          </p>
        </div>
        <div className="rounded-xl border border-[#A5F3E5]/20 bg-[var(--bg-subtle)]/55 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Career Focus
          </p>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--ink)]">
            {profile.careerInterest}
          </p>
          <p className="text-xs text-[var(--accent-ink)] mt-0.5">
            “{profile.motto}”
          </p>
        </div>
      </div>
    </div>
  );
}

function SkillsContent() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {skillGroups.map((group) => (
        <div
          key={group.id}
          data-popup-stagger
          className="rounded-2xl border border-[#A5F3E5]/20 bg-[var(--bg-subtle)]/50 p-3.5"
        >
          <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)] font-semibold">
            {group.category}
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#37D6D0]/28 bg-[#087EAB]/15 px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--ink)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectsContent() {
  return (
    <div className="space-y-3">
      {projects.map((project) => (
        <div
          key={project.id}
          data-popup-stagger
          className="group rounded-2xl border border-[#A5F3E5]/22 bg-[var(--bg-subtle)]/50 p-3.5 transition-colors hover:border-[#37D6D0]/55"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            {project.screenshot && (
              <div className="sm:w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#041422] aspect-[16/10]">
                <img
                  src={project.screenshot}
                  alt={project.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                  {project.name}
                </h4>
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--accent-ink)]">
                  {project.database}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--ink-secondary)] line-clamp-2">
                {project.summary}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-3 py-1 text-[11px] font-bold text-[#061B2C] hover:brightness-105 transition-all"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)] hover:border-[#37D6D0] transition-colors"
                  >
                    <Github className="h-3 w-3" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ExperienceContent() {
  return (
    <div className="space-y-3.5">
      <div
        data-popup-stagger
        className="rounded-2xl border border-[#37D6D0]/35 bg-[#087EAB]/12 p-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-base font-bold text-[var(--ink)]">{internship.role}</h4>
          <span className="rounded-full border border-[#37D6D0]/35 bg-[#37D6D0]/12 px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-ink)]">
            {internship.period}
          </span>
        </div>
        <p className="mt-0.5 text-sm font-medium text-[var(--accent-ink)]">
          {internship.company}
        </p>
        <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
          {internship.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#37D6D0]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          data-popup-stagger
          className="rounded-xl border border-[#A5F3E5]/20 bg-[var(--bg-subtle)]/50 p-3.5"
        >
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-ink)]">
            <GraduationCap className="h-3.5 w-3.5" />
            Education
          </p>
          <p className="mt-1.5 text-xs font-bold text-[var(--ink)]">
            {educationList[0].degree}
          </p>
          <p className="text-[11.5px] text-[var(--ink-secondary)] mt-0.5">
            {educationList[0].institution} · {educationList[0].period}
          </p>
        </div>
        <div
          data-popup-stagger
          className="rounded-xl border border-[#A5F3E5]/20 bg-[var(--bg-subtle)]/50 p-3.5"
        >
          <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-ink)]">
            <Sparkles className="h-3.5 w-3.5" />
            Beyond Code
          </p>
          <p className="mt-1.5 text-xs font-bold text-[var(--ink)]">
            {extracurricular.title}
          </p>
          <p className="text-[11.5px] text-[var(--ink-secondary)] mt-0.5">
            {extracurricular.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function CertificationsContent() {
  return (
    <div className="space-y-3">
      {certifications.map((cert) => (
        <div
          key={cert.id}
          data-popup-stagger
          className="flex items-start gap-3.5 rounded-2xl border border-[#A5F3E5]/24 bg-[var(--bg-subtle)]/52 p-3.5 transition-colors hover:border-[#37D6D0]/50"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#37D6D0]/35 bg-[#37D6D0]/12 text-[var(--accent-ink)]">
            <Award className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9.5px] tracking-wider uppercase text-[var(--ink-muted)]">
                {cert.code}
              </span>
              <span className="rounded-full border border-[#37D6D0]/30 bg-[#087EAB]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-ink)]">
                {cert.issuer}
              </span>
            </div>
            <h4 className="mt-1 text-sm sm:text-base font-bold text-[var(--ink)]">
              {cert.title}
            </h4>
            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
              {cert.focus}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactContent() {
  return (
    <div className="space-y-3.5">
      <p data-popup-stagger className="text-sm text-[var(--ink-secondary)]">
        Have an opportunity, collaboration, or project idea? Reach out directly using any channel below.
      </p>

      <div className="space-y-2.5">
        <a
          href={`mailto:${profile.email}`}
          data-popup-stagger
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#A5F3E5]/25 bg-[var(--bg-subtle)]/55 px-4 py-3 hover:border-[#37D6D0]/60 transition-colors"
        >
          <span className="flex items-center gap-3 min-w-0">
            <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span className="truncate text-xs sm:text-sm font-semibold text-[var(--ink)]">
              {profile.email}
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
        </a>

        <a
          href={`tel:${profile.phone}`}
          data-popup-stagger
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#A5F3E5]/25 bg-[var(--bg-subtle)]/55 px-4 py-3 hover:border-[#37D6D0]/60 transition-colors"
        >
          <span className="flex items-center gap-3">
            <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <span className="text-xs sm:text-sm font-semibold text-[var(--ink)]">
              {profile.phone}
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-ink)]" />
        </a>
      </div>

      <div data-popup-stagger className="grid grid-cols-2 gap-3 pt-1">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#A5F3E5]/30 bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--ink)] hover:border-[#37D6D0] hover:text-[var(--accent-ink)] transition-colors"
        >
          <Github className="h-4 w-4" />
          <span>GitHub</span>
        </a>
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#061B2C] hover:brightness-105 transition-all"
        >
          <Linkedin className="h-4 w-4" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

const CONTENT_MAP = {
  about: AboutContent,
  skills: SkillsContent,
  projects: ProjectsContent,
  experience: ExperienceContent,
  certifications: CertificationsContent,
  contact: ContactContent,
};

export function BubblePortalPopup({ portal, onClose, onJumpSection }) {
  const cardRef = useRef(null);

  // Escape key closes popup smoothly
  useEffect(() => {
    if (!portal) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [portal, onClose]);

  // GSAP staggered content entrance after popup shell bursts open
  useEffect(() => {
    if (!portal || !cardRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-popup-stagger]', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        delay: 0.16,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, cardRef);

    return () => ctx.revert();
  }, [portal]);

  const meta = portal ? PORTAL_META[portal.id] : null;
  const Icon = meta?.icon;
  const Body = portal ? CONTENT_MAP[portal.id] : null;

  // Compute exact launch vector so the popup literally emerges from the burst bubble coordinates!
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const deltaX = portal ? portal.clientX - vw / 2 : 0;
  const deltaY = portal ? portal.clientY - vh / 2 : 0;

  return (
    <AnimatePresence>
      {portal && meta && Body && (
        <motion.div
          key="portal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[92] flex items-center justify-center p-4 sm:p-6 bg-[#020d17]/58 backdrop-blur-md"
          style={{ perspective: 1200 }}
        >
          {/* Screen-space expanding underwater sonar ripple at exact click point */}
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.2, opacity: 0.85 }}
            animate={{ scale: 4.5, opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#37D6D0]/70 shadow-[0_0_24px_rgba(55,214,208,0.5)]"
            style={{ left: portal.clientX, top: portal.clientY }}
          />

          <motion.div
            key={portal.id}
            ref={cardRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bubble-portal-title"
            onClick={(e) => e.stopPropagation()}
            initial={{
              x: deltaX,
              y: deltaY,
              scale: 0.14,
              opacity: 0,
              rotateX: -18,
              rotateY: deltaX > 0 ? 18 : -18,
              rotateZ: deltaX > 0 ? -5 : 5,
            }}
            animate={{
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
            }}
            exit={{
              scale: 0.82,
              opacity: 0,
              y: 18,
              rotateX: 8,
            }}
            transition={{
              type: 'spring',
              stiffness: 245,
              damping: 22,
              mass: 0.82,
            }}
            className="relative w-full max-w-xl max-h-[86svh] overflow-hidden rounded-[2rem] border border-[#37D6D0]/45 bg-[var(--bg-glass-strong)] backdrop-blur-2xl shadow-[0_32px_90px_-18px_rgba(2,10,20,0.85),0_0_64px_-16px_rgba(55,214,208,0.42),inset_0_1px_1px_rgba(255,255,255,0.42)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Diagonal optical glass reflection sweeping across on reveal */}
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/3 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/18 to-transparent"
            />
            {/* Top aqua specular rim edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#A5F3E5]/75 to-transparent"
            />

            <div className="relative z-10 flex flex-col max-h-[86svh]">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#A5F3E5]/18 px-5 sm:px-7 pt-5 sm:pt-6 pb-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-ink)]">
                    {Icon && <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />}
                    <span>{meta.eyebrow}</span>
                  </span>
                  <h3
                    id="bubble-portal-title"
                    className="mt-1 text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[var(--ink)]"
                  >
                    {meta.title}{' '}
                    <span className="font-serif italic font-normal text-[var(--accent-ink)]">
                      {meta.italic}
                    </span>
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close portal popup"
                  className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#A5F3E5]/30 bg-[var(--bg-subtle)]/70 text-[var(--ink)] transition-all duration-300 hover:rotate-90 hover:border-[#37D6D0] hover:bg-[#37D6D0]/18 hover:text-[var(--accent-ink)] hover:shadow-[0_0_20px_rgba(55,214,208,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37D6D0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="overflow-y-auto px-5 sm:px-7 py-5">
                <Body />
              </div>

              {/* Footer Jump CTA */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#A5F3E5]/16 bg-[#041524]/25 px-5 sm:px-7 py-3.5">
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  Esc or click outside to close
                </span>
                <button
                  type="button"
                  onClick={() => onJumpSection?.(meta.sectionHref)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#37D6D0]/45 bg-[#37D6D0]/14 px-4 py-1.5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[#37D6D0]/24 transition-colors"
                >
                  <span>{meta.sectionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
