import * as THREE from 'three';

/* Procedural HDR-like Underwater Environment Map (IBL via PMREMGenerator)
   Gives brushed titanium, optical glass domes, metallic fish, and bubbles
   realistic overhead sky/surface specular reflections with zero network assets. */
export function createUnderwaterEnvMap(gl, isDark) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  // Vertical gradient: bright sunlit ocean surface -> mid aqua -> deep navy floor
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  if (isDark) {
    grad.addColorStop(0.0, '#c8f5f8'); // Snell window zenith
    grad.addColorStop(0.18, '#37b4c4');
    grad.addColorStop(0.45, '#0b516e');
    grad.addColorStop(0.75, '#062033');
    grad.addColorStop(1.0, '#020b12');
  } else {
    grad.addColorStop(0.0, '#ffffff');
    grad.addColorStop(0.25, '#c2eef7');
    grad.addColorStop(0.55, '#68b9d2');
    grad.addColorStop(1.0, '#2a6c8a');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Soft overhead caustic bright pools for organic metallic/glass reflections
  for (let i = 0; i < 9; i++) {
    const x = (i + 0.5) * (512 / 9) + Math.sin(i * 2.1) * 18;
    const y = 26 + Math.cos(i * 1.7) * 14;
    const r = 28 + (i % 3) * 18;
    const pool = ctx.createRadialGradient(x, y, 2, x, y, r);
    pool.addColorStop(0, isDark ? 'rgba(220,255,255,0.55)' : 'rgba(255,255,255,0.75)');
    pool.addColorStop(1, 'rgba(55,214,208,0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const equirect = new THREE.CanvasTexture(c);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(gl);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);

  equirect.dispose();
  pmrem.dispose();
  return envRT;
}

/* Seamless 256x256 Rippled Sand Bump + Roughness Textures */
export function createBrushedMetalTextures() {
  const w = 256;
  const h = 128;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Horizontal brushed grain streaks
  for (let y = 0; y < h; y++) {
    const seed = Math.sin(y * 12.9898) * 43758.5453;
    const rand = seed - Math.floor(seed);
    const val = Math.round(108 + rand * 44);
    bCtx.fillStyle = `rgb(${val},${val},${val})`;
    bCtx.fillRect(0, y, w, 1);
  }
  for (let i = 0; i < 65; i++) {
    const y = Math.floor((Math.sin(i * 4.3) * 0.5 + 0.5) * h);
    const alpha = 0.08 + (i % 4) * 0.04;
    bCtx.fillStyle = i % 2 === 0 ? `rgba(220,235,245,${alpha})` : `rgba(40,60,75,${alpha})`;
    bCtx.fillRect(0, y, w, 1);
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(4, 1);

  return { bumpMap, roughnessMap: bumpMap };
}

/* Soft Radial Ambient Occlusion Contact Shadow Decal */
export function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(1,8,14,0.72)');
  g.addColorStop(0.5, 'rgba(2,12,22,0.34)');
  g.addColorStop(1, 'rgba(2,12,22,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* Optical Camera Aperture Bokeh Circle (for cinematic DoF particles) */
export function createBokehTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 8, 32, 32, 30);
  g.addColorStop(0, 'rgba(235,252,255,0.22)');
  g.addColorStop(0.68, 'rgba(180,238,245,0.34)');
  g.addColorStop(0.84, 'rgba(220,252,255,0.62)'); // Crisp optical rim
  g.addColorStop(1, 'rgba(55,214,208,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(c);
}

/* Rock PBR Micro-Grain Bump Texture */
export function createRockBumpTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const n1 = Math.sin(x * 0.25 + Math.cos(y * 0.3) * 2.0);
      const n2 = Math.cos(y * 0.42 - x * 0.18);
      const grain = Math.sin((x * 12.9898 + y * 78.233)) * 43758.5453;
      const g = grain - Math.floor(grain);
      const v = Math.round(clampVal((n1 * 0.35 + n2 * 0.35 + (g - 0.5) * 0.35 + 1) * 127.5, 0, 255));
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function clampVal(v, min, max) {
  return v < min ? min : v > max ? max : v;
}
