import { useEffect, useState } from 'react';

const zones = [
  { id: 'home', label: 'Surface', meters: '0m' },
  { id: 'about', label: 'Sunlit', meters: '200m' },
  { id: 'skills', label: 'Reef', meters: '800m' },
  { id: 'projects', label: 'Station', meters: '1600m' },
  { id: 'experience', label: 'Twilight', meters: '2400m' },
  { id: 'certifications', label: 'Vault', meters: '3200m' },
  { id: 'contact', label: 'Abyss', meters: '4000m' },
];

export function DepthGauge({ onSonarPing }) {
  const [activeId, setActiveId] = useState('home');
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const update = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setDepth(Math.round(pct * 4000));

      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 280);
      let current = zones[0].id;
      for (const z of zones) {
        const el = document.getElementById(z.id);
        if (el && el.offsetTop <= marker) current = z.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = zones[zones.length - 1].id;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const currentZone = zones.find((z) => z.id === activeId) || zones[0];

  return (
    <aside
      aria-label="Ocean depth indicator"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
    >
      {/* Mini Live Sonar Dial + Depth Readout */}
      <div className="mb-1 flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass-strong)] backdrop-blur-xl px-2.5 py-1 shadow-[var(--shadow-soft)]">
        <span className="relative flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-border)] overflow-hidden">
          <span
            aria-hidden="true"
            className="animate-slow-spin absolute inset-0"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(55,214,208,0.85) 55deg, transparent 70deg)',
            }}
          />
          <span className="relative h-1 w-1 rounded-full bg-[var(--accent)]" />
        </span>
        <span className="font-mono text-[10px] font-semibold text-[var(--accent-ink)] tabular-nums">
          {depth}m
        </span>
      </div>

      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-0.5">
        {currentZone.label}
      </span>

      {/* Waypoint Scale */}
      {zones.map((z) => {
        const active = activeId === z.id;
        return (
          <a
            key={z.id}
            href={`#${z.id}`}
            onClick={() => onSonarPing?.()}
            className="group flex items-center gap-2 focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[9.5px] uppercase tracking-[0.12em] transition-all duration-300 ${
                active
                  ? 'opacity-100 text-[var(--accent-ink)] translate-x-0'
                  : 'opacity-0 translate-x-2 text-[var(--ink-muted)] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {z.meters}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-2 w-6 bg-[var(--accent)] shadow-[0_0_12px_#37D6D0]'
                  : 'h-1.5 w-1.5 bg-[var(--border-strong)] group-hover:bg-[var(--accent)]/70 group-hover:scale-125'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
