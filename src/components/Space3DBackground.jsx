import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Sparkles } from 'lucide-react';

// Live-playing pure-math 3D engine on HTML5 <canvas> (zero heavy dependencies, 60fps DPR-crisp).
// Renders:
//  1. A solid translucent, directional-lit, depth-sorted 3D icosahedron crystal prism
//  2. A counter-rotating warm amber inner 3D octahedron core
//  3. Three tilted 3D orbital rings with glowing trailed satellites
//  4. A smooth forward-scrolling 3D perspective architectural horizon grid
//  5. Multi-plane 3D ambient particles + click/tap shockwave ripples & spin boost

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

  // 20 triangular faces (verified by edge length < 1.15)
  const faces = [];
  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dij = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (dij < 1.15) {
        edges.push([i, j]);
        for (let k = j + 1; k < vertices.length; k++) {
          const dik = Math.hypot(
            vertices[i].x - vertices[k].x,
            vertices[i].y - vertices[k].y,
            vertices[i].z - vertices[k].z
          );
          const djk = Math.hypot(
            vertices[j].x - vertices[k].x,
            vertices[j].y - vertices[k].y,
            vertices[j].z - vertices[k].z
          );
          if (dik < 1.15 && djk < 1.15) {
            faces.push([i, j, k]);
          }
        }
      }
    }
  }
  return { vertices, faces, edges };
}

function createOctahedron(scale = 0.52) {
  const vertices = [
    { x: scale, y: 0, z: 0 },
    { x: -scale, y: 0, z: 0 },
    { x: 0, y: scale, z: 0 },
    { x: 0, y: -scale, z: 0 },
    { x: 0, y: 0, z: scale },
    { x: 0, y: 0, z: -scale },
  ];
  const faces = [
    [0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0],
    [4, 3, 0], [1, 3, 4], [5, 3, 1], [0, 3, 5],
  ];
  const edges = [
    [0, 2], [1, 2], [0, 3], [1, 3],
    [4, 2], [5, 2], [4, 3], [5, 3],
    [0, 4], [4, 1], [1, 5], [5, 0],
  ];
  return { vertices, faces, edges };
}

function createRing(segments = 60, radius = 1.48) {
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
    const seed = i + 1;
    const rand = (n) => {
      const s = Math.sin(seed * n * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };
    pts.push({
      x: (rand(1.3) - 0.5) * 2.2,
      y: (rand(2.7) - 0.5) * 2.2,
      z: rand(4.1) * 1.55 + 0.35,
      size: rand(5.9) * 2.1 + 0.9,
      tone: i % 5 === 0 ? 'warm' : i % 3 === 0 ? 'sky' : 'primary',
      phase: rand(7.3) * Math.PI * 2,
      drift: (rand(9.1) - 0.5) * 0.0007,
    });
  }
  return pts;
}

function rotatePoint(p, rx, ry, rz) {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const y1 = p.y * cx - p.z * sx;
  const z1 = p.y * sx + p.z * cx;
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const x2 = p.x * cy + z1 * sy;
  const z2 = -p.x * sy + z1 * cy;
  const cz = Math.cos(rz), sz = Math.sin(rz);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

function normalizeVec(v) {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function Space3DBackground({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const pausedRef = useRef(false);
  const boostRef = useRef(null);
  const [paused, setPaused] = useState(false);

  themeRef.current = theme;
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      pausedRef.current = true;
      setPaused(true);
    }

    const ico = createIcosahedron();
    const octa = createOctahedron(0.54);
    const ringOuter = createRing(64, 1.56);
    const ringMid = createRing(56, 1.28);
    const ringTilt = createRing(52, 1.82);
    const particles = createParticles(window.innerWidth < 768 ? 28 : 58);
    const ripples = [];

    const lightDir = normalizeVec({ x: -0.45, y: -0.65, z: -0.82 });
    const rimLight = normalizeVec({ x: 0.72, y: 0.4, z: 0.55 });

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
    let spinImpulse = 0;
    let spinAngle = 0;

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

    const triggerPulse = (x, y) => {
      spinImpulse = Math.min(0.14, spinImpulse + 0.065);
      ripples.push({ x, y, r: 8, alpha: 0.65 });
      if (ripples.length > 5) ripples.shift();
    };

    const onPointerDown = (e) => {
      // Only trigger subtle shockwaves on non-interactive background taps
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest('button, a, input, textarea, [role="dialog"]')
      ) {
        return;
      }
      triggerPulse(e.clientX, e.clientY);
    };

    boostRef.current = () => {
      triggerPulse(width * 0.54, height * 0.46);
    };

    resize();
    onScroll();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    if (!isMobileNow) {
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    const draw = () => {
      if (!pausedRef.current) {
        time += 0.008;
        spinAngle += spinImpulse;
        spinImpulse *= 0.965;
      }
      smoothScroll += (targetScroll - smoothScroll) * 0.08;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.065;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.065;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const primaryRgb = isDark ? '45, 212, 191' : '15, 118, 110';
      const cyanRgb = isDark ? '56, 189, 248' : '3, 105, 161';
      const warmRgb = isDark ? '245, 158, 11' : '194, 109, 45';

      // Smooth orbital drift across the page as you scroll
      const swayX = Math.sin(smoothScroll * Math.PI * 2.4) * (width * (isMobileNow ? 0.14 : 0.21));
      const baseCx = width * (isMobileNow ? 0.52 : 0.56) + swayX + smoothMouseX * 32;
      const baseCy =
        height * 0.45 + Math.cos(smoothScroll * Math.PI * 2) * (height * 0.09) + smoothMouseY * 22;

      const scaleBase = Math.min(width, height) * (isMobileNow ? 0.27 : 0.295);
      const breathe = 1 + Math.sin(time * 1.4) * 0.03 + Math.sin(smoothScroll * Math.PI) * 0.14;
      const shapeScale = scaleBase * breathe;
      const fov = 3.9;

      const rx = time * 0.58 + smoothScroll * Math.PI * 3.1 + smoothMouseY * 0.42 + spinAngle * 0.4;
      const ry = time * 0.85 + smoothScroll * Math.PI * 4.2 + smoothMouseX * 0.48 + spinAngle;
      const rz = time * 0.22 + smoothScroll * Math.PI * 1.4;

      const project = (pt, scale = shapeScale, cx = baseCx, cy = baseCy) => {
        const depth = fov / (fov + pt.z);
        return {
          x: cx + pt.x * scale * depth,
          y: cy + pt.y * scale * depth,
          z: pt.z,
          depth,
        };
      };

      // 1. Live Scrolling 3D Perspective Architectural Floor Grid
      const horizonY = height * 0.62 + smoothMouseY * 14;
      const gridRows = 9;
      const gridCols = isMobileNow ? 8 : 14;
      const scrollPhase = ((time * 0.65 + smoothScroll * 6) % 1);
      ctx.lineWidth = 0.8;

      for (let r = 0; r < gridRows; r++) {
        const depthT = (r + scrollPhase) / gridRows;
        const persp = depthT * depthT;
        const yPos = horizonY + persp * (height - horizonY + 40);
        const alpha = persp * (isDark ? 0.16 : 0.11);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
        ctx.stroke();
      }

      const vanishX = width * 0.5 + smoothMouseX * 36;
      for (let c = -gridCols; c <= gridCols; c++) {
        const spread = c / gridCols;
        const bottomX = vanishX + spread * width * 1.15;
        const grad = ctx.createLinearGradient(vanishX, horizonY, bottomX, height);
        grad.addColorStop(0, `rgba(${primaryRgb}, 0)`);
        grad.addColorStop(0.55, `rgba(${primaryRgb}, ${isDark ? 0.11 : 0.08})`);
        grad.addColorStop(1, `rgba(${cyanRgb}, ${isDark ? 0.18 : 0.1})`);
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height + 20);
        ctx.stroke();
      }

      // 2. Soft Luminous Volumetric Aura behind the 3D Crystal
      const halo = ctx.createRadialGradient(baseCx, baseCy, 6, baseCx, baseCy, shapeScale * 2.15);
      halo.addColorStop(0, `rgba(${primaryRgb}, ${isDark ? 0.24 : 0.15})`);
      halo.addColorStop(0.38, `rgba(${cyanRgb}, ${isDark ? 0.12 : 0.08})`);
      halo.addColorStop(0.7, `rgba(${warmRgb}, ${isDark ? 0.055 : 0.04})`);
      halo.addColorStop(1, `rgba(${primaryRgb}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(baseCx, baseCy, shapeScale * 2.15, 0, Math.PI * 2);
      ctx.fill();

      // 3. Multi-plane Live 3D Constellation Particles
      const projectedParticles = [];
      for (const pt of particles) {
        if (!pausedRef.current) pt.x += pt.drift;
        if (pt.x > 1.15) pt.x = -1.15;
        if (pt.x < -1.15) pt.x = 1.15;
        const scrollShiftY = ((pt.y - smoothScroll * pt.z * 1.55 + 11) % 2.2) - 1.1;
        const px = width * 0.5 + pt.x * width * 0.54 + smoothMouseX * 22 * pt.z;
        const py = height * 0.5 + scrollShiftY * height * 0.58 + smoothMouseY * 14 * pt.z;
        const pulse = 0.68 + Math.sin(time * 3.8 + pt.phase) * 0.32;
        const alpha = (isDark ? 0.42 : 0.28) * (pt.z / 1.9) * pulse;
        projectedParticles.push({ px, py, z: pt.z, size: pt.size, tone: pt.tone, alpha });
      }

      const linkDist = isMobileNow ? 90 : 128;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < projectedParticles.length; i++) {
        const a = projectedParticles[i];
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const b = projectedParticles[j];
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < linkDist) {
            const lineAlpha = (1 - d / linkDist) * (isDark ? 0.14 : 0.095);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      for (const p of projectedParticles) {
        const rgb = p.tone === 'warm' ? warmRgb : p.tone === 'sky' ? cyanRgb : primaryRgb;
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Orbital Rings + Glowing Live Orbiting Satellites (with Comet Trails)
      const drawOrbit = (ringPts, rX, rY, rZ, rgb, alphaBase, satCount, satSpeed, dash = []) => {
        ctx.save();
        ctx.setLineDash(dash);
        ctx.lineWidth = 1.2;
        const proj = ringPts.map((pt) => project(rotatePoint(pt, rX, rY, rZ)));
        for (let i = 0; i < proj.length; i++) {
          const a = proj[i];
          const b = proj[(i + 1) % proj.length];
          const depthFactor = Math.max(0.2, Math.min(1, (1.7 - a.z) * 0.45));
          ctx.strokeStyle = `rgba(${rgb}, ${alphaBase * depthFactor})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.restore();

        // Orbiting glowing satellites with short trails
        const radius = ringPts[0].x;
        for (let s = 0; s < satCount; s++) {
          const baseAngle = time * satSpeed + (s * Math.PI * 2) / satCount + spinAngle * 0.5;
          for (let t = 6; t >= 0; t--) {
            const a = baseAngle - t * 0.085;
            const p3 = rotatePoint(
              { x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0 },
              rX,
              rY,
              rZ
            );
            const sp = project(p3);
            const trailFade = (7 - t) / 7;
            const rad = t === 0 ? Math.max(3.4, 5.2 * sp.depth) : Math.max(1.2, 3.2 * sp.depth * trailFade);
            ctx.fillStyle = `rgba(${rgb}, ${(isDark ? 0.85 : 0.68) * trailFade})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, rad, 0, Math.PI * 2);
            ctx.fill();
            if (t === 0) {
              ctx.fillStyle = `rgba(255, 255, 255, ${isDark ? 0.88 : 0.9})`;
              ctx.beginPath();
              ctx.arc(sp.x, sp.y, rad * 0.45, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      };

      drawOrbit(
        ringTilt,
        1.12 + smoothScroll * 1.1,
        -0.55 + smoothScroll * 1.8,
        time * 0.38,
        cyanRgb,
        isDark ? 0.28 : 0.2,
        2,
        1.15
      );
      drawOrbit(
        ringOuter,
        1.25 + smoothScroll * 1.5,
        0.38 + smoothScroll * 2.2,
        -time * 0.45,
        warmRgb,
        isDark ? 0.42 : 0.28,
        2,
        -1.4,
        [5, 6]
      );
      drawOrbit(
        ringMid,
        -0.88 + smoothScroll * 2.0,
        0.72 + time * 0.4,
        smoothScroll * 1.3,
        primaryRgb,
        isDark ? 0.34 : 0.24,
        2,
        1.65
      );

      // 5. Inner Counter-Rotating Warm Amber 3D Octahedron Core
      const octaWorld = octa.vertices.map((v) =>
        rotatePoint(v, -rx * 1.45, -ry * 1.75, -rz * 1.2)
      );
      const octaProj = octaWorld.map((v) => project(v));
      const octaFacesSorted = octa.faces
        .map((f) => {
          const [a, b, c] = f;
          const va = octaWorld[a], vb = octaWorld[b], vc = octaWorld[c];
          const avgZ = (va.z + vb.z + vc.z) / 3;
          const n = normalizeVec(
            cross(
              { x: vb.x - va.x, y: vb.y - va.y, z: vb.z - va.z },
              { x: vc.x - va.x, y: vc.y - va.y, z: vc.z - va.z }
            )
          );
          const diff = Math.max(0.15, Math.abs(dot(n, lightDir)));
          return { f, avgZ, diff };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const item of octaFacesSorted) {
        const [a, b, c] = item.f;
        const pa = octaProj[a], pb = octaProj[b], pc = octaProj[c];
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.lineTo(pc.x, pc.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(${warmRgb}, ${(isDark ? 0.16 : 0.12) + item.diff * (isDark ? 0.26 : 0.16)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${warmRgb}, ${isDark ? 0.65 : 0.45})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // 6. Outer Shaded Translucent 3D Icosahedron Crystal Prism (Painter's Algorithm!)
      const icoWorld = ico.vertices.map((v) => rotatePoint(v, rx, ry, rz));
      const icoProj = icoWorld.map((v) => project(v));

      const sortedFaces = ico.faces
        .map((f) => {
          const [a, b, c] = f;
          const va = icoWorld[a], vb = icoWorld[b], vc = icoWorld[c];
          const avgZ = (va.z + vb.z + vc.z) / 3;
          const n = normalizeVec(
            cross(
              { x: vb.x - va.x, y: vb.y - va.y, z: vb.z - va.z },
              { x: vc.x - va.x, y: vc.y - va.y, z: vc.z - va.z }
            )
          );
          // Flip normal outward if pointing inward relative to centroid
          const cx3 = (va.x + vb.x + vc.x) / 3;
          const cy3 = (va.y + vb.y + vc.y) / 3;
          const cz3 = (va.z + vb.z + vc.z) / 3;
          if (dot(n, { x: cx3, y: cy3, z: cz3 }) < 0) {
            n.x = -n.x; n.y = -n.y; n.z = -n.z;
          }
          const diffuse = Math.max(0, dot(n, lightDir));
          const rim = Math.max(0, dot(n, rimLight));
          const facingFront = n.z < 0.12;
          return { f, avgZ, diffuse, rim, facingFront };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      for (const item of sortedFaces) {
        const [a, b, c] = item.f;
        const pa = icoProj[a], pb = icoProj[b], pc = icoProj[c];
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.lineTo(pc.x, pc.y);
        ctx.closePath();

        if (item.facingFront) {
          const baseAlpha = isDark ? 0.08 : 0.055;
          const lightBoost = item.diffuse * (isDark ? 0.24 : 0.16);
          const rimBoost = item.rim * (isDark ? 0.14 : 0.09);
          const mixRgb = item.rim > 0.55 ? cyanRgb : primaryRgb;
          ctx.fillStyle = `rgba(${mixRgb}, ${(baseAlpha + lightBoost + rimBoost).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.56 : 0.36})`;
          ctx.lineWidth = isDark ? 1.25 : 1.05;
          ctx.stroke();
        } else {
          ctx.strokeStyle = `rgba(${primaryRgb}, ${isDark ? 0.16 : 0.12})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Luminous Prism Vertices
      for (const v of icoProj) {
        const depthFade = Math.max(0.25, Math.min(1, 0.85 - v.z * 0.42));
        const r = Math.max(2.1, 3.8 * v.depth);
        ctx.fillStyle = `rgba(${primaryRgb}, ${(isDark ? 0.8 : 0.55) * depthFade})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 255, 255, ${(isDark ? 0.75 : 0.7) * depthFade})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Interactive Click / Tap Shockwave Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.r += 5.2;
        rip.alpha *= 0.945;
        ctx.strokeStyle = `rgba(${primaryRgb}, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
        if (rip.alpha < 0.025) ripples.splice(i, 1);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-100"
      />

      {/* Compact Interactive 3D Live Control Pill (sm+ so narrow phones stay unobstructed) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="hidden sm:flex fixed bottom-5 left-5 z-[64] items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-xl p-1 shadow-[var(--shadow-elevated)]"
      >
        <button
          type="button"
          onClick={() => boostRef.current?.()}
          title="Pulse & spin 3D scene"
          aria-label="Pulse and spin 3D scene"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] font-mono font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-soft)] transition-colors"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">3D Live</span>
        </button>
        <span aria-hidden="true" className="h-3.5 w-px bg-[var(--border-strong)]" />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          title={paused ? 'Play 3D motion' : 'Pause 3D motion'}
          aria-label={paused ? 'Play 3D motion' : 'Pause 3D motion'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] transition-colors"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </motion.div>
    </>
  );
}
