import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ========================================================
   6 Named Interactive Portfolio Portal Bubbles
   Positioned cleanly in normalized viewport coordinates (ndcX, ndcY)
   so they frame the Ocean scene gracefully on desktop, tablet & mobile.
   ======================================================== */
export const BUBBLE_PORTALS = [
  {
    id: 'about',
    label: 'About Me',
    shortLabel: 'About',
    depthTag: '200m',
    tint: '#7BF0EA',
    radius: 0.18,
    speed: 0.42,
    driftAmp: 0.045,
    phase: 0.2,
    desktop: [0.24, 0.52],
    mobile: [0.68, 0.44],
    camDepth: 5.5,
  },
  {
    id: 'skills',
    label: 'Skills',
    shortLabel: 'Skills',
    depthTag: '800m',
    tint: '#37D6D0',
    radius: 0.2,
    speed: 0.36,
    driftAmp: 0.052,
    phase: 1.4,
    desktop: [0.74, 0.38],
    mobile: [0.58, -0.44],
    camDepth: 5.15,
  },
  {
    id: 'projects',
    label: 'Projects',
    shortLabel: 'Projects',
    depthTag: '1600m',
    tint: '#A5F3E5',
    radius: 0.22,
    speed: 0.31,
    driftAmp: 0.05,
    phase: 2.7,
    desktop: [0.72, -0.26],
    mobile: [0.62, -0.86],
    camDepth: 4.95,
  },
  {
    id: 'experience',
    label: 'Experience',
    shortLabel: 'Exp',
    depthTag: '2400m',
    tint: '#5CCDF0',
    radius: 0.17,
    speed: 0.46,
    driftAmp: 0.042,
    phase: 3.9,
    desktop: [0.54, -0.66],
    mobile: [-0.62, -0.87],
    camDepth: 5.7,
  },
  {
    id: 'certifications',
    label: 'Certifications',
    shortLabel: 'Certs',
    depthTag: '3200m',
    tint: '#6CE7E0',
    radius: 0.16,
    speed: 0.5,
    driftAmp: 0.044,
    phase: 4.8,
    desktop: [0.16, -0.62],
    mobile: [0.0, -0.88],
    camDepth: 5.9,
  },
  {
    id: 'contact',
    label: 'Contact',
    shortLabel: 'Contact',
    depthTag: '4000m',
    tint: '#94F7EC',
    radius: 0.17,
    speed: 0.39,
    driftAmp: 0.048,
    phase: 5.6,
    desktop: [0.46, 0.6],
    mobile: [0.54, 0.68],
    camDepth: 5.4,
  },
];

/* ========================================================
   Custom GLSL Thin-Film Iridescent Bubble Shader
   - Harmonic organic surface wobble
   - Pre-burst elastic expansion & capillary tension ripples
   - Mouse-following studio specular highlight + thin-film cyan/aqua rim
   ======================================================== */
const bubbleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uTension;
  uniform float uHover;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWobble;

  void main() {
    vec3 p = position;
    // Gentle underwater liquid deformation + rapid high-frequency ripple right before pop
    float slowWobble =
      sin(p.x * 3.8 + uTime * 2.1 + uPhase) *
      cos(p.y * 3.4 - uTime * 1.7 + uPhase * 0.7) * 0.042;
    float fastTension =
      sin(p.x * 16.0 + uTime * 26.0) *
      sin(p.y * 16.0 - uTime * 22.0) *
      sin(p.z * 16.0 + uTime * 24.0) * 0.075 * uTension;

    float expand = 1.0 + uHover * 0.1 + uTension * 0.38;
    p = (p + normal * (slowWobble + fastTension)) * expand;

    vec4 worldPosition = modelMatrix * vec4(p, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPosition.xyz);
    vWobble = slowWobble * 8.0 + fastTension * 10.0;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const bubbleFragmentShader = /* glsl */ `
  uniform vec3 uTint;
  uniform vec3 uLightDir;
  uniform float uDark;
  uniform float uHover;
  uniform float uTension;
  uniform float uOpacity;
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWobble;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uLightDir);
    vec3 L2 = normalize(vec3(-0.65, -0.55, 0.52));
    vec3 LTop = normalize(vec3(0.0, 1.0, 0.35));

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    // Razor-sharp Fresnel edge -> truly HOLLOW transparent center like real soap/ocean bubbles
    float fresnel = pow(1.0 - ndotv, 3.6);
    float innerRim = pow(1.0 - ndotv, 1.9);

    // Subtle soap-film rainbow-aqua interference ONLY along the curved glass rim
    float film = (1.0 - ndotv) * 9.5 + vWobble * 0.55 + uTime * 0.4;
    vec3 irid = vec3(
      0.55 + 0.45 * sin(film + 0.4),
      0.86 + 0.14 * sin(film + 2.2),
      0.96 + 0.04 * sin(film + 4.3)
    );
    vec3 rimCol = mix(uTint, irid, 0.58);

    // Sharp curved studio light catchlights following the user's mouse cursor
    vec3 H = normalize(L + V);
    float specMain = smoothstep(0.84, 0.96, pow(max(dot(N, H), 0.0), 48.0)) * 1.45;
    float specSoft = pow(max(dot(N, H), 0.0), 22.0) * 0.38;
    // Small secondary bottom-left bounce catchlight from seabed caustics
    vec3 H2 = normalize(L2 + V);
    float specBounce = pow(max(dot(N, H2), 0.0), 54.0) * 0.72;
    // Delicate top Snell's window reflection arc
    vec3 HTop = normalize(LTop + V);
    float specArc = pow(max(dot(N, HTop), 0.0), 34.0) * 0.55;

    // Electric glow builds across the thin film only right as tension peaks before popping
    vec3 col = mix(vec3(0.18, 0.65, 0.78), rimCol, clamp(fresnel * 1.15 + 0.1, 0.0, 1.0));
    col += vec3(0.96, 1.0, 1.0) * (specMain + specBounce + specArc * 0.75);
    col += uTint * (specSoft + uHover * 0.25 + uTension * 0.95);

    // Hollow center (alpha ~0.025 dark / 0.08 light) so fish, sub, and ocean shine right through!
    float centerAlpha = mix(0.08, 0.025, uDark);
    float rimAlpha = fresnel * (0.86 + uHover * 0.18 + uTension * 0.35) + innerRim * (0.06 + uHover * 0.08 + uTension * 0.22);
    float alpha = (centerAlpha + rimAlpha + specMain * 0.85 + specBounce * 0.5 + specArc * 0.38) * uOpacity;
    alpha = clamp(alpha, 0.0, 0.96);

    gl_FragColor = vec4(col, alpha);
  }
`;

/* Soft Glowing Particle Texture for Exploding Cyan Mist Sparks */
function createGlowSprite() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(240, 255, 255, 1)');
  g.addColorStop(0.28, 'rgba(98, 240, 236, 0.88)');
  g.addColorStop(0.65, 'rgba(24, 184, 206, 0.28)');
  g.addColorStop(1, 'rgba(8, 126, 171, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

const DROPLET_COUNT = 72;
const SPARK_COUNT = 48;
const MAX_BURSTS = 3;

/* Reusable 3D Explosion Instance (Droplets + Glowing Sparks + 3 Sonar/Splash Rings) */
function BubbleExplosionPool({ burstQueueRef, isDark }) {
  const { camera } = useThree();
  const groupRefs = useRef([]);
  const dropletRefs = useRef([]);
  const sparkRefs = useRef([]);
  const ringRefs = useRef([[], [], []]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const glowTex = useMemo(() => createGlowSprite(), []);

  // Pre-allocate burst state slots so zero GC pauses happen on click!
  const slots = useMemo(
    () =>
      Array.from({ length: MAX_BURSTS }, () => {
        const dropPos = new Float32Array(DROPLET_COUNT * 3);
        const dropVel = new Float32Array(DROPLET_COUNT * 3);
        const dropSize = new Float32Array(DROPLET_COUNT);
        const sparkPos = new Float32Array(SPARK_COUNT * 3);
        const sparkVel = new Float32Array(SPARK_COUNT * 3);
        const sparkGeo = new THREE.BufferGeometry();
        sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
        return {
          active: false,
          age: 0,
          duration: 1.45,
          origin: new THREE.Vector3(),
          radius: 0.28,
          color: new THREE.Color('#37D6D0'),
          dropPos,
          dropVel,
          dropSize,
          sparkPos,
          sparkVel,
          sparkGeo,
        };
      }),
    []
  );

  useEffect(() => {
    return () => {
      glowTex.dispose();
      slots.forEach((s) => s.sparkGeo.dispose());
    };
  }, [glowTex, slots]);

  const spawnBurst = (burst) => {
    // Pick free or oldest slot
    let slot = slots.find((s) => !s.active);
    if (!slot) slot = slots.reduce((a, b) => (a.age > b.age ? a : b));

    slot.active = true;
    slot.age = 0;
    slot.origin.copy(burst.origin);
    slot.radius = burst.radius || 0.28;
    slot.color.set(burst.color || '#37D6D0');

    // Fibonacci-jittered spherical explosion vectors for realistic water droplet splash
    for (let i = 0; i < DROPLET_COUNT; i++) {
      const y = 1 - (i / (DROPLET_COUNT - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = 2.3999632297 * i + (Math.random() - 0.5) * 0.65;
      const dx = Math.cos(theta) * rad + (Math.random() - 0.5) * 0.25;
      const dy = y + (Math.random() - 0.5) * 0.25;
      const dz = Math.sin(theta) * rad + (Math.random() - 0.5) * 0.25;
      const len = Math.hypot(dx, dy, dz) || 1;
      const speed = (2.1 + Math.random() * 3.6) * (0.85 + slot.radius * 1.4);

      slot.dropPos[i * 3] = (dx / len) * slot.radius * 0.9;
      slot.dropPos[i * 3 + 1] = (dy / len) * slot.radius * 0.9;
      slot.dropPos[i * 3 + 2] = (dz / len) * slot.radius * 0.9;

      slot.dropVel[i * 3] = (dx / len) * speed;
      slot.dropVel[i * 3 + 1] = (dy / len) * speed;
      slot.dropVel[i * 3 + 2] = (dz / len) * speed * 0.85;
      slot.dropSize[i] = 0.016 + Math.random() * 0.036;
    }

    // Wider glowing cyan particle mist dispersion
    for (let i = 0; i < SPARK_COUNT; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const speed = 1.4 + Math.random() * 4.4;
      slot.sparkPos[i * 3] = 0;
      slot.sparkPos[i * 3 + 1] = 0;
      slot.sparkPos[i * 3 + 2] = 0;
      slot.sparkVel[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      slot.sparkVel[i * 3 + 1] = Math.cos(phi) * speed;
      slot.sparkVel[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed * 0.7;
    }
    slot.sparkGeo.attributes.position.needsUpdate = true;
  };

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    while (burstQueueRef.current.length > 0) {
      spawnBurst(burstQueueRef.current.shift());
    }

    slots.forEach((slot, sIdx) => {
      const grp = groupRefs.current[sIdx];
      const dropMesh = dropletRefs.current[sIdx];
      const sparkPts = sparkRefs.current[sIdx];
      if (!grp || !dropMesh || !sparkPts) return;

      if (!slot.active) {
        grp.visible = false;
        return;
      }

      slot.age += dt;
      if (slot.age >= slot.duration) {
        slot.active = false;
        grp.visible = false;
        return;
      }

      grp.visible = true;
      grp.position.copy(slot.origin);
      const progress = slot.age / slot.duration;
      const drag = Math.exp(-3.1 * dt);
      const fade = Math.pow(1 - progress, 1.45);

      // Update glossy physical water droplets with drag + upward buoyancy + subtle wobble
      for (let i = 0; i < DROPLET_COUNT; i++) {
        const ix = i * 3;
        slot.dropVel[ix] *= drag;
        slot.dropVel[ix + 1] = slot.dropVel[ix + 1] * drag + 0.58 * dt; // Buoyancy drift upward
        slot.dropVel[ix + 2] *= drag;

        slot.dropPos[ix] += slot.dropVel[ix] * dt + Math.sin(slot.age * 8 + i) * 0.002;
        slot.dropPos[ix + 1] += slot.dropVel[ix + 1] * dt;
        slot.dropPos[ix + 2] += slot.dropVel[ix + 2] * dt;

        const sc = Math.max(0.001, slot.dropSize[i] * fade * (1.15 - progress * 0.45));
        dummy.position.set(slot.dropPos[ix], slot.dropPos[ix + 1], slot.dropPos[ix + 2]);
        dummy.scale.set(sc * 1.1, sc * 0.94, sc * 1.1);
        dummy.updateMatrix();
        dropMesh.setMatrixAt(i, dummy.matrix);
      }
      dropMesh.instanceMatrix.needsUpdate = true;
      dropMesh.material.opacity = fade * (isDark ? 0.85 : 0.72);

      // Update glowing cyan mist sparks
      const sAttr = slot.sparkGeo.attributes.position;
      for (let i = 0; i < SPARK_COUNT; i++) {
        const ix = i * 3;
        slot.sparkVel[ix] *= Math.exp(-2.4 * dt);
        slot.sparkVel[ix + 1] = slot.sparkVel[ix + 1] * Math.exp(-2.4 * dt) + 0.42 * dt;
        slot.sparkVel[ix + 2] *= Math.exp(-2.4 * dt);
        sAttr.array[ix] += slot.sparkVel[ix] * dt;
        sAttr.array[ix + 1] += slot.sparkVel[ix + 1] * dt;
        sAttr.array[ix + 2] += slot.sparkVel[ix + 2] * dt;
      }
      sAttr.needsUpdate = true;
      sparkPts.material.opacity = Math.pow(1 - progress, 1.25) * (isDark ? 0.92 : 0.65);
      sparkPts.material.color.copy(slot.color);

      // 3 concentric billboarded shockwave splash/sonar rings
      for (let r = 0; r < 3; r++) {
        const ring = ringRefs.current[r][sIdx];
        if (!ring) continue;
        const delay = r * 0.11;
        const rp = Math.min(1, Math.max(0, (slot.age - delay) / (0.85 + r * 0.15)));
        if (rp <= 0 || rp >= 1) {
          ring.visible = false;
          continue;
        }
        ring.visible = true;
        ring.quaternion.copy(camera.quaternion);
        const radius = slot.radius * 0.9 + Math.pow(rp, 0.62) * (1.85 + r * 0.65);
        ring.scale.setScalar(radius);
        ring.material.opacity = Math.pow(1 - rp, 1.8) * (r === 0 ? 0.8 : 0.48) * (isDark ? 1 : 0.72);
        ring.material.color.copy(slot.color);
      }
    });
  });

  return (
    <group>
      {slots.map((slot, sIdx) => (
        <group
          key={`burst-slot-${sIdx}`}
          ref={(el) => {
            groupRefs.current[sIdx] = el;
          }}
          visible={false}
        >
          {/* Physical Water Droplets */}
          <instancedMesh
            ref={(el) => {
              dropletRefs.current[sIdx] = el;
            }}
            args={[null, null, DROPLET_COUNT]}
          >
            <sphereGeometry args={[1, 10, 8]} />
            <meshPhysicalMaterial
              color={isDark ? '#CFFAF7' : '#FFFFFF'}
              emissive={isDark ? '#37D6D0' : '#087EAB'}
              emissiveIntensity={isDark ? 0.35 : 0.1}
              transparent
              opacity={0.85}
              roughness={0.04}
              metalness={0.12}
              clearcoat={1}
              depthWrite={false}
            />
          </instancedMesh>

          {/* Glowing Cyan Particle Mist */}
          <points
            ref={(el) => {
              sparkRefs.current[sIdx] = el;
            }}
            geometry={slot.sparkGeo}
          >
            <pointsMaterial
              map={glowTex}
              color="#7BF0EA"
              size={0.22}
              transparent
              opacity={0.9}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>

          {/* 3 Concentric Cavitation / Sonar Shockwave Rings */}
          {[0, 1, 2].map((rIdx) => (
            <mesh
              key={`ring-${rIdx}`}
              ref={(el) => {
                ringRefs.current[rIdx][sIdx] = el;
              }}
              visible={false}
            >
              <ringGeometry args={[0.92, 1.0, 48]} />
              <meshBasicMaterial
                color="#7BF0EA"
                transparent
                opacity={0.6}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/* ========================================================
   Main R3F Interactive Portal Bubble Field
   - Projects each 3D bubble to 2D screen px for pixel-accurate DOM hit targets
   - Supports ambient bubble pops too via burstRequestRef
   ======================================================== */
export function InteractivePortalBubbles({
  isDark,
  isMobile,
  mouseRef,
  scrollRef,
  hoveredIdRef,
  portalRequestRef,
  ambientBurstRef,
  onTrackUpdate,
  onBubbleBurstComplete,
}) {
  const { camera, size } = useThree();
  const meshRefs = useRef([]);
  const coreRefs = useRef([]);
  const burstQueueRef = useRef([]);

  // Reusable math objects (zero allocations inside useFrame)
  const vForward = useMemo(() => new THREE.Vector3(), []);
  const vRight = useMemo(() => new THREE.Vector3(), []);
  const vUp = useMemo(() => new THREE.Vector3(), []);
  const vWorld = useMemo(() => new THREE.Vector3(), []);
  const vProj = useMemo(() => new THREE.Vector3(), []);
  const vLight = useMemo(() => new THREE.Vector3(), []);

  // Per-bubble animation state machine: 'idle' | 'swelling' | 'cooldown' | 'respawning'
  const states = useMemo(
    () =>
      BUBBLE_PORTALS.map((p) => ({
        id: p.id,
        mode: 'idle',
        timer: 0,
        worldPos: new THREE.Vector3(),
        clientX: 0,
        clientY: 0,
        scale: 1,
        hoverLerp: 0,
      })),
    []
  );

  // Per-bubble custom ShaderMaterial with mouse-reactive specular lighting
  const materials = useMemo(
    () =>
      BUBBLE_PORTALS.map(
        (p) =>
          new THREE.ShaderMaterial({
            vertexShader: bubbleVertexShader,
            fragmentShader: bubbleFragmentShader,
            uniforms: {
              uTime: { value: 0 },
              uPhase: { value: p.phase },
              uTension: { value: 0 },
              uHover: { value: 0 },
              uTint: { value: new THREE.Color(p.tint) },
              uLightDir: { value: new THREE.Vector3(0.4, 0.7, 0.6) },
              uDark: { value: isDark ? 1 : 0 },
              uOpacity: { value: 1 },
            },
            transparent: true,
            depthWrite: false,
            blending: THREE.NormalBlending,
          })
      ),
    []
  );

  useEffect(() => {
    return () => {
      materials.forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const s = scrollRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // Handle ambient background bubble pop requests
    if (ambientBurstRef?.current?.length > 0) {
      while (ambientBurstRef.current.length > 0) {
        const req = ambientBurstRef.current.shift();
        const ndcX = (req.clientX / Math.max(1, size.width)) * 2 - 1;
        const ndcY = -(req.clientY / Math.max(1, size.height)) * 2 + 1;
        const rayVec = vProj.set(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
        const origin = new THREE.Vector3().copy(camera.position).addScaledVector(rayVec, 5.4);
        burstQueueRef.current.push({
          origin,
          radius: 0.24,
          color: req.color || '#37D6D0',
        });
      }
    }

    // Handle portal bubble click requests -> start elastic swell tension phase
    if (portalRequestRef?.current) {
      const id = portalRequestRef.current;
      portalRequestRef.current = null;
      const st = states.find((item) => item.id === id);
      if (st && (st.mode === 'idle' || st.mode === 'respawning')) {
        st.mode = 'swelling';
        st.timer = 0;
      }
    }

    // Camera basis vectors to keep portal bubbles framed in viewport across all scroll depths
    camera.getWorldDirection(vForward);
    vRight.crossVectors(vForward, camera.up).normalize();
    vUp.crossVectors(vRight, vForward).normalize();
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    const aspect = size.width / Math.max(1, size.height);

    // Mouse-following light vector creating live moving reflections on every bubble
    vLight.set(mx * 0.95 + 0.25, my * 0.78 + 0.52, 0.75).normalize();

    const projected = [];

    BUBBLE_PORTALS.forEach((cfg, i) => {
      const mesh = meshRefs.current[i];
      const core = coreRefs.current[i];
      const mat = materials[i];
      const st = states[i];
      if (!mesh || !mat) return;

      const isHovered = hoveredIdRef?.current === cfg.id;
      st.hoverLerp += ((isHovered ? 1 : 0) - st.hoverLerp) * Math.min(1, dt * 10);

      // Update state machine
      let tension = 0;
      let opacity = 1;
      if (st.mode === 'swelling') {
        st.timer += dt;
        const p = Math.min(1, st.timer / 0.14);
        tension = p;
        opacity = 1 - p * 0.15;
        if (st.timer >= 0.14) {
          // Burst! Spawn droplets + cyan sparks + concentric sonar rings
          burstQueueRef.current.push({
            origin: st.worldPos.clone(),
            radius: cfg.radius * 1.25,
            color: cfg.tint,
          });
          onBubbleBurstComplete?.({
            id: cfg.id,
            clientX: st.clientX,
            clientY: st.clientY,
          });
          st.mode = 'cooldown';
          st.timer = 0;
        }
      } else if (st.mode === 'cooldown') {
        st.timer += dt;
        opacity = 0;
        if (st.timer >= 3.4) {
          st.mode = 'respawning';
          st.timer = 0;
        }
      } else if (st.mode === 'respawning') {
        st.timer += dt;
        const rp = Math.min(1, st.timer / 0.9);
        st.scale = 0.08 + Math.pow(rp, 0.55) * 0.92;
        opacity = rp;
        if (rp >= 1) {
          st.mode = 'idle';
          st.scale = 1;
        }
      } else {
        st.scale = 1;
      }

      // Fade Hero portal bubbles cleanly out as user leaves Hero so #about -> #contact stay 100% unobstructed
      const scrollFade = 1 - THREE.MathUtils.smoothstep(s, 0.015, 0.052);
      opacity *= scrollFade;

      // Compute depth-parallax camera-anchored world position
      const [ndcX, ndcY] = isMobile ? cfg.mobile : cfg.desktop;
      const dist = cfg.camDepth;
      const halfH = dist * tanHalfFov;
      const halfW = halfH * aspect;

      // Subtle scroll float + depth-based mouse parallax (disabled on touch mobile so taps don't shift bubbles)
      const depthFactor = isMobile ? 0 : (6.8 - dist) * 0.16;
      const driftX = Math.sin(t * cfg.speed + cfg.phase) * cfg.driftAmp;
      const driftY = Math.cos(t * cfg.speed * 0.85 + cfg.phase) * cfg.driftAmp * 1.25;
      const scrollBob = Math.sin(s * Math.PI * 3) * 0.1;

      const lx = ndcX * halfW + driftX - mx * depthFactor;
      const ly = ndcY * halfH + driftY + scrollBob - my * depthFactor * 0.7;

      vWorld
        .copy(camera.position)
        .addScaledVector(vForward, dist)
        .addScaledVector(vRight, lx)
        .addScaledVector(vUp, ly);

      st.worldPos.copy(vWorld);
      mesh.position.copy(vWorld);
      const rScale = cfg.radius * (isMobile ? 0.56 : 1.0) * st.scale;
      mesh.scale.setScalar(rScale);
      mesh.visible = opacity > 0.01;

      if (core) {
        core.visible = false;
      }

      // Update GLSL shader uniforms
      mat.uniforms.uTime.value = t;
      mat.uniforms.uTension.value = tension;
      mat.uniforms.uHover.value = st.hoverLerp;
      mat.uniforms.uDark.value = isDark ? 1 : 0;
      mat.uniforms.uOpacity.value = opacity;
      mat.uniforms.uLightDir.value.copy(vLight);

      // Project bubble center to 2D viewport coordinates for crisp accessible hit target
      vProj.copy(vWorld).project(camera);
      const screenX = (vProj.x * 0.5 + 0.5) * size.width;
      const screenY = (-vProj.y * 0.5 + 0.5) * size.height;
      const screenRadius = Math.max(
        22,
        ((rScale * (1 + st.hoverLerp * 0.1)) / (2 * halfH)) * size.height * 1.15
      );
      st.clientX = screenX;
      st.clientY = screenY;

      projected.push({
        id: cfg.id,
        x: screenX,
        y: screenY,
        r: screenRadius,
        interactive: scrollFade > 0.5 && (st.mode === 'idle' || st.mode === 'respawning'),
      });
    });

    onTrackUpdate?.(projected);
  });

  return (
    <group>
      {BUBBLE_PORTALS.map((cfg, i) => (
        <group key={cfg.id}>
          <mesh
            ref={(el) => {
              meshRefs.current[i] = el;
            }}
            material={materials[i]}
          >
            <sphereGeometry args={[1, 32, 24]} />
          </mesh>
          {/* Subtle inner bioluminescent portal core pearl */}
          <mesh
            ref={(el) => {
              coreRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[1, 14, 12]} />
            <meshBasicMaterial
              color={cfg.tint}
              transparent
              opacity={0.3}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      <BubbleExplosionPool burstQueueRef={burstQueueRef} isDark={isDark} />
    </group>
  );
}
