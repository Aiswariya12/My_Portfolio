import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Pause, Play, Waves } from 'lucide-react';

/* ErrorBoundary keeps the portfolio safe if WebGL context creation fails */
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

/* Soft glowing CSS fallback for non-WebGL / low-power devices */
function StaticOceanFallback({ isDark }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(8,126,171,0.34), transparent 70%), linear-gradient(180deg, #07314a 0%, #061b2c 55%, #04111d 100%)'
          : 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(55,214,208,0.32), transparent 70%), linear-gradient(180deg, #e7f4fa 0%, #dceff8 58%, #cbe6f3 100%)',
      }}
    >
      <div
        className="ocean-ray absolute -top-24 left-[18%] h-[78vh] w-36 rounded-full blur-2xl"
        style={{
          background:
            'linear-gradient(180deg, rgba(165,243,229,0.22), rgba(55,214,208,0.06) 65%, transparent)',
        }}
      />
      <div
        className="ocean-ray absolute -top-28 right-[20%] h-[82vh] w-44 rounded-full blur-2xl"
        style={{
          animationDelay: '-5s',
          background:
            'linear-gradient(180deg, rgba(165,243,229,0.18), rgba(8,126,171,0.06) 65%, transparent)',
        }}
      />
    </div>
  );
}

/* ========================================================
   Underwater Sunlight God-Rays
   ======================================================== */
function LightRays({ isDark }) {
  const groupRef = useRef();
  const rays = useMemo(
    () => [
      { x: -5.2, z: -6.5, rotZ: -0.26, w: 2.3, h: 16, speed: 0.45, phase: 0.2 },
      { x: -1.6, z: -7.5, rotZ: -0.18, w: 3.1, h: 18, speed: 0.32, phase: 1.4 },
      { x: 2.1, z: -6.8, rotZ: -0.12, w: 2.7, h: 17, speed: 0.38, phase: 2.7 },
      { x: 5.4, z: -7.2, rotZ: -0.22, w: 2.1, h: 15, speed: 0.5, phase: 4.0 },
    ],
    []
  );

  const rayTexture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(165,243,229,0.55)');
    g.addColorStop(0.45, 'rgba(55,214,208,0.2)');
    g.addColorStop(1, 'rgba(8,126,171,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
    // Soft horizontal fade
    const hFade = ctx.createLinearGradient(0, 0, 64, 0);
    hFade.addColorStop(0, 'rgba(0,0,0,1)');
    hFade.addColorStop(0.5, 'rgba(0,0,0,0)');
    hFade.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = hFade;
    ctx.fillRect(0, 0, 64, 256);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }, []);

  useEffect(() => () => rayTexture.dispose(), [rayTexture]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((mesh, idx) => {
      const cfg = rays[idx];
      mesh.rotation.z = cfg.rotZ + Math.sin(t * cfg.speed + cfg.phase) * 0.05;
      mesh.material.opacity = (isDark ? 0.24 : 0.2) + Math.sin(t * 0.55 + cfg.phase) * 0.06;
    });
  });

  return (
    <group ref={groupRef} position={[0, 5.2, 0]}>
      {rays.map((r, i) => (
        <mesh key={i} position={[r.x, -3.5, r.z]} rotation={[0, 0, r.rotZ]}>
          <planeGeometry args={[r.w, r.h]} />
          <meshBasicMaterial
            map={rayTexture}
            transparent
            opacity={isDark ? 0.22 : 0.18}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ========================================================
   Hero Holographic Ocean Sphere (with Orbiting Rings)
   ======================================================== */
function HolographicSphere({ scrollRef, isDark }) {
  const rootRef = useRef();
  const innerRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const s = scrollRef.current;

    if (rootRef.current) {
      // Gently recedes & drifts deeper into the ocean as the visitor scrolls
      rootRef.current.position.x = 2.6 - s * 2.1 + Math.sin(t * 0.35) * 0.2;
      rootRef.current.position.y = 0.25 + s * 4.4 + Math.sin(t * 0.55) * 0.22;
      rootRef.current.position.z = -1.8 - s * 4.6;
      const sc = Math.max(0.55, 1.0 - s * 0.28);
      rootRef.current.scale.setScalar(sc);
      rootRef.current.rotation.y = t * 0.14 + s * 2.4;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.35;
      innerRef.current.rotation.y = -t * 0.42;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.32;
    if (ring2Ref.current) ring2Ref.current.rotation.y = -t * 0.28;
    if (ring3Ref.current) ring3Ref.current.rotation.x = t * 0.24;
  });

  return (
    <group ref={rootRef} position={[2.6, 0.25, -1.8]}>
      {/* Translucent holographic wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshBasicMaterial
          color={isDark ? '#37D6D0' : '#087EAB'}
          wireframe
          transparent
          opacity={isDark ? 0.22 : 0.18}
        />
      </mesh>

      {/* Soft glass aqua core */}
      <mesh>
        <sphereGeometry args={[1.18, 32, 32]} />
        <meshPhysicalMaterial
          color={isDark ? '#087EAB' : '#37D6D0'}
          emissive={isDark ? '#0A5E7A' : '#087EAB'}
          emissiveIntensity={isDark ? 0.45 : 0.22}
          transparent
          opacity={isDark ? 0.26 : 0.22}
          roughness={0.18}
          metalness={0.2}
        />
      </mesh>

      {/* Inner rotating crystal core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial
          color="#A5F3E5"
          emissive="#37D6D0"
          emissiveIntensity={isDark ? 0.75 : 0.45}
          transparent
          opacity={0.78}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>

      {/* Three glowing sonar / orbital rings */}
      <mesh ref={ring1Ref} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[2.15, 0.018, 12, 96]} />
        <meshBasicMaterial color="#A5F3E5" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.5, 1.1, 0.4]}>
        <torusGeometry args={[2.45, 0.012, 10, 96]} />
        <meshBasicMaterial color="#37D6D0" transparent opacity={0.38} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[1.8, -0.5, 0.2]}>
        <torusGeometry args={[2.8, 0.009, 10, 96]} />
        <meshBasicMaterial color="#087EAB" transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

/* ========================================================
   Graceful Animated Jellyfish (Translucent Bell + Swaying Tentacles)
   ======================================================== */
function Jellyfish({ position, scale = 1, speed = 1, phase = 0, color = '#37D6D0' }) {
  const groupRef = useRef();
  const bellRef = useRef();
  const tentaclesRef = useRef();

  const tentacleAngles = useMemo(() => [0, 1.05, 2.1, 3.15, 4.2, 5.25], []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase;
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.55) * 0.65;
      groupRef.current.position.x = position[0] + Math.cos(t * 0.32) * 0.4;
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.14;
    }
    if (bellRef.current) {
      const pulse = 1 + Math.sin(t * 1.9) * 0.1;
      bellRef.current.scale.set(pulse, 1 / (0.94 + pulse * 0.08), pulse);
    }
    if (tentaclesRef.current) {
      tentaclesRef.current.children.forEach((mesh, i) => {
        mesh.rotation.x = Math.sin(t * 1.7 + i * 0.7) * 0.18;
        mesh.rotation.z = Math.cos(t * 1.4 + i * 0.9) * 0.16;
      });
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Glowing translucent umbrella dome */}
      <mesh ref={bellRef}>
        <sphereGeometry args={[0.55, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Inner glow rim */}
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.34, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshBasicMaterial
          color="#A5F3E5"
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      {/* Delicate swaying tentacles */}
      <group ref={tentaclesRef} position={[0, -0.02, 0]}>
        {tentacleAngles.map((a, i) => (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.24, -0.58, Math.sin(a) * 0.24]}
          >
            <cylinderGeometry args={[0.015, 0.004, 1.15, 5]} />
            <meshBasicMaterial
              color="#A5F3E5"
              transparent
              opacity={0.3}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ========================================================
   Calm Minimal School of Low-Poly Fish
   ======================================================== */
function FishSchool({ count = 10, isDark }) {
  const refs = useRef([]);
  const fishMeta = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        radiusX: 4.5 + (i % 4) * 1.45,
        radiusZ: 3.2 + (i % 3) * 1.6,
        baseY: -5.5 + (i % 5) * 1.9,
        speed: 0.14 + (i % 4) * 0.045,
        phase: (i / count) * Math.PI * 2,
        scale: 0.24 + (i % 3) * 0.07,
        dir: i % 2 === 0 ? 1 : -1,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    fishMeta.forEach((cfg, i) => {
      const fish = refs.current[i];
      if (!fish) return;
      const a = t * cfg.speed * cfg.dir + cfg.phase;
      const x = Math.cos(a) * cfg.radiusX;
      const z = -5.5 + Math.sin(a) * cfg.radiusZ;
      const y = cfg.baseY + Math.sin(t * 0.8 + cfg.phase) * 0.32;
      fish.position.set(x, y, z);
      // Tangent heading
      const dx = -Math.sin(a) * cfg.radiusX * cfg.dir;
      const dz = Math.cos(a) * cfg.radiusZ * cfg.dir;
      fish.rotation.y = Math.atan2(dx, dz);
      // Gentle tail wiggle via subtle yaw wobble
      const tail = fish.children[1];
      if (tail) tail.rotation.y = Math.sin(t * 6.5 + cfg.phase) * 0.35;
    });
  });

  return (
    <group>
      {fishMeta.map((cfg, i) => (
        <group
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          scale={cfg.scale}
        >
          {/* Sleek body cone */}
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.55, 1.5, 0.85]}>
            <octahedronGeometry args={[0.5, 1]} />
            <meshBasicMaterial
              color={isDark ? (i % 3 === 0 ? '#A5F3E5' : '#37D6D0') : '#087EAB'}
              transparent
              opacity={isDark ? 0.34 : 0.28}
            />
          </mesh>
          {/* Tail fin */}
          <mesh position={[0, 0, -0.95]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.38, 0.65, 3]} />
            <meshBasicMaterial
              color={isDark ? '#37D6D0' : '#087EAB'}
              transparent
              opacity={isDark ? 0.28 : 0.22}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ========================================================
   Rising Micro-Bubbles & Marine Snow Particles
   ======================================================== */
function OceanParticles({ count = 180, isDark }) {
  const pointsRef = useRef();

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const rand = (s) => {
        const x = Math.sin((i + 1) * s * 12.9898) * 43758.5453;
        return x - Math.floor(x);
      };
      pos[i * 3] = (rand(1.7) - 0.5) * 24;
      pos[i * 3 + 1] = (rand(3.1) - 0.5) * 28;
      pos[i * 3 + 2] = -12 + rand(5.3) * 14;
      spd[i] = 0.22 + rand(7.9) * 0.55;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  const bubbleTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
    g.addColorStop(0, 'rgba(248,252,255,0.95)');
    g.addColorStop(0.55, 'rgba(165,243,229,0.5)');
    g.addColorStop(1, 'rgba(55,214,208,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(c);
  }, []);

  useEffect(() => () => bubbleTex.dispose(), [bubbleTex]);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return;
    const attr = pointsRef.current.geometry.attributes.position;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      let y = attr.array[i * 3 + 1] + speeds[i] * dt;
      if (y > 14) y = -14;
      attr.array[i * 3 + 1] = y;
      attr.array[i * 3] += Math.sin(t * 0.6 + i) * 0.0025;
    }
    attr.needsUpdate = true;
  });

  return (
    <points key={`pts-${count}`} ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        map={bubbleTex}
        color={isDark ? '#A5F3E5' : '#087EAB'}
        size={isDark ? 0.16 : 0.14}
        transparent
        opacity={isDark ? 0.72 : 0.45}
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

/* ========================================================
   Scroll-Driven Depth Camera & Dynamic Underwater Fog
   ======================================================== */
function OceanRig({ scrollRef, mouseRef, isDark }) {
  const { camera, scene } = useThree();
  const colorShallow = useMemo(() => new THREE.Color('#073854'), []);
  const colorMid = useMemo(() => new THREE.Color('#061B2C'), []);
  const colorAbyss = useMemo(() => new THREE.Color('#030E18'), []);
  const lightSurface = useMemo(() => new THREE.Color('#DFF2FA'), []);
  const lightDeep = useMemo(() => new THREE.Color('#CBE6F3'), []);
  const workColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const s = scrollRef.current;
    const targetX = mouseRef.current.x * 0.55;
    const targetY = -s * 3.8 + mouseRef.current.y * 0.35;
    const targetZ = 7.4 - s * 0.85;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(mouseRef.current.x * 0.25, -s * 3.8, -3);

    if (isDark) {
      if (s < 0.5) {
        workColor.lerpColors(colorShallow, colorMid, s * 2);
      } else {
        workColor.lerpColors(colorMid, colorAbyss, (s - 0.5) * 2);
      }
    } else {
      workColor.lerpColors(lightSurface, lightDeep, s);
    }

    if (scene.fog) scene.fog.color.copy(workColor);
  });

  return null;
}

function UnderwaterWorld({ scrollRef, mouseRef, isDark, isMobile }) {
  return (
    <>
      <fogExp2 attach="fog" args={[isDark ? '#061B2C' : '#DCEFF8', isDark ? 0.052 : 0.044]} />
      <ambientLight intensity={isDark ? 0.65 : 0.9} color="#A5F3E5" />
      <directionalLight position={[2, 10, 4]} intensity={isDark ? 1.1 : 1.35} color="#DCEFF8" />
      <pointLight position={[3, 1, 2]} intensity={isDark ? 1.6 : 0.9} color="#37D6D0" distance={16} />

      <OceanRig scrollRef={scrollRef} mouseRef={mouseRef} isDark={isDark} />
      <LightRays isDark={isDark} />
      <HolographicSphere scrollRef={scrollRef} isDark={isDark} />

      {/* Graceful drifting jellyfish (minimal & balanced) */}
      <Jellyfish
        position={[-4.8, -0.8, -4.8]}
        scale={isMobile ? 0.72 : 0.95}
        speed={0.85}
        phase={0.3}
        color="#37D6D0"
      />
      <Jellyfish
        position={[4.6, -4.6, -5.8]}
        scale={isMobile ? 0.65 : 0.85}
        speed={0.72}
        phase={2.4}
        color="#A5F3E5"
      />
      {!isMobile && (
        <Jellyfish
          position={[-3.4, -7.2, -6.4]}
          scale={0.7}
          speed={0.65}
          phase={4.1}
          color="#087EAB"
        />
      )}

      <FishSchool key={`fish-${isMobile ? 6 : 10}`} count={isMobile ? 6 : 10} isDark={isDark} />
      <OceanParticles key={`bubbles-${isMobile ? 95 : 175}`} count={isMobile ? 95 : 175} isDark={isDark} />
    </>
  );
}

export function OceanScene({ theme }) {
  const isDark = theme === 'dark';
  const [webglOk, setWebglOk] = useState(true);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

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

    onScroll();
    window.addEventListener('resize', checkMobile, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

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
              ? 'linear-gradient(180deg, #07314a 0%, #062135 28%, #061b2c 62%, #04121f 100%)'
              : 'linear-gradient(180deg, #e7f4fa 0%, #dceff8 48%, #cbe6f3 100%)',
          }}
        >
          <Canvas
            dpr={[1, isMobile ? 1.25 : 1.7]}
            camera={{ position: [0, 0, 7.4], fov: 46, near: 0.1, far: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            frameloop={paused ? 'demand' : 'always'}
          >
            <UnderwaterWorld
              scrollRef={scrollRef}
              mouseRef={mouseRef}
              isDark={isDark}
              isMobile={isMobile}
            />
          </Canvas>
        </div>
      </WebGLErrorBoundary>

      {/* Subtle Ocean Motion Toggle (tablet/desktop only so 360px phones stay clear) */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume ocean 3D animation' : 'Pause ocean 3D animation'}
        title={paused ? 'Resume Ocean 3D' : 'Pause Ocean 3D'}
        className="hidden sm:inline-flex fixed bottom-5 left-5 z-[64] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] backdrop-blur-xl px-3.5 py-2 text-[11px] font-mono font-medium text-[var(--accent-ink)] shadow-[var(--shadow-elevated)] hover:border-[var(--accent)] transition-colors"
      >
        <Waves className="h-3.5 w-3.5" />
        <span>{paused ? 'Ocean Paused' : 'Ocean Live'}</span>
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </>
  );
}
