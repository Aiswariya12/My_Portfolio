import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { Pause, Play, Waves } from 'lucide-react';
import {
  createBokehTexture,
  createBrushedMetalTextures,
  createContactShadowTexture,
  createRockBumpTexture,
} from '../utils/oceanTextures';
import {
  BUBBLE_PORTALS,
  InteractivePortalBubbles,
} from './BubblePortalSystem';

/* ErrorBoundary protects page if WebGL fails or context is lost */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/* Cinematic CSS Fallback for non-WebGL / low-power devices */
function StaticOceanFallback({ isDark }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(16,120,160,0.34), transparent 68%), linear-gradient(180deg, #073047 0%, #061b2c 52%, #030e18 100%)'
          : 'radial-gradient(ellipse 75% 50% at 50% 0%, rgba(8,126,171,0.22), transparent 68%), linear-gradient(180deg, #e5f3f9 0%, #d4ebf6 56%, #c2e0ef 100%)',
      }}
    >
      <div
        className="ocean-ray absolute -top-24 left-[20%] h-[82vh] w-44 rounded-full blur-3xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(200,242,248,0.26), rgba(55,190,200,0.06) 65%, transparent)',
        }}
      />
      <div
        className="ocean-ray absolute -top-28 right-[24%] h-[86vh] w-52 rounded-full blur-3xl"
        style={{
          animationDelay: '-5.5s',
          background:
            'linear-gradient(180deg, rgba(200,242,248,0.2), rgba(8,126,171,0.06) 65%, transparent)',
        }}
      />
    </div>
  );
}

/* ========================================================
   1. Overhead Shimmering Ocean Surface (Snell's Window GLSL)
   ======================================================== */
const surfaceVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;
  void main() {
    vUv = uv;
    vec3 p = position;
    float w = sin(p.x * 0.45 + uTime * 0.85) * 0.22
            + cos(p.y * 0.55 - uTime * 0.65) * 0.18
            + sin((p.x + p.y) * 0.9 + uTime * 1.1) * 0.08;
    p.z += w;
    vWave = w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const surfaceFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uDark;
  varying vec2 vUv;
  varying float vWave;

  float causticPattern(vec2 uv, float t) {
    vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
    vec2 i = vec2(p);
    float c = 1.0;
    float inten = 0.0045;
    for (int n = 0; n < 4; n++) {
      float time = t * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(cos(time - i.x) + sin(time + i.y), sin(time - i.y) + cos(time + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + time) / inten), p.y / (cos(i.y + time) / inten)));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return clamp(pow(abs(c), 8.0), 0.0, 1.0);
  }

  void main() {
    vec2 center = vUv - vec2(0.5, 0.5);
    float dist = length(center);
    float snell = smoothstep(0.52, 0.05, dist);
    float caust = causticPattern(vUv * 1.45, uTime * 0.42);
    vec3 deepCol = mix(vec3(0.76, 0.89, 0.95), vec3(0.03, 0.16, 0.25), uDark);
    vec3 brightCol = mix(vec3(0.96, 0.99, 1.0), vec3(0.56, 0.88, 0.92), uDark);
    vec3 col = mix(deepCol, brightCol, clamp(snell * 0.68 + caust * 0.42 + vWave * 0.22, 0.0, 1.0));
    float alpha = mix(0.28, 0.58, uDark) * smoothstep(0.65, 0.12, dist);
    gl_FragColor = vec4(col, alpha);
  }
`;

function OceanSurface({ isDark }) {
  const matRef = useRef();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDark: { value: isDark ? 1 : 0 },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    matRef.current.uniforms.uDark.value = isDark ? 1 : 0;
  });

  return (
    <mesh position={[0, 6.2, -3.5]} rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[42, 34, 48, 48]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={surfaceVertexShader}
        fragmentShader={surfaceFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

/* ========================================================
   2. Sculpted Seabed Terrain with Live GLSL Caustics
   ======================================================== */
const seabedVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying float vElev;
  varying float vDepth;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vElev = position.z;
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const seabedFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uDark;
  varying vec2 vUv;
  varying float vElev;
  varying float vDepth;

  // Dual-layer Voronoi-style interference caustics
  float causticLayer(vec2 uv, float t) {
    vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
    vec2 i = vec2(p);
    float c = 1.0;
    float inten = 0.0052;
    for (int n = 0; n < 3; n++) {
      float time = t * (1.0 - (3.2 / float(n + 1)));
      i = p + vec2(cos(time - i.x) + sin(time + i.y), sin(time - i.y) + cos(time + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + time) / inten), p.y / (cos(i.y + time) / inten)));
    }
    c /= 3.0;
    c = 1.16 - pow(c, 1.35);
    return clamp(pow(abs(c), 7.5), 0.0, 1.0);
  }

  void main() {
    // High-frequency procedural sand ripple shading + trough ambient occlusion
    float ripple = sin(vUv.x * 68.0 + sin(vUv.y * 18.0) * 1.4) * 0.5 + 0.5;
    float microGrain = fract(sin(dot(floor(vUv * 420.0), vec2(12.9898, 78.233))) * 43758.5453);
    float ao = mix(0.66, 1.0, smoothstep(-0.75, 0.45, vElev)) * mix(0.88, 1.0, ripple);

    float c1 = causticLayer(vUv * 3.8, uTime * 0.55);
    float c2 = causticLayer(vUv * 5.2 + vec2(0.4, 0.7), -uTime * 0.42);
    float c = clamp(c1 * 0.72 + c2 * 0.48, 0.0, 1.0);

    vec3 sandDark = vec3(0.028, 0.115, 0.175);
    vec3 ridgeDark = vec3(0.058, 0.225, 0.315);
    vec3 sandLight = vec3(0.65, 0.81, 0.89);
    vec3 ridgeLight = vec3(0.79, 0.91, 0.96);

    vec3 base = mix(
      mix(sandLight, ridgeLight, smoothstep(-0.7, 0.85, vElev)),
      mix(sandDark, ridgeDark, smoothstep(-0.7, 0.85, vElev)),
      uDark
    );

    base *= ao;
    base += (microGrain - 0.5) * 0.025;

    vec3 causticTint = mix(vec3(0.95, 1.0, 1.0), vec3(0.48, 0.9, 0.92), uDark);
    vec3 col = base + causticTint * c * mix(0.26, 0.38, uDark) * ao;

    // Seamless atmospheric perspective fade into ocean fog
    float fogFactor = smoothstep(5.0, 24.5, vDepth);
    vec3 fogCol = mix(vec3(0.8, 0.9, 0.95), vec3(0.018, 0.075, 0.125), uDark);
    col = mix(col, fogCol, fogFactor);

    float alpha = 1.0 - smoothstep(0.32, 0.52, length(vUv - 0.5));
    gl_FragColor = vec4(col, alpha * (1.0 - fogFactor * 0.52));
  }
`;

function SeabedTerrain({ isDark }) {
  const matRef = useRef();
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(44, 34, 64, 48);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const ridge =
        Math.sin(x * 0.28) * 0.55 +
        Math.cos(y * 0.34 + 0.8) * 0.42 +
        Math.sin((x - y) * 0.65) * 0.18 +
        Math.cos(x * 1.15 + y * 0.9) * 0.06;
      pos.setZ(i, ridge);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDark: { value: isDark ? 1 : 0 },
    }),
    []
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    matRef.current.uniforms.uDark.value = isDark ? 1 : 0;
  });

  return (
    <mesh geometry={geometry} position={[0, -9.6, -5.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <shaderMaterial
        ref={matRef}
        vertexShader={seabedVertexShader}
        fragmentShader={seabedFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

/* Distant Atmospheric Underwater Reef + Baked AO Contact Shadows + Rock Bump Texture */
function DistantReef({ isDark }) {
  const formations = useMemo(
    () => [
      { pos: [-9.8, -8.8, -11.5], scale: [3.2, 2.2, 2.4], rot: [0.1, 0.5, 0.08] },
      { pos: [-6.4, -9.3, -12.8], scale: [2.4, 1.5, 1.9], rot: [-0.08, 1.2, -0.05] },
      { pos: [8.8, -8.6, -12.2], scale: [3.5, 2.6, 2.5], rot: [0.06, -0.7, -0.08] },
      { pos: [5.4, -9.4, -13.6], scale: [2.2, 1.4, 1.8], rot: [0.05, 0.9, 0.04] },
      { pos: [0.5, -9.6, -15.5], scale: [4.8, 1.8, 2.2], rot: [0.0, 0.3, 0.0] },
    ],
    []
  );

  const rockBump = useMemo(() => createRockBumpTexture(), []);
  const aoTex = useMemo(() => createContactShadowTexture(), []);

  useEffect(() => {
    return () => {
      rockBump.dispose();
      aoTex.dispose();
    };
  }, [rockBump, aoTex]);

  const color = isDark ? '#092438' : '#7ba9bf';

  return (
    <group>
      {formations.map((f, i) => (
        <group key={i}>
          <mesh position={f.pos} scale={f.scale} rotation={f.rot}>
            <dodecahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              color={color}
              bumpMap={rockBump}
              bumpScale={0.14}
              roughness={0.88}
              metalness={0.08}
            />
          </mesh>
          {/* Ambient occlusion contact shadow grounding boulder onto rippled seabed */}
          <mesh
            position={[f.pos[0], -9.45, f.pos[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[f.scale[0] * 2.7, f.scale[2] * 2.7, 1]}
          >
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={aoTex}
              transparent
              opacity={isDark ? 0.65 : 0.32}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* Gentle Swaying Deep-Sea Kelp / Seagrass Clusters (Instanced PBR) */
function KelpForest({ count = 26, isDark }) {
  const instRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const bladeGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.16, 2.8, 1, 8);
    g.translate(0, 1.4, 0); // Pivot at seabed root
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const taper = 1 - Math.pow(y / 2.8, 1.2) * 0.85;
      pos.setX(i, pos.getX(i) * taper);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const stalks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const rand = (s) => {
          const x = Math.sin((i + 1) * s * 12.9898) * 43758.5453;
          return x - Math.floor(x);
        };
        return {
          x: side * (5.2 + rand(1.9) * 5.6),
          z: -9.5 - rand(3.3) * 4.5,
          y: -9.65,
          h: 0.72 + rand(5.1) * 0.9,
          rotY: rand(7.3) * Math.PI,
          phase: rand(9.7) * Math.PI * 2,
          speed: 0.7 + rand(4.1) * 0.55,
        };
      }),
    [count]
  );

  useEffect(() => () => bladeGeo.dispose(), [bladeGeo]);

  useFrame(({ clock }) => {
    if (!instRef.current) return;
    const t = clock.getElapsedTime();
    stalks.forEach((s, i) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(
        Math.sin(t * s.speed * 0.7 + s.phase) * 0.14,
        s.rotY,
        Math.cos(t * s.speed + s.phase) * 0.2
      );
      dummy.scale.set(1, s.h, 1);
      dummy.updateMatrix();
      instRef.current.setMatrixAt(i, dummy.matrix);
    });
    instRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={instRef} args={[bladeGeo, null, count]}>
      <meshStandardMaterial
        color={isDark ? '#0e4954' : '#3a8896'}
        roughness={0.62}
        metalness={0.1}
        transparent
        opacity={isDark ? 0.62 : 0.42}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

/* Graceful Distant Manta Ray with Sinusoidal Wing Undulation */
function GlidingManta({ isDark }) {
  const groupRef = useRef();

  const { geometry, basePos } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(3.8, 2.2, 24, 12);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    // Sculpt smooth diamond/wing silhouette tapering backward into a slender tail
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i); // -1.9 .. 1.9 wingspan
      const z = pos.getZ(i); // -1.1 .. 1.1 nose->tail
      const absX = Math.abs(x) / 1.9;
      // Narrow wingtips as absX approaches 1
      const zShape = z * (1 - Math.pow(absX, 1.35) * 0.72) + Math.pow(absX, 1.6) * 0.45;
      // Slight dorsal arch along spine
      const arch = Math.cos(absX * Math.PI * 0.5) * 0.14 * (1 - Math.abs(z) / 1.2);
      pos.setZ(i, zShape);
      pos.setY(i, arch);
    }
    geo.computeVertexNormals();
    return { geometry: geo, basePos: new Float32Array(pos.array) };
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = basePos[i * 3];
      const by = basePos[i * 3 + 1];
      const bz = basePos[i * 3 + 2];
      const wingDist = Math.abs(bx) / 1.9;
      const flap = Math.sin(t * 1.45 - wingDist * 2.6 - bz * 0.5) * 0.38 * Math.pow(wingDist, 1.3);
      pos.setY(i, by + flap);
    }
    pos.needsUpdate = true;

    if (groupRef.current) {
      const orbit = t * 0.085 + 0.9;
      const rx = 8.4;
      const rz = 4.6;
      const x = Math.cos(orbit) * rx;
      const z = -9.5 + Math.sin(orbit) * rz;
      const y = -4.2 + Math.sin(t * 0.25) * 0.55;
      groupRef.current.position.set(x, y, z);
      const dx = -Math.sin(orbit) * rx;
      const dz = Math.cos(orbit) * rz;
      groupRef.current.rotation.y = Math.atan2(dx, dz) + Math.PI;
      groupRef.current.rotation.z = Math.sin(t * 0.25) * 0.07;
    }
  });

  return (
    <group ref={groupRef} scale={0.78}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={isDark ? '#1c4d64' : '#3d7995'}
          roughness={0.55}
          metalness={0.28}
          transparent
          opacity={isDark ? 0.55 : 0.36}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Slender whip tail */}
      <mesh position={[0, 0.02, 1.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.005, 1.7, 6]} />
        <meshStandardMaterial
          color={isDark ? '#173f54' : '#2f6a86'}
          transparent
          opacity={isDark ? 0.5 : 0.32}
        />
      </mesh>
    </group>
  );
}

/* ========================================================
   3. Volumetric Underwater God-Rays (Soft Shader Falloff)
   ======================================================== */
const rayVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const rayFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uAlpha;
  uniform float uSeed;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float edgeX = sin(vUv.x * 3.14159);
    float softX = pow(clamp(edgeX, 0.0, 1.0), 2.2);
    float vert = smoothstep(0.0, 0.65, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float shimmer = 0.72 + 0.28 * sin(vUv.x * 11.0 + uTime * 0.65 + uSeed);
    float a = softX * vert * shimmer * uAlpha;
    gl_FragColor = vec4(uColor, a);
  }
`;

function VolumetricRays({ isDark }) {
  const groupRef = useRef();
  const configs = useMemo(
    () => [
      { x: -5.4, z: -6.8, rotZ: -0.24, w: 3.4, h: 19, seed: 0.4, speed: 0.3 },
      { x: -1.8, z: -8.0, rotZ: -0.15, w: 4.4, h: 21, seed: 1.9, speed: 0.24 },
      { x: 1.8, z: -7.2, rotZ: -0.09, w: 4.0, h: 20, seed: 3.2, speed: 0.28 },
      { x: 5.2, z: -7.8, rotZ: -0.2, w: 3.2, h: 18, seed: 4.7, speed: 0.34 },
    ],
    []
  );

  const materials = useMemo(
    () =>
      configs.map(
        (c) =>
          new THREE.ShaderMaterial({
            vertexShader: rayVertexShader,
            fragmentShader: rayFragmentShader,
            uniforms: {
              uTime: { value: 0 },
              uAlpha: { value: isDark ? 0.14 : 0.11 },
              uSeed: { value: c.seed },
              uColor: { value: new THREE.Color(isDark ? '#8EE3EB' : '#FFFFFF') },
            },
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
          })
      ),
    [configs]
  );

  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    materials.forEach((mat, i) => {
      const cfg = configs[i];
      mat.uniforms.uTime.value = t;
      mat.uniforms.uAlpha.value = (isDark ? 0.15 : 0.11) + Math.sin(t * 0.4 + cfg.seed) * 0.03;
      mat.uniforms.uColor.value.set(isDark ? '#8EE3EB' : '#F4FBFE');
      const mesh = groupRef.current.children[i];
      if (mesh) mesh.rotation.z = cfg.rotZ + Math.sin(t * cfg.speed + cfg.seed) * 0.035;
    });
  });

  return (
    <group ref={groupRef} position={[0, 6.2, 0]}>
      {configs.map((c, i) => (
        <mesh
          key={i}
          position={[c.x, -4.6, c.z]}
          rotation={[0, 0, c.rotZ]}
          material={materials[i]}
        >
          <planeGeometry args={[c.w, c.h]} />
        </mesh>
      ))}
    </group>
  );
}

/* ========================================================
   4. Detailed PBR Deep-Sea Research Submarine (Interactive Hero Centerpiece)
   ======================================================== */
function ResearchSubmarine({ scrollRef, mouseRef, isDark, isMobile }) {
  const rootRef = useRef();
  const propLeftRef = useRef();
  const propRightRef = useRef();
  const sonarRingRef = useRef();
  const bubbleTrailRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const metalMaps = useMemo(() => createBrushedMetalTextures(), []);
  const initPos = useMemo(
    () => (isMobile ? [0.0, -2.05, -3.4] : [2.35, 0.05, -0.65]),
    [isMobile]
  );

  // Sculpted streamlined teardrop submarine pressure hull via LatheGeometry
  const hullGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -2.55), // Stern tip
      new THREE.Vector2(0.16, -2.35),
      new THREE.Vector2(0.38, -1.85),
      new THREE.Vector2(0.62, -1.1),
      new THREE.Vector2(0.76, -0.3),
      new THREE.Vector2(0.78, 0.55),
      new THREE.Vector2(0.72, 1.15),
      new THREE.Vector2(0.58, 1.52), // Bow viewport collar
    ];
    const g = new THREE.LatheGeometry(pts, 44);
    g.rotateX(Math.PI / 2); // Align nose along +Z
    return g;
  }, []);

  // Soft volumetric headlight beam cone shader
  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: rayVertexShader,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uAlpha;
          varying vec2 vUv;
          void main() {
            float fade = smoothstep(0.0, 0.92, vUv.y);
            float core = pow(sin(vUv.x * 3.14159), 1.4);
            gl_FragColor = vec4(uColor, fade * core * uAlpha);
          }
        `,
        uniforms: {
          uColor: { value: new THREE.Color('#DCF6FA') },
          uAlpha: { value: isDark ? 0.14 : 0.06 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    []
  );

  // Subtle stern thruster cavitation micro-bubbles
  const trailBubbles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        offsetZ: -(i / 24) * 3.6 - 2.6,
        side: i % 2 === 0 ? 0.34 : -0.34,
        phase: i * 0.72,
        speed: 1.4 + (i % 4) * 0.25,
        r: 0.018 + (i % 3) * 0.012,
      })),
    []
  );

  useEffect(() => {
    return () => {
      hullGeo.dispose();
      beamMat.dispose();
      metalMaps.bumpMap?.dispose();
      metalMaps.roughnessMap?.dispose();
    };
  }, [hullGeo, beamMat, metalMaps]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const s = scrollRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;
    const dt = Math.min(delta, 0.05);
    const ease = 1 - Math.exp(-3.6 * dt);

    beamMat.uniforms.uAlpha.value = isDark ? 0.095 : 0.04;

    if (rootRef.current) {
      // Open right-half Hero showcase on desktop (portrait pod removed);
      // cleanly beneath copy on mobile. Smoothly steers & banks with cursor.
      const baseX = isMobile ? 0.0 : 2.35;
      const baseY = isMobile ? -2.05 : 0.05;
      const baseZ = isMobile ? -3.4 : -0.65;
      const baseScale = isMobile ? 0.58 : 1.04;

      const targetX =
        baseX + s * (isMobile ? 0.5 : -2.1) + mx * (isMobile ? 0.25 : 0.72) + Math.sin(t * 0.28) * 0.12;
      const targetY =
        baseY + s * 1.15 + my * (isMobile ? 0.18 : 0.48) + Math.cos(t * 0.38) * 0.1;
      const targetZ = baseZ - s * 4.35 + my * 0.24;

      const vx = targetX - rootRef.current.position.x;
      rootRef.current.position.x += vx * ease;
      rootRef.current.position.y += (targetY - rootRef.current.position.y) * ease;
      rootRef.current.position.z += (targetZ - rootRef.current.position.z) * ease;

      const targetYaw = -0.68 + mx * 0.32 + s * 0.35 + Math.sin(t * 0.22) * 0.04;
      const targetPitch = -my * 0.16 + s * 0.08 + Math.cos(t * 0.32) * 0.016;
      const targetRoll = THREE.MathUtils.clamp(-vx * 0.16, -0.18, 0.18) + Math.sin(t * 0.26) * 0.015;

      rootRef.current.rotation.y += (targetYaw - rootRef.current.rotation.y) * ease;
      rootRef.current.rotation.x += (targetPitch - rootRef.current.rotation.x) * ease;
      rootRef.current.rotation.z += (targetRoll - rootRef.current.rotation.z) * ease;

      const sc = Math.max(0.42, baseScale - s * 0.24);
      rootRef.current.scale.setScalar(sc);
    }

    // Periodic animated 3D sonar pulse ring radiating from mast beacon
    if (sonarRingRef.current) {
      const cycle = (t * 0.28) % 1;
      const radius = 0.18 + cycle * 3.4;
      sonarRingRef.current.scale.setScalar(radius);
      const fade = Math.pow(1 - cycle, 1.8) * (isDark ? 0.58 : 0.36);
      sonarRingRef.current.material.opacity = fade;
    }

    if (propLeftRef.current) propLeftRef.current.rotation.z += dt * 7.2;
    if (propRightRef.current) propRightRef.current.rotation.z -= dt * 7.2;

    if (bubbleTrailRef.current) {
      trailBubbles.forEach((b, i) => {
        const cycle = (t * b.speed + b.phase) % 3.6;
        const z = -2.45 - cycle;
        const driftY = cycle * 0.14 + Math.sin(t * 3 + b.phase) * 0.04;
        const driftX = b.side + Math.cos(t * 2.6 + b.phase) * 0.06;
        const fade = Math.max(0.01, 1 - cycle / 3.6);
        dummy.position.set(driftX, -0.05 + driftY, z);
        dummy.scale.setScalar(b.r * (0.7 + fade * 0.6));
        dummy.updateMatrix();
        bubbleTrailRef.current.setMatrixAt(i, dummy.matrix);
      });
      bubbleTrailRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const hullColor = isDark ? '#1a3345' : '#4a6b7e';
  const trimColor = isDark ? '#274b61' : '#65889c';
  const accentColor = '#37D6D0';

  return (
    <group ref={rootRef} position={initPos} rotation={[0.04, -0.68, 0]}>
      {/* Main Streamlined Pressure Hull (PBR Brushed Titanium) */}
      <mesh geometry={hullGeo}>
        <meshStandardMaterial
          color={hullColor}
          metalness={0.86}
          roughness={0.32}
          bumpMap={metalMaps.bumpMap}
          bumpScale={0.018}
          roughnessMap={metalMaps.roughnessMap}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Precision Hull Structural Panel Bands */}
      {[-0.85, 0.05, 0.92].map((z) => (
        <mesh key={z} position={[0, 0, z]}>
          <torusGeometry args={[z < -0.5 ? 0.68 : 0.78, 0.022, 12, 64]} />
          <meshStandardMaterial color={trimColor} metalness={0.92} roughness={0.26} />
        </mesh>
      ))}

      {/* Subtle Chamfered Champagne-Aqua Hull Stripe */}
      <mesh position={[0, 0.02, 1.49]}>
        <torusGeometry args={[0.585, 0.036, 14, 64]} />
        <meshStandardMaterial color={trimColor} metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Hemispherical Bow Observation Glass Dome (Seawater IOR 1.333) */}
      <mesh position={[0, 0.02, 1.48]} scale={[1, 1, 0.88]}>
        <sphereGeometry args={[0.56, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshPhysicalMaterial
          color={isDark ? '#88dce8' : '#c8eff6'}
          transparent
          opacity={0.34}
          roughness={0.04}
          metalness={0.05}
          ior={1.333}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={1}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* Warm Interior Cockpit Instrument Glow (cinematic warm-vs-cool contrast) */}
      <mesh position={[0, 0.02, 1.42]}>
        <sphereGeometry args={[0.26, 20, 18]} />
        <meshStandardMaterial
          color="#ffe2b5"
          emissive="#f5b462"
          emissiveIntensity={isDark ? 1.35 : 0.65}
          roughness={0.3}
          transparent
          opacity={0.85}
        />
      </mesh>
      <pointLight
        position={[0, 0.04, 1.9]}
        intensity={isDark ? 0.95 : 0.35}
        color="#f5c078"
        distance={3.6}
        decay={2}
      />

      {/* Conning Sail Tower */}
      <mesh position={[0, 0.92, 0.12]} scale={[0.42, 0.72, 1.15]}>
        <boxGeometry args={[0.68, 0.72, 0.95]} />
        <meshStandardMaterial
          color={hullColor}
          metalness={0.86}
          roughness={0.34}
          bumpMap={metalMaps.bumpMap}
          bumpScale={0.014}
        />
      </mesh>
      {/* Rounded sail cap & masts */}
      <mesh position={[0, 1.18, 0.12]} scale={[0.42, 0.25, 1.15]}>
        <sphereGeometry args={[0.36, 20, 14]} />
        <meshStandardMaterial color={trimColor} metalness={0.9} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.42, 0.28]}>
        <cylinderGeometry args={[0.02, 0.026, 0.56, 12]} />
        <meshStandardMaterial color={trimColor} metalness={0.94} roughness={0.24} />
      </mesh>
      {/* Mast beacon light */}
      <mesh position={[0, 1.72, 0.28]}>
        <sphereGeometry args={[0.036, 12, 12]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>
      {/* Animated 3D Sonar Pulse Ring radiating from mast beacon */}
      <mesh ref={sonarRingRef} position={[0, 1.72, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.012, 8, 64]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.45}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Sail hydroplane dive fins */}
      <mesh position={[0.34, 0.96, 0.22]} rotation={[0.05, 0, -0.05]} scale={[0.55, 0.05, 0.26]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={trimColor} metalness={0.88} roughness={0.3} />
      </mesh>
      <mesh position={[-0.34, 0.96, 0.22]} rotation={[0.05, 0, 0.05]} scale={[0.55, 0.05, 0.26]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={trimColor} metalness={0.88} roughness={0.3} />
      </mesh>

      {/* Side Research Viewport Windows (subtle warm-aqua cabin glow) */}
      {[0.2, 0.6].map((z) => (
        <group key={`port-${z}`}>
          <mesh position={[0.76, 0.08, z]} rotation={[0, Math.PI / 2, 0]}>
            <circleGeometry args={[0.075, 16]} />
            <meshBasicMaterial color="#ffe6bf" transparent opacity={isDark ? 0.78 : 0.45} />
          </mesh>
          <mesh position={[-0.76, 0.08, z]} rotation={[0, -Math.PI / 2, 0]}>
            <circleGeometry args={[0.075, 16]} />
            <meshBasicMaterial color="#ffe6bf" transparent opacity={isDark ? 0.78 : 0.45} />
          </mesh>
        </group>
      ))}

      {/* Bow Floodlight Pods + Twin Volumetric Cones */}
      {[-0.44, 0.44].map((x) => (
        <group key={`light-${x}`} position={[x, -0.26, 1.48]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.085, 0.18, 16]} />
            <meshStandardMaterial color={trimColor} metalness={0.92} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.09]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#F2FCFF" />
          </mesh>
          {/* Soft volumetric floodlight cone cutting through water */}
          <mesh
            position={[0, -0.18, 2.25]}
            rotation={[-Math.PI / 2 + 0.08, 0, 0]}
            material={beamMat}
          >
            <coneGeometry args={[1.05, 4.4, 24, 1, true]} />
          </mesh>
        </group>
      ))}

      {/* Stern Cruciform Stabilizer Fins & Rudder */}
      <mesh position={[0, 0.0, -2.0]} scale={[1.25, 0.05, 0.56]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={trimColor} metalness={0.88} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.0, -2.02]} scale={[0.05, 1.25, 0.56]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={trimColor} metalness={0.88} roughness={0.32} />
      </mesh>

      {/* Dual Ducted Stern Thrusters & Counter-Rotating Brass-Titanium Propellers */}
      {[-0.34, 0.34].map((x, idx) => (
        <group key={`thruster-${x}`} position={[x, -0.05, -2.28]}>
          <mesh>
            <torusGeometry args={[0.16, 0.028, 12, 28]} />
            <meshStandardMaterial color={trimColor} metalness={0.94} roughness={0.22} />
          </mesh>
          <group ref={idx === 0 ? propLeftRef : propRightRef}>
            {[0, 1, 2, 3].map((b) => (
              <mesh
                key={b}
                rotation={[0, 0.35, (b * Math.PI) / 2]}
                position={[0, 0, 0]}
              >
                <boxGeometry args={[0.04, 0.27, 0.014]} />
                <meshStandardMaterial color="#b59461" metalness={0.92} roughness={0.25} />
              </mesh>
            ))}
          </group>
        </group>
      ))}

      {/* Stern Cavitation Bubble Stream */}
      <instancedMesh ref={bubbleTrailRef} args={[null, null, trailBubbles.length]}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshPhysicalMaterial
          color="#D8F8FF"
          transparent
          opacity={isDark ? 0.42 : 0.35}
          roughness={0.05}
          clearcoat={1}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

/* ========================================================
   5. Naturalistic Fresnel-Shaded Jellyfish with Flowing Tentacles
   ======================================================== */
const jellyVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vHeight;
  void main() {
    vec3 p = position;
    float margin = smoothstep(0.32, -0.18, p.y);
    float pulse = sin(uTime * 1.85 - margin * 1.4);
    p.xz *= 1.0 + pulse * 0.12 * margin;
    p.y += sin(uTime * 1.85) * 0.04 * (1.0 - margin);
    vHeight = p.y;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const jellyFragmentShader = /* glsl */ `
  uniform vec3 uCoreColor;
  uniform vec3 uRimColor;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vHeight;
  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 2.1);
    float rimFade = smoothstep(-0.22, 0.35, vHeight);
    vec3 col = mix(uCoreColor, uRimColor, fresnel * 0.85 + 0.15);
    float alpha = (0.14 + fresnel * 0.62) * (0.65 + rimFade * 0.35);
    gl_FragColor = vec4(col, alpha);
  }
`;

function RealisticJellyfish({ position, scale = 1, speed = 1, phase = 0, rimColor = '#8BE8E5' }) {
  const groupRef = useRef();
  const tentacleRefs = useRef([]);

  // Authentic curved bell silhouette via LatheGeometry
  const bellGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.56),
      new THREE.Vector2(0.22, 0.53),
      new THREE.Vector2(0.42, 0.42),
      new THREE.Vector2(0.55, 0.24),
      new THREE.Vector2(0.58, 0.04),
      new THREE.Vector2(0.52, -0.08),
      new THREE.Vector2(0.42, -0.14),
    ];
    return new THREE.LatheGeometry(pts, 36);
  }, []);

  const tentacleGeos = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? 0.34 : 0.19;
      const len = i % 2 === 0 ? 1.55 : 1.1;
      const curvePts = [];
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        curvePts.push(
          new THREE.Vector3(
            Math.cos(a) * r + Math.sin(t * 3.0 + i) * 0.06,
            -0.06 - t * len,
            Math.sin(a) * r + Math.cos(t * 2.5 + i) * 0.06
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(curvePts);
      return new THREE.TubeGeometry(curve, 16, i % 2 === 0 ? 0.009 : 0.016, 6, false);
    });
  }, []);

  const bellMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: jellyVertexShader,
        fragmentShader: jellyFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uCoreColor: { value: new THREE.Color('#0E5E7A') },
          uRimColor: { value: new THREE.Color(rimColor) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [rimColor]
  );

  useEffect(() => {
    return () => {
      bellGeometry.dispose();
      tentacleGeos.forEach((g) => g.dispose());
      bellMat.dispose();
    };
  }, [bellGeometry, tentacleGeos, bellMat]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase;
    bellMat.uniforms.uTime.value = t;
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.42) * 0.55;
      groupRef.current.position.x = position[0] + Math.cos(t * 0.24) * 0.35;
      groupRef.current.rotation.z = Math.sin(t * 0.32) * 0.14;
      groupRef.current.rotation.x = Math.cos(t * 0.22) * 0.08;
    }
    tentacleRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.x = Math.sin(t * 1.45 + i * 0.6) * 0.12;
      mesh.rotation.z = Math.cos(t * 1.2 + i * 0.8) * 0.11;
    });
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh geometry={bellGeometry} material={bellMat} />
      {/* Subtle inner bioluminescent bell core */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.16, 18, 14]} />
        <meshBasicMaterial
          color="#CFF6F2"
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {tentacleGeos.map((geo, i) => (
        <mesh
          key={i}
          ref={(el) => {
            tentacleRefs.current[i] = el;
          }}
          geometry={geo}
        >
          <meshBasicMaterial
            color="#A5F3E5"
            transparent
            opacity={i % 2 === 0 ? 0.24 : 0.32}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ========================================================
   6. Sculpted PBR Streamlined Fish School (Natural Swimming Undulation)
   ======================================================== */
function RealisticFishSchool({ count = 12, isDark }) {
  const fishRefs = useRef([]);

  // Streamlined fusiform fish body via LatheGeometry
  const bodyGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.56), // Snout tip
      new THREE.Vector2(0.11, 0.44),
      new THREE.Vector2(0.17, 0.22),
      new THREE.Vector2(0.15, -0.05),
      new THREE.Vector2(0.09, -0.32),
      new THREE.Vector2(0.035, -0.52), // Tail peduncle
    ];
    const g = new THREE.LatheGeometry(pts, 18);
    g.rotateX(Math.PI / 2); // Orient along +Z forward
    g.scale(0.55, 1.0, 1.0); // Natural narrow lateral profile
    return g;
  }, []);

  // Forked crescent caudal fin
  const tailGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.28, 0.24, 0.42, 0.26);
    shape.quadraticCurveTo(0.26, 0.04, 0.22, 0);
    shape.quadraticCurveTo(0.26, -0.04, 0.42, -0.26);
    shape.quadraticCurveTo(0.28, -0.24, 0, 0);
    const g = new THREE.ShapeGeometry(shape);
    g.rotateY(Math.PI / 2);
    return g;
  }, []);

  // Dorsal fin silhouette
  const dorsalGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.08, 0.16, -0.24, 0.12);
    shape.lineTo(-0.3, 0);
    shape.closePath();
    const g = new THREE.ShapeGeometry(shape);
    g.rotateY(-Math.PI / 2);
    return g;
  }, []);

  // Side pectoral fin silhouette
  const pectoralGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.18, -0.05, 0.28, -0.14);
    shape.quadraticCurveTo(0.12, -0.16, 0, -0.08);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, []);

  useEffect(() => {
    return () => {
      bodyGeo.dispose();
      tailGeo.dispose();
      dorsalGeo.dispose();
      pectoralGeo.dispose();
    };
  }, [bodyGeo, tailGeo, dorsalGeo, pectoralGeo]);

  const fishMeta = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const lane = i % 2 === 0 ? 1 : -1;
        return {
          radiusX: 5.2 + (i % 4) * 1.4,
          radiusZ: 3.4 + (i % 3) * 1.7,
          baseY: -6.0 + (i % 5) * 1.85,
          speed: 0.13 + (i % 4) * 0.032,
          phase: (i / count) * Math.PI * 2,
          scale: 0.36 + (i % 3) * 0.09,
          dir: lane,
        };
      }),
    [count]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    fishMeta.forEach((cfg, i) => {
      const fish = fishRefs.current[i];
      if (!fish) return;
      const a = t * cfg.speed * cfg.dir + cfg.phase;
      const x = Math.cos(a) * cfg.radiusX;
      const z = -6.2 + Math.sin(a) * cfg.radiusZ;
      const y = cfg.baseY + Math.sin(t * 0.65 + cfg.phase) * 0.25;
      fish.position.set(x, y, z);

      const dx = -Math.sin(a) * cfg.radiusX * cfg.dir;
      const dz = Math.cos(a) * cfg.radiusZ * cfg.dir;
      const heading = Math.atan2(dx, dz);
      // Natural slight body swim yaw
      fish.rotation.y = heading + Math.sin(t * 5.2 + cfg.phase) * 0.06;

      // Tail beat
      const tail = fish.children[1];
      if (tail) tail.rotation.y = Math.sin(t * 6.8 + cfg.phase) * 0.38;
    });
  });

  const bodyColor = isDark ? '#78b4c9' : '#2f7292';
  const finColor = isDark ? '#5496ad' : '#1b5a77';

  return (
    <group>
      {fishMeta.map((cfg, i) => (
        <group
          key={i}
          ref={(el) => {
            fishRefs.current[i] = el;
          }}
          scale={cfg.scale}
        >
          <mesh geometry={bodyGeo}>
            <meshStandardMaterial
              color={bodyColor}
              metalness={0.74}
              roughness={0.28}
              transparent
              opacity={isDark ? 0.68 : 0.56}
            />
          </mesh>
          <mesh geometry={tailGeo} position={[0, 0, -0.5]}>
            <meshStandardMaterial
              color={finColor}
              metalness={0.4}
              roughness={0.45}
              transparent
              opacity={isDark ? 0.5 : 0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={dorsalGeo} position={[0, 0.14, 0.06]}>
            <meshStandardMaterial
              color={finColor}
              metalness={0.35}
              roughness={0.5}
              transparent
              opacity={isDark ? 0.44 : 0.36}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={pectoralGeo} position={[0.08, -0.04, 0.14]} rotation={[0.25, -0.45, -0.35]}>
            <meshStandardMaterial
              color={finColor}
              transparent
              opacity={isDark ? 0.38 : 0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={pectoralGeo} position={[-0.08, -0.04, 0.14]} rotation={[0.25, Math.PI + 0.45, 0.35]}>
            <meshStandardMaterial
              color={finColor}
              transparent
              opacity={isDark ? 0.38 : 0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ========================================================
   7. Physics-Inspired Translucent Rising Bubbles (Instanced PBR + Screen Hit Tracking)
   ======================================================== */
function PhysicsBubbles({ count = 42, isDark, ambientBubbleScreenRef }) {
  const { camera, size } = useThree();
  const instRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const projVec = useMemo(() => new THREE.Vector3(), []);

  const bubbles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const rand = (s) => {
          const x = Math.sin((i + 1) * s * 12.9898) * 43758.5453;
          return x - Math.floor(x);
        };
        const r = 0.032 + rand(2.3) * 0.072;
        return {
          x0: (rand(1.1) - 0.5) * 20,
          y: (rand(3.7) - 0.5) * 24,
          z: -9 + rand(5.1) * 11,
          r,
          // Realistic buoyancy: larger bubbles rise noticeably faster
          speed: 0.38 + r * 9.5 + rand(7.3) * 0.18,
          wobbleAmp: 0.12 + rand(8.9) * 0.18,
          wobbleFreq: 1.0 + rand(4.7) * 1.4,
          phase: rand(9.1) * Math.PI * 2,
          popCooldown: 0,
        };
      }),
    [count]
  );

  useFrame(({ clock }, delta) => {
    if (!instRef.current) return;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const hits = ambientBubbleScreenRef ? ambientBubbleScreenRef.current : null;
    if (hits) hits.length = 0;

    bubbles.forEach((b, i) => {
      if (b.popCooldown > 0) {
        b.popCooldown = Math.max(0, b.popCooldown - dt);
        dummy.position.set(b.x0, b.y, b.z);
        dummy.scale.setScalar(0.0001);
        dummy.updateMatrix();
        instRef.current.setMatrixAt(i, dummy.matrix);
        return;
      }

      b.y += b.speed * dt;
      if (b.y > 9) b.y = -11;
      const wx = Math.sin(t * b.wobbleFreq + b.phase) * b.wobbleAmp;
      const wz = Math.cos(t * b.wobbleFreq * 0.8 + b.phase) * b.wobbleAmp * 0.6;
      // Boyle's law inspired expansion: bubbles grow subtly as pressure drops near the surface
      const expansion = 1 + Math.max(0, (b.y + 11) / 20) * 0.32;
      const rad = b.r * expansion;
      const px = b.x0 + wx;
      const pz = b.z + wz;
      dummy.position.set(px, b.y, pz);
      dummy.scale.set(rad * 1.07, rad * 0.93, rad * 1.07);
      dummy.updateMatrix();
      instRef.current.setMatrixAt(i, dummy.matrix);

      // Expose in-front screen coordinates so clicking ambient bubbles triggers explosions too
      if (hits && pz < camera.position.z - 0.6) {
        projVec.set(px, b.y, pz).project(camera);
        if (projVec.z > -1 && projVec.z < 1) {
          const sx = (projVec.x * 0.5 + 0.5) * size.width;
          const sy = (-projVec.y * 0.5 + 0.5) * size.height;
          if (sx >= 0 && sx <= size.width && sy >= 0 && sy <= size.height) {
            hits.push({ idx: i, x: sx, y: sy, r: Math.max(22, rad * 260) });
          }
        }
      }
    });
    instRef.current.instanceMatrix.needsUpdate = true;
  });

  // Expose pop trigger helper so clicked ambient bubble temporarily hides & regrows
  useEffect(() => {
    if (!ambientBubbleScreenRef) return;
    ambientBubbleScreenRef.popIndex = (idx) => {
      if (bubbles[idx]) {
        bubbles[idx].popCooldown = 3.2;
        bubbles[idx].y = -11;
      }
    };
  }, [ambientBubbleScreenRef, bubbles]);

  return (
    <instancedMesh ref={instRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 14, 12]} />
      <meshPhysicalMaterial
        color={isDark ? '#CFF6F2' : '#FFFFFF'}
        transparent
        opacity={isDark ? 0.36 : 0.46}
        roughness={0.04}
        metalness={0.14}
        ior={1.333}
        clearcoat={1}
        clearcoatRoughness={0.02}
        reflectivity={1}
        envMapIntensity={2.0}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/* Fine Floating Marine Snow Particles */
function MarineSnow({ count = 160, isDark }) {
  const pointsRef = useRef();
  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const rand = (s) => {
        const x = Math.sin((i + 1) * s * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };
      pos[i * 3] = (rand(1.7) - 0.5) * 26;
      pos[i * 3 + 1] = (rand(3.1) - 0.5) * 26;
      pos[i * 3 + 2] = -12 + rand(5.3) * 14;
      spd[i] = 0.06 + rand(7.9) * 0.14;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  const speckTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 24;
    c.height = 24;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
    g.addColorStop(0, 'rgba(240,252,255,0.95)');
    g.addColorStop(0.5, 'rgba(175,235,240,0.4)');
    g.addColorStop(1, 'rgba(55,214,208,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 24, 24);
    return new THREE.CanvasTexture(c);
  }, []);

  useEffect(() => () => speckTex.dispose(), [speckTex]);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return;
    const attr = pointsRef.current.geometry.attributes.position;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      let y = attr.array[i * 3 + 1] - speeds[i] * dt;
      if (y < -13) y = 13;
      attr.array[i * 3 + 1] = y;
      attr.array[i * 3] += Math.sin(t * 0.4 + i) * 0.0018;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={speckTex}
        color={isDark ? '#BCEBF0' : '#0E7CA6'}
        size={0.095}
        transparent
        opacity={isDark ? 0.55 : 0.34}
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

/* Soft Optical Lens Bokeh Disks (Foreground/Far Cinematic Depth of Field) */
function OpticalBokeh({ count = 18, isDark }) {
  const pointsRef = useRef();
  const bokehTex = useMemo(() => createBokehTexture(), []);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rand = (s) => {
        const x = Math.sin((i + 1) * s * 17.31) * 43758.5453;
        return x - Math.floor(x);
      };
      pos[i * 3] = (rand(1.3) - 0.5) * 16;
      pos[i * 3 + 1] = (rand(2.7) - 0.5) * 16;
      // Place intentionally near camera lens (+2..+4.2) for authentic out-of-focus bokeh
      pos[i * 3 + 2] = 1.6 + rand(4.9) * 3.1;
    }
    return pos;
  }, [count]);

  useEffect(() => () => bokehTex.dispose(), [bokehTex]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.position.y = Math.sin(t * 0.2) * 0.35;
    pointsRef.current.position.x = Math.cos(t * 0.16) * 0.25;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={bokehTex}
        color={isDark ? '#8EE3EB' : '#FFFFFF'}
        size={0.62}
        transparent
        opacity={isDark ? 0.18 : 0.22}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* HDR Environment via Drei Lightformers (Studio Underwater Reflections) */
function UnderwaterEnvironment({ isDark }) {
  return (
    <Environment resolution={128} frames={1} environmentIntensity={isDark ? 0.95 : 1.15}>
      <Lightformer
        form="ring"
        intensity={isDark ? 2.4 : 2.8}
        position={[0, 10, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={16}
        color={isDark ? '#8EE3EB' : '#F4FBFE'}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 1.5 : 1.8}
        position={[8, 4, 6]}
        rotation={[0, -Math.PI / 3, 0]}
        scale={[10, 6, 1]}
        color={isDark ? '#37D6D0' : '#DCEFF8'}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 0.95 : 1.2}
        position={[-9, 3, 2]}
        rotation={[0, Math.PI / 2.6, 0]}
        scale={[12, 5, 1]}
        color={isDark ? '#1A7A9C' : '#BCE3F2'}
      />
      <Lightformer
        form="circle"
        intensity={isDark ? 0.55 : 0.75}
        position={[0, -8, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={18}
        color={isDark ? '#082E42' : '#85BACF'}
      />
    </Environment>
  );
}

/* ========================================================
   Cinematic Scroll-Triggered Camera Journey & Depth Fog
   ======================================================== */
function OceanRig({ scrollRef, mouseRef, isDark, shimmerLightRef }) {
  const { camera, scene } = useThree();
  const cShallow = useMemo(() => new THREE.Color('#083854'), []);
  const cMid = useMemo(() => new THREE.Color('#061D30'), []);
  const cDeep = useMemo(() => new THREE.Color('#04111D'), []);
  const lShallow = useMemo(() => new THREE.Color('#E3F3FA'), []);
  const lDeep = useMemo(() => new THREE.Color('#C8E4F1'), []);
  const workColor = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    const ease = 1 - Math.exp(-3.4 * dt);
    const s = scrollRef.current;

    // Gentle cinematic dive trajectory from Surface -> Midwater -> Research Seabed -> Abyss
    const targetX = mouseRef.current.x * 0.6 + Math.sin(s * Math.PI * 1.3) * 0.5;
    const targetY = 0.25 - s * 5.1 + mouseRef.current.y * 0.34;
    const targetZ = 7.6 - Math.sin(s * Math.PI) * 1.25;

    camera.position.x += (targetX - camera.position.x) * ease;
    camera.position.y += (targetY - camera.position.y) * ease;
    camera.position.z += (targetZ - camera.position.z) * ease;

    // Subtle upward tilt at Hero looking toward Snell's window, leveling off as you descend
    const lookY = 0.65 - s * 5.7;
    camera.lookAt(mouseRef.current.x * 0.25, lookY, -3.5);
    // Subtle cinematic banking roll as the camera curves laterally through the water
    camera.rotation.z += Math.sin(s * Math.PI * 1.4) * 0.012 - camera.rotation.z * 0.06;

    // Dynamic caustic sunlight flicker washing across PBR Bathysphere & metallic fish
    if (shimmerLightRef.current) {
      shimmerLightRef.current.intensity =
        (isDark ? 1.45 : 0.85) +
        Math.sin(t * 2.1) * 0.22 +
        Math.cos(t * 1.37) * 0.14;
      shimmerLightRef.current.position.x = 3.2 + Math.sin(t * 0.6) * 0.9;
    }

    if (isDark) {
      if (s < 0.5) workColor.lerpColors(cShallow, cMid, s * 2);
      else workColor.lerpColors(cMid, cDeep, (s - 0.5) * 2);
    } else {
      workColor.lerpColors(lShallow, lDeep, s);
    }

    if (scene.fog) scene.fog.color.copy(workColor);
  });

  return null;
}

function UnderwaterWorld({
  scrollRef,
  mouseRef,
  isDark,
  isMobile,
  hoveredIdRef,
  portalRequestRef,
  ambientBurstRef,
  ambientBubbleScreenRef,
  onTrackUpdate,
  onBubbleBurstComplete,
}) {
  const shimmerLightRef = useRef();

  return (
    <>
      <fogExp2
        attach="fog"
        args={[isDark ? '#061B2C' : '#DCEFF8', isDark ? 0.056 : 0.042]}
      />

      {/* Cinematic 3-point Dynamic Underwater Lighting */}
      <hemisphereLight
        args={[isDark ? '#8EE3EB' : '#EBF8FD', isDark ? '#04121E' : '#85BACF', isDark ? 0.9 : 1.15]}
      />
      <directionalLight
        position={[1.5, 12, 3]}
        intensity={isDark ? 1.7 : 1.9}
        color={isDark ? '#DDF6FA' : '#FFFFFF'}
      />
      <pointLight
        ref={shimmerLightRef}
        position={[3.2, 0.5, 1.5]}
        intensity={isDark ? 1.45 : 0.85}
        color="#6CE0E0"
        distance={16}
        decay={2}
      />

      <UnderwaterEnvironment isDark={isDark} />
      <OceanRig
        scrollRef={scrollRef}
        mouseRef={mouseRef}
        isDark={isDark}
        shimmerLightRef={shimmerLightRef}
      />
      <OceanSurface isDark={isDark} />
      <SeabedTerrain isDark={isDark} />
      <DistantReef isDark={isDark} />
      <KelpForest key={`kelp-${isMobile ? 12 : 26}`} count={isMobile ? 12 : 26} isDark={isDark} />
      <VolumetricRays isDark={isDark} />
      <ResearchSubmarine
        scrollRef={scrollRef}
        mouseRef={mouseRef}
        isDark={isDark}
        isMobile={isMobile}
      />
      {!isMobile && <GlidingManta isDark={isDark} />}
      <OpticalBokeh key={`bokeh-${isMobile ? 8 : 18}`} count={isMobile ? 8 : 18} isDark={isDark} />

      {/* Naturalistic Fresnel-shaded jellyfish framed cleanly on both portrait mobile & desktop */}
      <RealisticJellyfish
        position={[isMobile ? -1.4 : -4.5, -0.6, isMobile ? -4.8 : -4.4]}
        scale={isMobile ? 0.62 : 0.92}
        speed={0.82}
        phase={0.4}
        rimColor="#9EEFEB"
      />
      <RealisticJellyfish
        position={[isMobile ? 1.5 : 4.6, -4.4, isMobile ? -5.8 : -5.6]}
        scale={isMobile ? 0.56 : 0.82}
        speed={0.68}
        phase={2.5}
        rimColor="#6CCDE0"
      />
      {!isMobile && (
        <RealisticJellyfish
          position={[-3.3, -6.8, -6.2]}
          scale={0.68}
          speed={0.62}
          phase={4.3}
          rimColor="#A5F3E5"
        />
      )}

      {/* Keyed by count so resize NEVER mutates an existing WebGL buffer attribute size */}
      <RealisticFishSchool
        key={`fish-${isMobile ? 6 : 12}`}
        count={isMobile ? 6 : 12}
        isDark={isDark}
      />
      <PhysicsBubbles
        key={`bubbles-${isMobile ? 22 : 44}`}
        count={isMobile ? 22 : 44}
        isDark={isDark}
        ambientBubbleScreenRef={ambientBubbleScreenRef}
      />
      <MarineSnow
        key={`snow-${isMobile ? 80 : 165}`}
        count={isMobile ? 80 : 165}
        isDark={isDark}
      />
      <InteractivePortalBubbles
        isDark={isDark}
        isMobile={isMobile}
        mouseRef={mouseRef}
        scrollRef={scrollRef}
        hoveredIdRef={hoveredIdRef}
        portalRequestRef={portalRequestRef}
        ambientBurstRef={ambientBurstRef}
        onTrackUpdate={onTrackUpdate}
        onBubbleBurstComplete={onBubbleBurstComplete}
      />
    </>
  );
}

export function OceanScene({ theme, onBubblePop, onBubbleBurstSound, portalOpen }) {
  const isDark = theme === 'dark';
  const [webglOk, setWebglOk] = useState(true);
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const hoveredIdRef = useRef(null);
  const portalRequestRef = useRef(null);
  const ambientBurstRef = useRef([]);
  const ambientBubbleScreenRef = useRef([]);
  const ambientCycleRef = useRef(0);
  const hitButtonRefs = useRef({});
  const portalOpenRef = useRef(portalOpen);
  portalOpenRef.current = portalOpen;

  // Directly mutate hit-target transforms inside rAF -> 0 React re-renders per frame!
  const handleTrackUpdate = useMemo(
    () => (projected) => {
      const blocked = portalOpenRef.current;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const el = hitButtonRefs.current[p.id];
        if (!el) continue;
        const sizePx = Math.round(p.r * 2);
        el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.width = `${sizePx}px`;
        el.style.height = `${sizePx}px`;
        el.style.opacity = p.interactive && !blocked ? '1' : '0';
        el.style.pointerEvents = p.interactive && !blocked ? 'auto' : 'none';
      }
    },
    []
  );

  const handlePortalClick = (id) => {
    if (portalOpenRef.current) return;
    if (paused) setPaused(false);
    onBubbleBurstSound?.();
    portalRequestRef.current = id;
  };

  useEffect(() => {
    setWebglOk(detectWebGL());
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) setPaused(true);

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    // Ambient bubble tap/click detection on open ocean water (never steals UI clicks)
    const onPointerDown = (e) => {
      if (portalOpenRef.current) return;
      const target = e.target;
      if (
        target &&
        target.closest &&
        target.closest(
          'a, button, input, textarea, select, label, [role="dialog"], [role="button"], .spotlight-card, nav, header, footer'
        )
      ) {
        return;
      }

      const hits = ambientBubbleScreenRef.current || [];
      let nearest = null;
      let minDist = 42;
      for (let i = 0; i < hits.length; i++) {
        const h = hits[i];
        const d = Math.hypot(e.clientX - h.x, e.clientY - h.y);
        if (d < Math.max(minDist, h.r)) {
          minDist = d;
          nearest = h;
        }
      }

      if (nearest) {
        ambientBubbleScreenRef.popIndex?.(nearest.idx);
        const portalCfg = BUBBLE_PORTALS[ambientCycleRef.current % BUBBLE_PORTALS.length];
        ambientCycleRef.current += 1;
        ambientBurstRef.current.push({
          clientX: nearest.x,
          clientY: nearest.y,
          color: portalCfg.tint,
        });
        onBubbleBurstSound?.();
        window.setTimeout(() => {
          onBubblePop?.({
            id: portalCfg.id,
            clientX: nearest.x,
            clientY: nearest.y,
          });
        }, 160);
      }
    };

    const onVisibility = () => setTabHidden(document.hidden);

    onScroll();
    window.addEventListener('resize', checkMobile, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [onBubblePop, onBubbleBurstSound]);

  if (!webglOk) {
    return <StaticOceanFallback isDark={isDark} />;
  }

  return (
    <>
      <WebGLErrorBoundary fallback={<StaticOceanFallback isDark={isDark} />}>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, #07334d 0%, #062135 28%, #061b2c 62%, #030e18 100%)'
              : 'linear-gradient(180deg, #e5f3f9 0%, #d4ebf6 52%, #c1e0ee 100%)',
          }}
        >
          <Canvas
            dpr={[1, isMobile ? 1.2 : 1.5]}
            camera={{ position: [0, 0.25, 7.6], fov: 44, near: 0.1, far: 48 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            frameloop={paused || tabHidden ? 'demand' : 'always'}
          >
            <UnderwaterWorld
              scrollRef={scrollRef}
              mouseRef={mouseRef}
              isDark={isDark}
              isMobile={isMobile}
              hoveredIdRef={hoveredIdRef}
              portalRequestRef={portalRequestRef}
              ambientBurstRef={ambientBurstRef}
              ambientBubbleScreenRef={ambientBubbleScreenRef}
              onTrackUpdate={handleTrackUpdate}
              onBubbleBurstComplete={onBubblePop}
            />
          </Canvas>
          <div aria-hidden="true" className="ocean-vignette pointer-events-none absolute inset-0" />
        </div>

        {/* Pixel-synced accessible hit targets for the 6 Interactive 3D Portal Bubbles */}
        <div
          className="pointer-events-none fixed inset-0 z-[32] overflow-hidden"
          aria-label="Interactive ocean bubble portals"
        >
          {BUBBLE_PORTALS.map((portal) => (
            <button
              key={portal.id}
              ref={(el) => {
                hitButtonRefs.current[portal.id] = el;
              }}
              type="button"
              onClick={() => handlePortalClick(portal.id)}
              onPointerEnter={() => {
                hoveredIdRef.current = portal.id;
              }}
              onPointerLeave={() => {
                if (hoveredIdRef.current === portal.id) hoveredIdRef.current = null;
              }}
              onFocus={() => {
                hoveredIdRef.current = portal.id;
              }}
              onBlur={() => {
                if (hoveredIdRef.current === portal.id) hoveredIdRef.current = null;
              }}
              aria-label={`Pop bubble to explore ${portal.label}`}
              style={{
                position: 'fixed',
                left: 0,
                top: 0,
                opacity: 0,
                pointerEvents: 'none',
                touchAction: 'manipulation',
              }}
              className="group flex items-end justify-center rounded-full bg-transparent transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#37D6D0]/75 cursor-pointer"
            >
              <span className="translate-y-3 sm:translate-y-3.5 whitespace-nowrap rounded-full border border-[#A5F3E5]/32 bg-[#041826]/68 backdrop-blur-md px-2 py-0.5 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#A5F3E5] opacity-75 shadow-[0_4px_14px_rgba(2,12,22,0.5)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#37D6D0]/75 group-hover:bg-[#062438]/92 group-hover:text-white group-hover:opacity-100 group-hover:shadow-[0_0_18px_rgba(55,214,208,0.45)]">
                {isMobile ? portal.shortLabel : portal.label}
              </span>
            </button>
          ))}
        </div>
      </WebGLErrorBoundary>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume ocean 3D animation' : 'Pause ocean 3D animation'}
        title={paused ? 'Resume Ocean 3D' : 'Pause Ocean 3D'}
        className="hidden lg:inline-flex fixed bottom-4 left-4 z-[64] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-xl px-2.5 2xl:px-3.5 py-2 text-[11px] font-mono font-medium text-[var(--accent-ink)] opacity-85 hover:opacity-100 shadow-[var(--shadow-elevated)] hover:border-[var(--accent)] transition-all"
      >
        <Waves className="h-3.5 w-3.5" />
        <span className="hidden 2xl:inline">{paused ? 'Ocean Paused' : 'Ocean Live'}</span>
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </>
  );
}
