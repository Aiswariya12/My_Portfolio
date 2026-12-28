import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

/* ========================================================
   1. InterviewPrep — Interactive Mock Test & AI Hint Demo
   ======================================================== */
const sampleOptions = [
  { id: 'a', label: 'Stateless JWT token validated in filter chain', correct: true },
  { id: 'b', label: 'Session ID stored inside browser localStorage', correct: false },
  { id: 'c', label: 'Disabling CSRF and skipping authentication', correct: false },
];

export function InterviewPrepPreview() {
  const [secondsLeft, setSecondsLeft] = useState(895); // 14:55
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState('a');
  const [showAi, setShowAi] = useState(true);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const picked = sampleOptions.find((o) => o.id === selected);

  return (
    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm overflow-hidden">
      {/* Mini App Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-[11px] font-medium text-[var(--ink)] truncate">
            Mock Test · Spring Security
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-ink)] tabular-nums">
            <Clock className="h-3 w-3" />
            {mins}:{secs}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause mock timer' : 'Start mock timer'}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
          >
            {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(895);
            }}
            aria-label="Reset mock timer"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 sm:p-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)] font-mono">
          <span>Question 04 / 10</span>
          <span className="text-[var(--accent-ink)]">Auto-Evaluation ON</span>
        </div>

        <p className="text-[13px] font-semibold leading-snug text-[var(--ink)]">
          How does a Spring Boot 3 REST API enforce stateless role-based authentication?
        </p>

        <div className="space-y-1.5">
          {sampleOptions.map((opt) => {
            const active = selected === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelected(opt.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[12px] transition-all ${
                  active
                    ? opt.correct
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)] font-medium'
                      : 'border-[var(--warm)] bg-[var(--warm-soft)] text-[var(--ink)] font-medium'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)]/40 text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && (
                  <span className="shrink-0 font-mono text-[10px] uppercase">
                    {opt.correct ? 'Correct' : 'Review'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* AI Assistant Toggle */}
        <div className="pt-1 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowAi((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-ink)] transition-colors hover:opacity-90"
          >
            <Sparkles className="h-3 w-3" />
            {showAi ? 'Hide AI Assistant Hint' : 'Ask AI Assistant'}
          </button>
          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
            Interactive Demo
          </span>
        </div>

        <AnimatePresence initial={false}>
          {showAi && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/80 px-3 py-2 text-[11.5px] leading-relaxed text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--accent-ink)]">AI Assistant: </span>
                {picked?.correct
                  ? 'JWT carries signed claims & roles verified per request with zero server session state.'
                  : 'Try looking for a stateless token verified inside Spring Security’s filter chain.'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ========================================================
   2. PublicVoice — Interactive Civic Issues & Duplicate Check
   ======================================================== */
const civicIssues = [
  { id: 1, type: 'Damaged Road', location: 'Sector 4 Main Road', status: 'In Progress' },
  { id: 2, type: 'Drainage Failure', location: 'Station Market Lane', status: 'Verified' },
  { id: 3, type: 'Water Leakage', location: 'College Chowk Ward 2', status: 'Resolved' },
];

const statusStyle = {
  'In Progress': 'bg-[var(--warm-soft)] text-[var(--warm)] border-[var(--warm-border)]',
  Verified: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25',
  Resolved: 'bg-[var(--accent-soft)] text-[var(--accent-ink)] border-[var(--accent-border)]',
};

export function PublicVoicePreview() {
  const [query, setQuery] = useState('');
  const trimmed = query.trim().toLowerCase();

  const filtered = civicIssues.filter(
    (issue) =>
      !trimmed ||
      issue.location.toLowerCase().includes(trimmed) ||
      issue.type.toLowerCase().includes(trimmed)
  );

  const isDuplicateMatch =
    trimmed.length >= 3 &&
    civicIssues.some((issue) => issue.location.toLowerCase().includes(trimmed));

  return (
    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--warm)]" />
          <span className="font-mono text-[11px] font-medium text-[var(--ink)] truncate">
            Civic Issue Tracker
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[var(--ink-muted)]">
          PostgreSQL<span className="hidden sm:inline"> · Demo</span>
        </span>
      </div>

      <div className="p-3.5 sm:p-4 space-y-3">
        {/* Location Search / Duplicate Check */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location (e.g. Sector 4)…"
            aria-label="Test duplicate location validation"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/55 pl-8 pr-3 py-2 text-[12px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        {/* Live Validation Banner */}
        <div
          className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
            isDuplicateMatch
              ? 'border-[var(--warm-border)] bg-[var(--warm-soft)] text-[var(--warm)]'
              : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
          }`}
        >
          {isDuplicateMatch ? (
            <>
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>Duplicate-location check: existing report found nearby.</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                {trimmed.length >= 3
                  ? 'No duplicate found — ready to submit new civic issue.'
                  : 'Type a street name above to test duplicate validation.'}
              </span>
            </>
          )}
        </div>

        {/* Issues List */}
        <div className="space-y-2">
          {filtered.length > 0 ? (
            filtered.map((issue) => (
              <div
                key={issue.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/35 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[var(--ink)] truncate">
                    {issue.type}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)] truncate">
                    {issue.location}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${statusStyle[issue.status]}`}
                >
                  {issue.status}
                </span>
              </div>
            ))
          ) : (
            <p className="py-3 text-center text-[11.5px] text-[var(--ink-muted)]">
              No matching reports for “{query}”.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ========================================================
   3. EduAdmit — Interactive Workflow & Seat Allocation Demo
   ======================================================== */
const admissionStages = [
  { id: 'register', label: 'Register', note: 'Student creates account & submits online application.' },
  { id: 'verify', label: 'Verify', note: 'Admin role reviews uploaded academic documents.' },
  { id: 'allocate', label: 'Allocate', note: 'Merit-based ranking & reservation seat assignment.' },
  { id: 'enroll', label: 'Enrolled', note: 'Admission fee payment confirmed & seat locked.' },
];

const quotas = [
  { label: 'General Merit', filled: 78 },
  { label: 'OBC Reservation', filled: 64 },
  { label: 'SC / ST Reservation', filled: 52 },
];

export function EduAdmitPreview({ scope = 'card' }) {
  const [stageIdx, setStageIdx] = useState(2);

  return (
    <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]/75 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-sky-500" />
          <span className="font-mono text-[11px] font-medium text-[var(--ink)] truncate">
            Admission Console
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[10px] text-[var(--ink-muted)]">
          <UserCheck className="h-3 w-3" />
          RBAC Demo
        </span>
      </div>

      <div className="p-3.5 sm:p-4 space-y-3.5">
        {/* Interactive Stage Tabs */}
        <div className="grid grid-cols-4 gap-1 rounded-lg bg-[var(--bg-subtle)] p-1 border border-[var(--border)]">
          {admissionStages.map((stage, idx) => {
            const active = idx === stageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`relative rounded-md py-1.5 text-[11px] font-semibold transition-colors ${
                  active ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`eduadmit-stage-pill-${scope}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-sm"
                  />
                )}
                <span className="relative z-10">{stage.label}</span>
              </button>
            );
          })}
        </div>

        <p className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/55 px-3 py-2 text-[11.5px] text-[var(--ink-secondary)]">
          <span className="font-mono font-semibold text-[var(--accent-ink)]">
            Step {stageIdx + 1}:{' '}
          </span>
          {admissionStages[stageIdx].note}
        </p>

        {/* Animated Allocation Bars (Illustrative) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[10.5px] font-mono text-[var(--ink-muted)]">
            <span>Reservation-Based Seat Allocation</span>
            <span>Illustrative UI</span>
          </div>
          {quotas.map((q, idx) => {
            const dynamicWidth =
              stageIdx === 0
                ? Math.round(q.filled * 0.45)
                : stageIdx === 1
                ? Math.round(q.filled * 0.72)
                : stageIdx === 2
                ? q.filled
                : Math.min(100, q.filled + 14);
            return (
              <div key={q.label} className="space-y-1">
                <div className="flex justify-between text-[11.5px]">
                  <span className="font-medium text-[var(--ink)]">{q.label}</span>
                  <span className="font-mono text-[var(--ink-muted)] tabular-nums">
                    {dynamicWidth}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${dynamicWidth}%` }}
                    transition={{ duration: 0.48, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                    className={`h-full rounded-full ${
                      idx === 0
                        ? 'bg-[var(--accent)]'
                        : idx === 1
                        ? 'bg-sky-500'
                        : 'bg-[var(--warm)]'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ProjectPreviewSwitch({ projectId, scope = 'card' }) {
  if (projectId === 'interviewprep') return <InterviewPrepPreview />;
  if (projectId === 'publicvoice') return <PublicVoicePreview />;
  return <EduAdmitPreview scope={scope} />;
}
