import { useEffect, useRef } from 'react';

// Pure-math 3D projection engine on HTML5 <canvas> (zero heavy dependencies, 60fps DPR-crisp).
// Renders a faceted 3D icosahedron, tilted orbital ring, and multi-plane 3D constellation
// that smoothly rotate, morph position, and adjust depth according to scroll & cursor.

function createIcosahedron() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  // Deduplicated edges of a regular icosahedron (30 edges)
  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (dist < 1.15) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

function createRing(segments = 48, radius = 1.48) {
  const pts = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push({ x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0 });
  }
  return pts;
}

function createParticles(count) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution so layout stays balanced
    const seed = i + 1;
    const rand = (n) => {
      const s = Math.sin(seed * n * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };
    pts.push({
      x: (rand(1.3) - 0.5) * 2.2,
      y: (rand(2.7) - 0.5) * 2.2,
      z: rand(4.1) * 1.6 + 0.35, // depth factor
      size: rand(5.9) * 1.8 + 0.8,
      warm: i % 5 === 0,
      phase: rand(7.3) * Math.PI * 2,
    });
  }
  return pts;
}

function rotatePoint(p, rx, ry, rz) {
  // Rotate X
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = p.y * cx - p.z * sx;
  const z1 = p.y * sx + p.z * cx;
  // Rotate Y
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = p.x * cy + z1 * sy;
  const z2 = -p.x * sy + z1 * cy;
  // Rotate Z
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

export function Space3DBackground({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const ico = createIcosahedron();
    const ringOuter = createRing(56, 1.48);
    const ringInner = createRing(44, 1.18);
    const particles = createParticles(isMobile ? 28 : 54);

    let width = 0;
    let height = 0;
    let isMobileNow = window.innerWidth < 768;
    let dpr = 1;
    let rafId = 0;
    let targetScroll = 0;
    let smoothScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let time = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      isMobileNow = width < 768;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onMove = (e) => {
      targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    resize();
    onScroll();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!isMobile) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    const draw = () => {
      if (!prefersReduced) {
        time += 0.0045;
      }
      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const primaryRgb = isDark ? '45, 212, 191' : '15, 118, 110';
      const warmRgb = isDark ? '245, 158, 11' : '180, 83, 9';
      const skyRgb = isDark ? '56, 189, 248' : '3, 105, 161';

      // Center coordinates smoothly glide horizontally & vertically as the user scrolls
      const swayX = Math.sin(smoothScroll * Math.PI * 2.2) * (width * (isMobileNow ? 0.14 : 0.22));
      const baseCx = width * (isMobileNow ? 0.58 : 0.56) + swayX + smoothMouseX * 26;
      const baseCy = height * 0.48 + Math.cos(smoothScroll * Math.PI * 2) * (height * 0.1) + smoothMouseY * 18;

      const scaleBase = Math.min(width, height) * (isMobileNow ? 0.26 : 0.28);
      const scrollZoom = 1 + Math.sin(smoothScroll * Math.PI) * 0.16;
      const shapeScale = scaleBase * scrollZoom;
      const fov = 4.2;

      const rx = time * 0.9 + smoothScroll * Math.PI * 2.8 + smoothMouseY * 0.35;
      const ry = time * 1.15 + smoothScroll * Math.PI * 3.6 + smoothMouseX * 0.4;
      const rz = time * 0.3 + smoothScroll * Math.PI * 1.2;

      const project = (pt, scale = shapeScale, cx = baseCx, cy = baseCy) => {
        const depth = fov / (fov + pt.z);
        return {
          x: cx + pt.x * scale * depth,
          y: cy + pt.y * scale * depth,
          z: pt.z,
          depth,
        };
      };

      // 1. Soft atmospheric radial aura behind the 3D object
      const halo = ctx.createRadialGradient(baseCx, baseCy, 8, baseCx, baseCy, shapeScale * 1.9);
      halo.addColorStop(0, `rgba(${primaryRgb}, ${isDark ? 0.14 : 0.095})`);
      halo.addColorStop(0.55, `rgba(${warmRgb}, ${isDark ? 0.045 : 0.035})`);
      halo.addColorStop(1, `rgba(${primaryRgb}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(baseCx, baseCy, shapeScale * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // 2. Multi-plane 3D constellation particles reacting to scroll
      const projectedParticles = [];
      for (const pt of particles) {
        const scrollShiftY = ((pt.y - smoothScroll * pt.z * 1.45 + 11) % 2.2) - 1.1;
        const px = width * 0.5 + pt.x * width * 0.52 + smoothMouseX * 16 * pt.z;
        const py = height * 0.5 + scrollShiftY * height * 0.56 + smoothMouseY * 12 * pt.z;
        const pulse = 0.72 + Math.sin(time * 5 + pt.phase) * 0.28;
        const alpha = (isDark ? 0.26 : 0.2) * (pt.z / 1.9) * pulse;
        projectedParticles.push({ px, py, z: pt.z, size: pt.size, warm: pt.warm, alpha });
      }

      // Connect nearby particles into delicate 3D mesh edges
      const linkDist = isMobileNow ? 95 : 130;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projectedParticles.length; i++) {
        const a = projectedParticles[i];
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const b = projectedParticles[j];
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < linkDist) {
            const lineAlpha = (1 - d / linkDist) * (isDark ? 0.1 : 0.075);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      for (const p of projectedParticles) {
        const rgb = p.warm ? warmRgb : primaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Outer & Inner tilted 3D orbital rings
      const drawRing = (ringPts, rX, rY, rZ, rgb, alphaBase, dash = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.lineWidth = 1.05;
        const projected = ringPts.map((pt) => project(rotatePoint(pt, rX, rY, rZ)));
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          const b = projected[(i + 1) % projected.length];
          const depthFactor = Math.max(0.18, Math.min(1, (1.5 - a.z) * 0.45));
          ctx.strokeStyle = `rgba(${rgb}, ${alphaBase * depthFactor})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.restore();
      };

      drawRing(
        ringOuter,
        1.15 + smoothScroll * 1.4,
        -0.45 + smoothScroll * 2.1,
        time * 0.65,
        warmRgb,
        isDark ? 0.34 : 0.24,
        [4, 6]
      );
      drawRing(
        ringInner,
        -0.9 + smoothScroll * 1.9,
        0.8 + time * 0.85,
        smoothScroll * 1.2,
        skyRgb,
        isDark ? 0.28 : 0.2
      );

      // 4. Faceted 3D Icosahedron wireframe + luminous vertices
      const projVerts = ico.vertices.map((v) => project(rotatePoint(v, rx, ry, rz)));

      ctx.lineWidth = isDark ? 1.15 : 1;
      for (const [i, j] of ico.edges) {
        const a = projVerts[i];
        const b = projVerts[j];
        const avgZ = (a.z + b.z) * 0.5;
        const depthFade = Math.max(0.18, Math.min(1, 0.72 - avgZ * 0.38));
        ctx.strokeStyle = `rgba(${primaryRgb}, ${(isDark ? 0.42 : 0.28) * depthFade})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const v of projVerts) {
        const depthFade = Math.max(0.25, Math.min(1, 0.82 - v.z * 0.38));
        const r = Math.max(1.8, 3.2 * v.depth);
        ctx.fillStyle = `rgba(${primaryRgb}, ${(isDark ? 0.68 : 0.45) * depthFade})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
