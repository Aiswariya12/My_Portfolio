import { useEffect } from 'react';

/* Global 60fps GPU-composited scroll choreography engine.
   Animates every heading, paragraph, list item, button, link pill, form control,
   and badge smoothly according to scroll position — both down AND up — using the
   CSS individual `translate` & `scale` properties so it NEVER collides with
   Framer Motion's `transform` animations (`TiltFrame`, `MagneticButton`, `Scroll3D`). */

const TARGET_SELECTOR = [
  'main h1',
  'main h2',
  'main h3',
  'main p',
  'main li',
  'main label',
  'main input',
  'main textarea',
  'main button',
  'main a',
  'main img',
  'main pre',
  'main span.rounded-md',
  'footer a',
  'footer span',
].join(', ');

function shouldSkip(el) {
  if (!el || !(el instanceof HTMLElement)) return true;
  if (el.closest('[role="dialog"]')) return true;
  if (el.closest('header')) return true;
  if (el.closest('[role="grid"]')) return true; // Keep 365 heatmap squares crisp & fast
  if (el.closest('.animate-marquee')) return true;
  if (el.closest('[data-sfx-skip]')) return true;
  if (el.tagName === 'SPAN' && (el.closest('button') || el.closest('a'))) return true;
  if (el.classList.contains('animate-ping') || el.classList.contains('animate-pulse')) return true;
  // Skip huge full-card link wrappers so cards move via Scroll3DObject instead
  if (el.tagName === 'A' && el.getBoundingClientRect().height > 180) return true;
  if (el.tagName === 'BUTTON' && el.getBoundingClientRect().height > 150) return true;
  // Skip invisible or zero-size elements
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return true;
  return false;
}

function getProfile(el, index) {
  const tag = el.tagName;
  const dir = index % 2 === 0 ? -1 : 1;

  if (tag === 'H1' || tag === 'H2') {
    return { dy: 30, dx: 0, s: 0.94, oMin: 0.35 };
  }
  if (tag === 'H3') {
    return { dy: 22, dx: dir * 8, s: 0.96, oMin: 0.45 };
  }
  if (tag === 'BUTTON' || tag === 'A' || tag === 'SPAN') {
    return { dy: 22, dx: dir * 14, s: 0.92, oMin: 0.48 };
  }
  if (tag === 'IMG') {
    return { dy: 18, dx: 0, s: 0.92, oMin: 0.55 };
  }
  if (tag === 'INPUT' || tag === 'TEXTAREA') {
    return { dy: 20, dx: dir * 10, s: 0.97, oMin: 0.5 };
  }
  if (tag === 'PRE') {
    return { dy: 22, dx: 0, s: 0.96, oMin: 0.5 };
  }
  // P, LI, LABEL, footer SPAN
  return { dy: 18 + (index % 3) * 4, dx: 0, s: 0.975, oMin: 0.42 };
}

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function GlobalScrollFX() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let tracked = [];
    let rafId = 0;
    let needsUpdate = true;

    const collectElements = () => {
      const nodes = document.querySelectorAll(TARGET_SELECTOR);
      const next = [];
      let idx = 0;
      nodes.forEach((el) => {
        if (shouldSkip(el)) return;
        // Skip Framer Motion elements that own opacity directly via style? Safe: we use gentle opacity
        // only when element isn't hidden by an interactive toggle, and individual `translate`/`scale`.
        next.push({
          el,
          profile: getProfile(el, idx++),
          active: false,
          currentY: 0,
          currentX: 0,
          currentS: 1,
          currentO: 1,
        });
      });
      tracked = next;
      needsUpdate = true;
    };

    const tick = () => {
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth;
      const travelScale = vw < 640 ? 0.35 : vw < 1024 ? 0.65 : 1;

      if (needsUpdate) {
        let stillAnimating = false;

        for (let i = 0; i < tracked.length; i++) {
          const item = tracked[i];
          const el = item.el;
          if (!el.isConnected) continue;

          // Read vertical position without our own previous translate distorting the trigger
          const rect = el.getBoundingClientRect();
          const baseCenter = rect.top - item.currentY + rect.height * 0.5;
          const norm = baseCenter / vh; // 0 = top edge, 0.5 = center, 1 = bottom edge

          // Sweet spot: crisp flat alignment from 0.14 to 0.84 of the viewport height
          let targetX = 0;
          let targetY = 0;
          let targetS = 1;
          let targetO = 1;

          // Don't offset elements already sitting in the initial Hero above-the-fold view on scrollY === 0
          const isInitialTop = window.scrollY < 10 && baseCenter < vh * 0.96;

          if (!isInitialTop) {
            if (norm > 0.82) {
              // Entering from below viewport
              const t = easeOutCubic(clamp((norm - 0.82) / 0.34, 0, 1));
              targetY = item.profile.dy * t * travelScale;
              targetX = item.profile.dx * t * travelScale;
              targetS = 1 - (1 - item.profile.s) * t;
              targetO = 1 - (1 - item.profile.oMin) * t;
            } else if (norm < 0.14) {
              // Exiting out past top of viewport (moves gently upward & scales slightly)
              const t = easeOutCubic(clamp((0.14 - norm) / 0.28, 0, 1));
              targetY = -item.profile.dy * 0.65 * t * travelScale;
              targetX = -item.profile.dx * 0.45 * t * travelScale;
              targetS = 1 - (1 - item.profile.s) * 0.6 * t;
              targetO = 1 - (1 - item.profile.oMin) * 0.72 * t;
            }
          }

          // Smooth lerp for silky butter feel (both scrolling down & up!)
          item.currentX += (targetX - item.currentX) * 0.16;
          item.currentY += (targetY - item.currentY) * 0.16;
          item.currentS += (targetS - item.currentS) * 0.16;
          item.currentO += (targetO - item.currentO) * 0.16;

          const done =
            Math.abs(targetX - item.currentX) < 0.08 &&
            Math.abs(targetY - item.currentY) < 0.08 &&
            Math.abs(targetS - item.currentS) < 0.002 &&
            Math.abs(targetO - item.currentO) < 0.006;

          if (!done) stillAnimating = true;

          // Keep clean DOM styles once fully settled inside the reading zone
          if (
            Math.abs(item.currentX) < 0.1 &&
            Math.abs(item.currentY) < 0.1 &&
            Math.abs(item.currentS - 1) < 0.003 &&
            Math.abs(item.currentO - 1) < 0.008
          ) {
            if (item.active) {
              el.style.translate = '';
              el.style.scale = '';
              el.style.opacity = '';
              item.active = false;
            }
          } else {
            el.style.translate = `${item.currentX.toFixed(1)}px ${item.currentY.toFixed(1)}px`;
            el.style.scale = item.currentS.toFixed(3);
            el.style.opacity = item.currentO.toFixed(2);
            item.active = true;
          }
        }

        needsUpdate = stillAnimating;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      needsUpdate = true;
    };

    // Re-scan cleanly when dynamic content mounts (GitHub calendar loads, project filter switches)
    const mutationObserver = new MutationObserver(() => {
      window.clearTimeout(rescanTimer);
      rescanTimer = window.setTimeout(collectElements, 180);
    });
    let rescanTimer = 0;

    const mainEl = document.querySelector('main');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    collectElements();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(rescanTimer);
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      for (const item of tracked) {
        item.el.style.translate = '';
        item.el.style.scale = '';
        item.el.style.opacity = '';
      }
    };
  }, []);

  return null;
}
