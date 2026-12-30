import { useEffect, useState } from 'react';

const zones = [
  { id: 'home', label: 'Surface', depth: '0m' },
  { id: 'about', label: 'Sunlit', depth: '200m' },
  { id: 'skills', label: 'Reef', depth: '800m' },
  { id: 'projects', label: 'Station', depth: '1600m' },
  { id: 'experience', label: 'Twilight', depth: '2400m' },
  { id: 'certifications', label: 'Vault', depth: '3200m' },
  { id: 'contact', label: 'Comms', depth: '4000m' },
];

export function DepthGauge() {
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

  return (
    <aside
      aria-label="Ocean depth navigation"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      <div className="mb-1 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass-strong)] backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-ink)] tabular-nums">
        {depth}m
      </div>
      {zones.map((z) => {
        const active = activeId === z.id;
        return (
          <a
            key={z.id}
            href={`#${z.id}`}
            className="group flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ${
                active
                  ? 'opacity-100 text-[var(--accent-ink)] translate-x-0'
                  : 'opacity-0 translate-x-2 text-[var(--ink-muted)] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {z.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-2.5 w-6 bg-[var(--accent)] shadow-[0_0_14px_#37D6D0]'
                  : 'h-2 w-2 bg-[var(--border-strong)] group-hover:bg-[var(--accent)]/70 group-hover:scale-125'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
