import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CursorAura, ScrollProgress, ScrollToTopRing } from './components/MotionPrimitives';
import { Space3DBackground } from './components/Space3DBackground';
import { Scroll3DDepthHud } from './components/Scroll3D';
import { GlobalScrollFX } from './components/GlobalScrollFX';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { GitHubSection } from './components/GitHubSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';

function getInitialTheme() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [highlightedSkill, setHighlightedSkill] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, variant = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, variant });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const applyTheme = (nextTheme) => {
    const root = document.documentElement;
    if (nextTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem('ap-theme', nextTheme);
    } catch {
      // ignore storage errors
    }
    setTheme(nextTheme);
  };

  // Circular radial View Transition originating from the Day/Night toggle button
  const handleToggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || prefersReduced) {
      applyTheme(nextTheme);
      return;
    }

    const x = event?.clientX ?? window.innerWidth - 60;
    const y = event?.clientY ?? 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        applyTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        {/* Live scroll-driven 3D geometric background */}
        <Space3DBackground theme={theme} />

        {/* Subtle tactile paper grain overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-[60]"
        />

        <ScrollProgress />
        <CursorAura />
        <GlobalScrollFX />
        <Scroll3DDepthHud />
        <ScrollToTopRing />

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="relative z-10">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <TechMarquee />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            highlightedSkill={highlightedSkill}
            onClearSkill={() => setHighlightedSkill(null)}
          />
          <SkillsSection
            highlightedSkill={highlightedSkill}
            onPickSkill={setHighlightedSkill}
          />
          <GitHubSection />
          <ExperienceSection />
          <CredentialsSection />
          <ContactSection onNotify={showToast} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}
