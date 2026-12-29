import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-subtle)]/28 backdrop-blur-sm py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] font-serif italic text-xs font-semibold text-white dark:text-[#081211]">
            {profile.initials}
          </span>
          <span>
            © {year} <strong className="font-semibold text-[var(--ink)]">{profile.name}</strong>
            <span className="hidden sm:inline text-[var(--ink-muted)]">
              {' '}
              · Built with React.js, Tailwind CSS &amp; Vite
            </span>
          </span>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
