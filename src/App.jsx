import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { CursorAura, ScrollProgress, ScrollToTopRing } from './components/MotionPrimitives';
import { OceanScene } from './components/OceanScene';
import { BubblePortalPopup } from './components/BubblePortalPopup';
import { DepthGauge } from './components/DepthGauge';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';
import { oceanAudio } from './utils/oceanAudio';

function getInitialTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activePortal, setActivePortal] = useState(null);
  const [highlightedSkill, setHighlightedSkill] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const lenisRef = useRef(null);

  const showToast = useCallback((message, variant = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, variant });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  // Fluid Lenis inertial smooth scrolling (honors prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling while any modal or bubble portal popup is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || resumeOpen || activePortal) lenis.stop();
    else lenis.start();
  }, [selectedProject, resumeOpen, activePortal]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleSound = useCallback(async () => {
    const active = await oceanAudio.toggle(!soundEnabled);
    setSoundEnabled(active);
    showToast(active ? 'Ocean ambience enabled' : 'Ocean sound muted', 'info');
  }, [soundEnabled, showToast]);

  const handleSonarPing = useCallback(() => {
    oceanAudio.playSonarPing();
  }, []);

  const handleBottleLaunch = useCallback(() => {
    oceanAudio.playBubblePop();
  }, []);

  const handleBubbleBurstSound = useCallback(() => {
    oceanAudio.playBubbleBurst();
  }, []);

  const handleBubblePop = useCallback((payload) => {
    setActivePortal(payload);
  }, []);

  const handleJumpSection = useCallback((href) => {
    setActivePortal(null);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.start();
          lenisRef.current.scrollTo(target, { duration: 1.0 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 120);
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
      localStorage.setItem('ap-ocean-theme', nextTheme);
    } catch {
      // ignore storage errors
    }
    setTheme(nextTheme);
  };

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
      <div className="relative min-h-screen text-[var(--ink)]">
        {/* Real-time Three.js / React Three Fiber Underwater Ocean World + Clickable Bubble Portals */}
        <OceanScene
          theme={theme}
          onBubblePop={handleBubblePop}
          onBubbleBurstSound={handleBubbleBurstSound}
          portalOpen={Boolean(activePortal || selectedProject || resumeOpen)}
        />

        <ScrollProgress />
        <CursorAura />
        <DepthGauge onSonarPing={handleSonarPing} />
        <ScrollToTopRing />

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onSonarPing={handleSonarPing}
        />

        <main className="relative z-10">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onSonarPing={handleSonarPing}
          />
          <TechMarquee />
          <AboutSection />
          <SkillsSection
            highlightedSkill={highlightedSkill}
            onPickSkill={setHighlightedSkill}
          />
          <ProjectsSection
            onSelectProject={setSelectedProject}
            highlightedSkill={highlightedSkill}
            onClearSkill={() => setHighlightedSkill(null)}
          />
          <ExperienceSection />
          <CredentialsSection />
          <ContactSection
            onNotify={showToast}
            onBottleLaunch={handleBottleLaunch}
          />
        </main>

        <Footer />

        <BubblePortalPopup
          portal={activePortal}
          onClose={() => setActivePortal(null)}
          onJumpSection={handleJumpSection}
        />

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
