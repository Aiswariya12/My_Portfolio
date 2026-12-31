import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-divider relative z-10 bg-[var(--bg-glass-strong)] backdrop-blur-xl py-3.5 sm:py-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 sm:pr-20 lg:pr-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[var(--ink-secondary)]">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#087EAB] to-[#37D6D0] font-serif italic text-[11px] font-bold text-[#061B2C]">
            {profile.initials}
          </span>
          <span>
            © {year}{' '}
            <strong className="font-semibold text-[var(--ink)]">{profile.name}</strong>
            <span className="hidden sm:inline text-[var(--ink-muted)]">
              {' '}
              · {profile.role}
            </span>
          </span>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[11.5px] font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3 w-3" />
        </a>
      </div>
    </footer>
  );
}
