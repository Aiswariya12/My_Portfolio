import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

export function OceanCompass() {
  const dialRef = useRef(null);
  const [angle, setAngle] = useState(32);
  const [depthMeters, setDepthMeters] = useState(420);

  useEffect(() => {
    const onMove = (e) => {
      if (!dialRef.current) return;
      const rect = dialRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rad = Math.atan2(e.clientY - cy, e.clientX - cx);
      const deg = (rad * 180) / Math.PI + 90;
      setAngle(deg);
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setDepthMeters(Math.round(pct * 4000));
    };

    onScroll();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const heading = ((Math.round(angle) % 360) + 360) % 360;

  return (
    <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col items-center justify-center text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)] mb-5">
        <Compass className="h-3.5 w-3.5" />
        Navigation Unit
      </div>

      {/* Interactive 3D Compass Dial */}
      <div
        ref={dialRef}
        className="relative h-52 w-52 sm:h-60 sm:w-60 rounded-full flex items-center justify-center"
      >
        {/* Outer rotating conic glow ring */}
        <div
          aria-hidden="true"
          className="animate-slow-spin absolute inset-0 rounded-full p-[2px]"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(55,214,208,0.65), transparent 32%, rgba(8,126,171,0.55) 60%, transparent 85%, rgba(165,243,229,0.65))',
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
            mask:
              'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
          }}
        />

        {/* Glass dial face */}
        <div className="relative h-[90%] w-[90%] rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 backdrop-blur-xl shadow-[inset_0_0_32px_rgba(55,214,208,0.14)] flex items-center justify-center">
          {/* Inner sonar circle */}
          <div className="absolute inset-5 rounded-full border border-dashed border-[var(--accent-border)] opacity-70" />
          <div className="absolute inset-11 rounded-full border border-[var(--border)]" />

          {/* Cardinal markers */}
          <span className="absolute top-2.5 font-mono text-[11px] font-semibold text-[var(--accent-ink)]">
            N
          </span>
          <span className="absolute bottom-2.5 font-mono text-[10.5px] text-[var(--ink-muted)]">
            S
          </span>
          <span className="absolute right-3 font-mono text-[10.5px] text-[var(--ink-muted)]">
            E
          </span>
          <span className="absolute left-3 font-mono text-[10.5px] text-[var(--ink-muted)]">
            W
          </span>

          {/* Live Cursor-Tracking Compass Needle */}
          <motion.div
            animate={{ rotate: angle }}
            transition={{ type: 'spring', stiffness: 95, damping: 18, mass: 0.55 }}
            className="relative h-32 w-8 flex flex-col items-center justify-center"
          >
            {/* North Aqua Tip */}
            <div
              className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[52px]"
              style={{ borderBottomColor: 'var(--accent)' }}
            />
            {/* South Deep Blue Tip */}
            <div
              className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[52px] opacity-55"
              style={{ borderTopColor: 'var(--ink-muted)' }}
            />
            {/* Glowing center pivot */}
            <span className="absolute h-4 w-4 rounded-full bg-[#F8FCFF] border-2 border-[var(--accent)] shadow-[0_0_12px_#37D6D0]" />
          </motion.div>
        </div>
      </div>

      {/* Live Heading & Ocean Depth Readout */}
      <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-[260px]">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 px-3 py-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Heading
          </p>
          <p className="font-mono text-sm font-semibold text-[var(--accent-ink)] tabular-nums">
            {String(heading).padStart(3, '0')}°
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/60 px-3 py-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Depth
          </p>
          <p className="font-mono text-sm font-semibold text-[var(--accent-ink)] tabular-nums">
            {depthMeters}m
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
}
