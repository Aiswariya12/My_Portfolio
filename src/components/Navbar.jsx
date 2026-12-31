import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';
import { EASE_EDITORIAL } from './MotionPrimitives';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, soundEnabled, onToggleSound, onSonarPing }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 260);
      let current = navLinks[0].id;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= marker) {
          current = link.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = navLinks[navLinks.length - 1].id;
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pb-2 pointer-events-none transition-colors duration-300 ${
        scrolled
          ? 'bg-gradient-to-b from-[var(--bg)]/70 via-[var(--bg)]/30 to-transparent'
          : ''
      }`}
    >
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3 rounded-full border px-3 sm:px-4 py-2 transition-all duration-300 ${
          scrolled
            ? 'border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-xl shadow-[var(--shadow-soft)]'
            : 'border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-md'
        }`}
      >
        {/* Brand: AP | Ocean Explorer */}
        <div className="lg:flex-1 flex items-center min-w-0">
          <a
            href="#home"
            onClick={() => onSonarPing?.()}
            className="group flex items-center gap-2 pl-1 pr-2 whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#087EAB] to-[#37D6D0] text-[#061B2C] font-serif italic text-sm font-bold shadow-[0_0_16px_rgba(55,214,208,0.35)] transition-transform duration-300 group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="text-sm font-bold tracking-tight text-[var(--ink)]">
              <span className="text-[var(--accent-ink)] mr-1.5 opacity-60 hidden sm:inline">|</span>
              <span>{profile.brandTag}</span>
            </span>
          </a>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--bg-subtle)]/70 p-1 border border-[var(--border)]">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => onSonarPing?.()}
                  className={`relative inline-flex items-center whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-1.5 text-[12px] xl:text-[12.5px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-[0_0_14px_-4px_rgba(55,214,208,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls: Ambient Sound On/Off + Theme + Mobile Drawer */}
        <div className="lg:flex-1 flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Turn ocean sound off' : 'Turn ocean sound on'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Ocean Sound: ON' : 'Ocean Sound: OFF'}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              soundEnabled
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-2xl p-3 shadow-[var(--shadow-elevated)]"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => {
                        setMobileOpen(false);
                        onSonarPing?.();
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent-border)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_#37D6D0]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
