import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Award,
  CalendarDays,
  ExternalLink,
  Flame,
  FolderGit2,
  Github,
  RefreshCw,
  Trophy,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import {
  CountUp,
  EASE_EDITORIAL,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';
import { Scroll3DObject, Scroll3DStage } from './Scroll3D';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LEVEL_COLORS = [
  'var(--gh-0)',
  'var(--gh-1)',
  'var(--gh-2)',
  'var(--gh-3)',
  'var(--gh-4)',
];

function parseIsoDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatShortDate(str) {
  if (!str) return '';
  const dt = parseIsoDate(str);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatMonthDay(str) {
  if (!str) return '';
  const dt = parseIsoDate(str);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function toIsoLocal(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeStats(days, allDaysForStreak) {
  const total = days.reduce((acc, d) => acc + d.count, 0);
  const activeDays = days.filter((d) => d.count > 0).length;

  let peak = { count: 0, date: '' };
  for (const d of days) {
    if (d.count > peak.count) peak = { count: d.count, date: d.date };
  }

  // Longest streak within selected period
  let longest = { length: 0, start: '', end: '' };
  let run = 0;
  let runStart = '';
  for (const d of days) {
    if (d.count > 0) {
      if (run === 0) runStart = d.date;
      run += 1;
      if (run > longest.length) {
        longest = { length: run, start: runStart, end: d.date };
      }
    } else {
      run = 0;
    }
  }

  // Current streak up to today (gracefully allow today = 0 if yesterday > 0)
  const todayStr = toIsoLocal(new Date());
  const upToToday = allDaysForStreak
    .filter((d) => d.date <= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));

  let currentLength = 0;
  let currentEnd = '';
  let currentStart = '';
  if (upToToday.length > 0) {
    let idx = upToToday.length - 1;
    if (upToToday[idx].count === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && upToToday[idx].count > 0) {
      if (currentLength === 0) currentEnd = upToToday[idx].date;
      currentStart = upToToday[idx].date;
      currentLength += 1;
      idx -= 1;
    }
  }

  return {
    total,
    activeDays,
    peak,
    longest,
    current: { length: currentLength, start: currentStart, end: currentEnd },
  };
}

function buildCalendarWeeks(days) {
  if (!days.length) return { weeks: [], monthLabels: [], monthlyTotals: [] };
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

  const firstDate = parseIsoDate(sorted[0].date);
  const startPad = firstDate.getDay(); // 0 = Sun
  const cells = [
    ...Array.from({ length: startPad }, () => null),
    ...sorted,
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  // Month headers aligned to week index
  const monthLabels = [];
  let prevMonthKey = '';
  weeks.forEach((week, wIdx) => {
    const firstValid = week.find(Boolean);
    if (!firstValid) return;
    const dt = parseIsoDate(firstValid.date);
    const key = `${dt.getFullYear()}-${dt.getMonth()}`;
    if (key !== prevMonthKey) {
      if (monthLabels.length === 0) {
        monthLabels.push({ weekIndex: wIdx, label: MONTHS[dt.getMonth()] });
      } else if (wIdx - monthLabels[monthLabels.length - 1].weekIndex >= 3) {
        monthLabels.push({ weekIndex: wIdx, label: MONTHS[dt.getMonth()] });
      } else if (monthLabels.length === 1 && monthLabels[0].weekIndex === 0) {
        // Avoid showing a 1-week stub month (e.g. trailing Dec) that hides Jan
        monthLabels[0] = { weekIndex: wIdx, label: MONTHS[dt.getMonth()] };
      }
      prevMonthKey = key;
    }
  });

  // Monthly activity bar totals
  const monthMap = new Map();
  for (const d of sorted) {
    const dt = parseIsoDate(d.date);
    const key = `${dt.getFullYear()}-${String(dt.getMonth()).padStart(2, '0')}`;
    const existing = monthMap.get(key) || {
      key,
      label: MONTHS[dt.getMonth()],
      year: dt.getFullYear(),
      count: 0,
    };
    existing.count += d.count;
    monthMap.set(key, existing);
  }
  const monthlyTotals = Array.from(monthMap.values());

  return { weeks, monthLabels, monthlyTotals };
}

export function GitHubSection({ embedded = false }) {
  const username = profile.githubUsername;
  const [data, setData] = useState(null);
  const [userMeta, setUserMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRange, setSelectedRange] = useState('last');
  const [hoveredDay, setHoveredDay] = useState(null);
  const heatmapScrollRef = useRef(null);

  const loadGitHubData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [contribRes, userRes] = await Promise.all([
        fetch(`https://github-contributions-api.jogruber.de/v4/${username}`),
        fetch(`https://api.github.com/users/${username}`).catch(() => null),
      ]);

      if (!contribRes.ok) {
        throw new Error('Could not reach the GitHub contributions feed.');
      }

      const contribJson = await contribRes.json();
      setData(contribJson);

      if (userRes && userRes.ok) {
        const userJson = await userRes.json();
        setUserMeta(userJson);
      }
    } catch (err) {
      setError(err?.message || 'Unable to load GitHub activity right now.');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    loadGitHubData();
  }, [loadGitHubData]);

  const availableYears = useMemo(() => {
    if (!data?.total) return [];
    return Object.keys(data.total)
      .sort((a, b) => Number(b) - Number(a));
  }, [data]);

  const filteredDays = useMemo(() => {
    if (!data?.contributions) return [];
    const todayStr = toIsoLocal(new Date());
    if (selectedRange === 'last') {
      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - 364);
      const startStr = toIsoLocal(start);
      return data.contributions.filter(
        (d) => d.date >= startStr && d.date <= todayStr
      );
    }
    return data.contributions.filter((d) => d.date.startsWith(`${selectedRange}-`));
  }, [data, selectedRange]);

  const stats = useMemo(() => {
    if (!data?.contributions) return null;
    return computeStats(filteredDays, data.contributions);
  }, [data, filteredDays]);

  const { weeks, monthLabels, monthlyTotals } = useMemo(
    () => buildCalendarWeeks(filteredDays),
    [filteredDays]
  );

  // On narrow screens where the 53-week grid scrolls horizontally, start at the latest months
  useEffect(() => {
    if (loading || error) return;
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    const scrollToLatest = () => {
      const el = heatmapScrollRef.current;
      if (!el) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0) {
        el.scrollTo({ left: maxScroll, behavior: 'instant' });
      }
    };
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(scrollToLatest);
    });
    timer = window.setTimeout(scrollToLatest, 150);
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [weeks, loading, error, selectedRange]);

  const maxMonthly = useMemo(
    () => Math.max(1, ...monthlyTotals.map((m) => m.count)),
    [monthlyTotals]
  );

  const peakMonth = useMemo(() => {
    if (!monthlyTotals.length) return null;
    return monthlyTotals.reduce((best, m) => (m.count > best.count ? m : best), monthlyTotals[0]);
  }, [monthlyTotals]);

  const rangeOptions = ['last', ...availableYears];

  const inner = (
    <div className={embedded ? '' : 'relative z-10 mx-auto max-w-6xl px-4 sm:px-6'}>
      {embedded ? (
        <div className="mb-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-ink)] mb-2">
            Open Source Activity
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
            GitHub{' '}
            <span
              className="font-normal italic text-[var(--accent-ink)]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Calendar
            </span>
          </h3>
        </div>
      ) : (
        <SectionHeader
          eyebrow="Open Source & Code"
          title="GitHub"
          italicWord="Calendar"
          description={`Consistency is the key — live daily contributions, coding streaks, and monthly momentum synced directly from @${username}.`}
        />
      )}

        {/* Stats Row (Zero broken third-party SVGs — computed directly from live JSON) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
          {[
            {
              label: selectedRange === 'last' ? 'Contributions (12 mo)' : `Contributions (${selectedRange})`,
              numValue: loading ? null : stats?.total ?? 0,
              suffix: '',
              sub:
                userMeta?.public_repos != null
                  ? `${userMeta.public_repos} public repos`
                  : `@${username} activity`,
              icon: Activity,
              accent: 'teal',
            },
            {
              label: 'Current Streak',
              numValue: loading ? null : stats?.current.length ?? 0,
              suffix: 'd',
              sub:
                stats?.current.length > 0
                  ? `${formatMonthDay(stats.current.start)} – ${formatMonthDay(stats.current.end)}`
                  : 'Ready for the next commit',
              icon: Flame,
              accent: 'amber',
            },
            {
              label: 'Longest Streak',
              numValue: loading ? null : stats?.longest.length ?? 0,
              suffix: 'd',
              sub:
                stats?.longest.length > 0
                  ? `${formatMonthDay(stats.longest.start)} – ${formatMonthDay(stats.longest.end)}`
                  : 'No active streak in period',
              icon: Trophy,
              accent: 'teal',
            },
            {
              label: 'Active Coding Days',
              numValue: loading ? null : stats?.activeDays ?? 0,
              suffix: '',
              sub:
                stats?.peak.count > 0
                  ? `Peak: ${stats.peak.count} (${formatMonthDay(stats.peak.date)})`
                  : peakMonth?.count > 0
                  ? `Top month: ${peakMonth.label}`
                  : 'Tracked daily',
              icon: CalendarDays,
              accent: 'sky',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            const iconStyle =
              card.accent === 'amber'
                ? 'border-[var(--warm-border)] bg-[var(--warm-soft)] text-[var(--warm)]'
                : card.accent === 'sky'
                ? 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400'
                : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]';

            return (
              <Reveal key={card.label} delay={idx * 0.05}>
                <Scroll3DObject
                  depth={18 + (idx % 2) * 14}
                  tiltY={idx === 0 ? 6 : idx === 3 ? -6 : 0}
                  tiltX={4}
                  className="h-full"
                >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="h-full"
                >
                <SpotlightCard className="p-3.5 sm:p-5 h-full">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-serif italic text-2xl sm:text-[1.85rem] leading-none text-[var(--ink)] tabular-nums">
                      {card.numValue === null ? (
                        '—'
                      ) : (
                        <CountUp
                          key={`${selectedRange}-${card.label}-${card.numValue}`}
                          value={card.numValue}
                          suffix={card.suffix}
                          duration={750 + idx * 120}
                        />
                      )}
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-[13px] font-semibold text-[var(--ink)] tracking-tight">
                    {card.label}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[var(--ink-muted)] leading-snug">
                    {card.sub}
                  </p>
                </SpotlightCard>
                </motion.div>
                </Scroll3DObject>
              </Reveal>
            );
          })}
        </div>

        {/* Main Interactive Heatmap Card */}
        <Scroll3DStage intensity={0.8}>
        <Reveal delay={0.1}>
          <SpotlightCard className="p-5 sm:p-7">
            {/* Header Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink)]">
                  <Github className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-[var(--ink)] hover:text-[var(--accent-ink)] transition-colors truncate"
                    >
                      @{username}
                    </a>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-ink)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)]">
                    {stats
                      ? `${stats.total} contribution${stats.total === 1 ? '' : 's'} · ${
                          selectedRange === 'last'
                            ? 'Past 12 mo'
                            : `Year ${selectedRange}`
                        }`
                      : 'Fetching contribution calendar…'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Year Switcher Pills */}
                {rangeOptions.length > 1 && (
                  <div className="inline-flex max-w-full items-center gap-0.5 sm:gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-1">
                    {rangeOptions.map((opt) => {
                      const active = selectedRange === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setSelectedRange(opt);
                            setHoveredDay(null);
                          }}
                          className={`relative whitespace-nowrap rounded-full px-2.5 sm:px-3 py-1 text-[11px] sm:text-[11.5px] font-semibold transition-colors ${
                            active
                              ? 'text-[#061B2C]'
                              : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="gh-year-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[var(--accent)]"
                            />
                          )}
                          <span className="relative z-10">
                            {opt === 'last' ? (
                              <>
                                <span className="sm:hidden">12M</span>
                                <span className="hidden sm:inline">Last Year</span>
                              </>
                            ) : (
                              opt
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
                >
                  <span>Visit GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Heatmap Body */}
            <div className="pt-5">
              {loading ? (
                <div className="space-y-3 animate-pulse" aria-label="Loading GitHub contributions">
                  <div className="h-4 w-48 rounded bg-[var(--bg-subtle)]" />
                  <div className="h-[132px] w-full rounded-xl bg-[var(--bg-subtle)]" />
                  <div className="h-10 w-full rounded-lg bg-[var(--bg-subtle)]/70" />
                </div>
              ) : error ? (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/40 py-10 px-4 text-center">
                  <Github className="mx-auto h-7 w-7 text-[var(--ink-muted)] mb-2" />
                  <p className="text-sm font-medium text-[var(--ink)]">{error}</p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    You can retry or open Aiswariya’s profile directly on GitHub.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={loadGitHubData}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Retry
                    </button>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-[#081211]"
                    >
                      Open @{username}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  {/* Scrollable Calendar Grid (weekday rail pinned cleanly on the left) */}
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    {/* Fixed Weekday Labels (never clipped!) */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:grid grid-rows-7 gap-[4px] pt-[24px] shrink-0 text-[10.5px] font-mono text-[var(--ink-muted)] leading-none select-none"
                    >
                      <span className="h-[13px]" />
                      <span className="flex h-[13px] items-center">Mon</span>
                      <span className="h-[13px]" />
                      <span className="flex h-[13px] items-center">Wed</span>
                      <span className="h-[13px]" />
                      <span className="flex h-[13px] items-center">Fri</span>
                      <span className="h-[13px]" />
                    </div>

                    <div ref={heatmapScrollRef} className="flex-1 min-w-0 overflow-x-auto pb-2">
                      <div className="inline-block min-w-max">
                        {/* Month Row */}
                        <div className="relative h-[18px] mb-[6px]">
                          {monthLabels.map((m) => (
                            <span
                              key={`${m.label}-${m.weekIndex}`}
                              style={{ left: `${m.weekIndex * 17}px` }}
                              className="absolute top-0 text-[10.5px] font-mono text-[var(--ink-muted)] whitespace-nowrap select-none"
                            >
                              {m.label}
                            </span>
                          ))}
                        </div>

                        {/* Weeks Columns */}
                        <motion.div
                          key={selectedRange}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                          className="flex gap-[4px]"
                          role="grid"
                          aria-label={`GitHub contribution calendar for ${username}`}
                          onMouseLeave={() => setHoveredDay(null)}
                        >
                          {weeks.map((week, wIdx) => (
                            <motion.div
                              key={wIdx}
                              initial={{ opacity: 0, scaleY: 0.65 }}
                              animate={{ opacity: 1, scaleY: 1 }}
                              transition={{
                                duration: 0.34,
                                delay: Math.min(wIdx * 0.009, 0.45),
                                ease: EASE_EDITORIAL,
                              }}
                              style={{ transformOrigin: 'bottom' }}
                              className="grid grid-rows-7 gap-[4px]"
                              role="row"
                            >
                              {week.map((day, dIdx) => {
                                if (!day) {
                                  return (
                                    <span
                                      key={`pad-${wIdx}-${dIdx}`}
                                      className="h-[13px] w-[13px] rounded-[3.5px]"
                                    />
                                  );
                                }
                                const isHovered = hoveredDay?.date === day.date;
                                return (
                                  <button
                                    key={day.date}
                                    type="button"
                                    onMouseEnter={() => setHoveredDay(day)}
                                    onFocus={() => setHoveredDay(day)}
                                    onClick={() => setHoveredDay(day)}
                                    aria-label={`${day.count} contribution${
                                      day.count === 1 ? '' : 's'
                                    } on ${formatShortDate(day.date)}`}
                                    style={{
                                      backgroundColor:
                                        LEVEL_COLORS[Math.min(4, day.level ?? 0)],
                                    }}
                                    className={`h-[13px] w-[13px] rounded-[3.5px] transition-transform duration-150 focus:outline-none ${
                                      isHovered
                                        ? 'scale-125 ring-2 ring-[var(--ink)]/60 ring-offset-1 ring-offset-[var(--bg-elevated)] z-10'
                                        : 'hover:scale-115'
                                    }`}
                                  />
                                );
                              })}
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Detail Bar + Legend */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                    <div className="min-h-[22px] flex items-center text-xs font-mono text-[var(--ink-secondary)]">
                      <AnimatePresence mode="wait">
                        {hoveredDay ? (
                          <motion.span
                            key={hoveredDay.date}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                            className="inline-flex items-center gap-2"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-[3px] shrink-0"
                              style={{
                                backgroundColor:
                                  LEVEL_COLORS[Math.min(4, hoveredDay.level ?? 0)],
                              }}
                            />
                            <span>
                              <strong className="text-[var(--ink)] font-semibold">
                                {hoveredDay.count} contribution
                                {hoveredDay.count === 1 ? '' : 's'}
                              </strong>{' '}
                              on {formatShortDate(hoveredDay.date)}
                            </span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="hint"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-[var(--ink-muted)]"
                          >
                            Hover or tap any square to inspect daily commits.
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--ink-muted)] shrink-0">
                      <span>Less</span>
                      {LEVEL_COLORS.map((c, idx) => (
                        <span
                          key={idx}
                          style={{ backgroundColor: c }}
                          className="h-[11px] w-[11px] rounded-[3px] border border-[var(--border)]/60"
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                  {/* Monthly Momentum Sparkline */}
                  {monthlyTotals.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[var(--border)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                          Monthly Contribution Momentum
                        </span>
                        {peakMonth && peakMonth.count > 0 && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ink)]">
                            <Award className="h-3.5 w-3.5" />
                            Peak: {peakMonth.label} {peakMonth.year} ({peakMonth.count})
                          </span>
                        )}
                      </div>

                      <div
                        className="grid gap-1.5 sm:gap-2 items-end h-[76px]"
                        style={{
                          gridTemplateColumns: `repeat(${monthlyTotals.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {monthlyTotals.map((m, idx) => {
                          const pct = m.count > 0 ? Math.max(12, Math.round((m.count / maxMonthly) * 100)) : 5;
                          const isPeak = peakMonth && m.key === peakMonth.key && m.count > 0;
                          return (
                            <div
                              key={m.key}
                              title={`${m.label} ${m.year}: ${m.count} contributions`}
                              className="group flex flex-col items-center justify-end h-full gap-1.5"
                            >
                              <div className="relative w-full flex-1 flex items-end justify-center">
                                <motion.div
                                  key={`${selectedRange}-${m.key}`}
                                  initial={{ height: 0 }}
                                  animate={{ height: `${pct}%` }}
                                  transition={{
                                    duration: 0.48,
                                    delay: idx * 0.025,
                                    ease: EASE_EDITORIAL,
                                  }}
                                  className={`w-full max-w-[30px] rounded-t-md transition-colors ${
                                    isPeak
                                      ? 'bg-[var(--accent)]'
                                      : m.count > 0
                                      ? 'bg-[var(--accent)]/45 group-hover:bg-[var(--accent)]/80'
                                      : 'bg-[var(--border)]'
                                  }`}
                                />
                              </div>
                              <span className="font-mono text-[9.5px] sm:text-[10px] text-[var(--ink-muted)] leading-none">
                                <span className="sm:hidden">{m.label[0]}</span>
                                <span className="hidden sm:inline">{m.label}</span>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </SpotlightCard>
        </Reveal>
        </Scroll3DStage>
    </div>
  );

  if (embedded) {
    return <div id="github" className="relative pt-4">{inner}</div>;
  }

  return (
    <section
      id="github"
      className="relative py-20 sm:py-28 border-t border-[var(--border)] overflow-hidden"
    >
      {inner}
    </section>
  );
}
