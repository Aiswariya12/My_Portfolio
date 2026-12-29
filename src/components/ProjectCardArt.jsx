import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

function getDomain(url) {
  if (!url) return 'project.app';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function InterviewPrepVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      {/* Top Row: Live Mock Header */}
      <div className="rounded-xl bg-white/95 dark:bg-[#0f161a]/92 backdrop-blur-md p-3 shadow-lg border border-white/40 dark:border-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-semibold text-neutral-800 dark:text-neutral-200">
              Mock Assessment
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/12 border border-teal-600/25 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-teal-800 dark:text-teal-300 tabular-nums">
            <Clock className="h-2.5 w-2.5" />
            14:55
          </span>
        </div>

        {/* Miniature Skill Bars */}
        <div className="space-y-1.5">
          {[
            { label: 'Spring Boot', pct: '86%', width: 'w-[86%]', color: 'bg-teal-600 dark:bg-teal-400' },
            { label: 'JWT & Security', pct: '74%', width: 'w-[74%]', color: 'bg-emerald-500' },
            { label: 'Core Java / SQL', pct: '92%', width: 'w-[92%]', color: 'bg-teal-700 dark:bg-cyan-400' },
          ].map((bar) => (
            <div key={bar.label} className="flex items-center gap-2">
              <span className="w-[74px] shrink-0 text-[9.5px] font-medium text-neutral-600 dark:text-neutral-400 truncate">
                {bar.label}
              </span>
              <div className="h-1.5 flex-1 rounded-full bg-neutral-200/90 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full ${bar.color} ${bar.width} transition-all duration-700`}
                />
              </div>
              <span className="w-6 text-right font-mono text-[9px] text-neutral-500 dark:text-neutral-400">
                {bar.pct}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Bottom Chips */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/35 backdrop-blur-md border border-white/15 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-md transition-transform duration-500 ease-out group-hover:translate-x-0.5">
          <Sparkles className="h-3 w-3 text-teal-200" />
          AI Assistant
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 dark:bg-[#0f161a]/90 border border-white/40 dark:border-white/10 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-teal-900 dark:text-teal-300 shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <ShieldCheck className="h-3 w-3 text-teal-600 dark:text-teal-400" />
          JWT RBAC
        </span>
      </div>
    </div>
  );
}

function PublicVoiceVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      {/* Mini Map Grid Panel */}
      <div className="relative rounded-xl bg-white/95 dark:bg-[#171210]/92 backdrop-blur-md p-3 shadow-lg border border-white/40 dark:border-white/10 overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
        {/* Subtle Coordinate Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(180,83,9,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(180,83,9,0.28) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-neutral-800 dark:text-neutral-200">
              Issue Radar
            </span>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-600/25 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-800 dark:text-emerald-300">
              Live Sync
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: 'Roads', status: 'Active', dot: 'bg-amber-500' },
              { label: 'Drainage', status: 'Verified', dot: 'bg-sky-500' },
              { label: 'Water', status: 'Resolved', dot: 'bg-emerald-500' },
            ].map((pin) => (
              <div
                key={pin.label}
                className="rounded-lg bg-white/90 dark:bg-black/40 border border-neutral-200/80 dark:border-white/10 px-2 py-2 text-center shadow-sm"
              >
                <MapPin className="mx-auto h-3 w-3 text-amber-600 dark:text-amber-400 mb-0.5" />
                <p className="text-[9.5px] font-semibold text-neutral-800 dark:text-neutral-200 leading-tight">
                  {pin.label}
                </p>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] font-mono text-neutral-500 dark:text-neutral-400">
                  <span className={`h-1.5 w-1.5 rounded-full ${pin.dot}`} />
                  {pin.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Bottom Badges */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/35 backdrop-blur-md border border-white/15 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-md transition-transform duration-500 ease-out group-hover:translate-x-0.5">
          <CheckCircle2 className="h-3 w-3 text-amber-200" />
          Duplicate Check
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 dark:bg-[#171210]/90 border border-white/40 dark:border-white/10 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-amber-900 dark:text-amber-300 shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1">
          PostgreSQL
        </span>
      </div>
    </div>
  );
}

function EduAdmitVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      {/* Mini Admission Pipeline Panel */}
      <div className="rounded-xl bg-white/95 dark:bg-[#0f151d]/92 backdrop-blur-md p-3 shadow-lg border border-white/40 dark:border-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[10px] font-semibold text-neutral-800 dark:text-neutral-200">
            Seat Allocation
          </span>
          <span className="rounded-full bg-sky-500/15 border border-sky-600/25 px-2 py-0.5 font-mono text-[9px] font-semibold text-sky-800 dark:text-sky-300">
            Merit Ranked
          </span>
        </div>

        {/* Step Nodes */}
        <div className="relative flex items-center justify-between mb-3 px-1">
          <div className="absolute left-3 right-3 top-1/2 h-[2px] -translate-y-1/2 bg-neutral-200 dark:bg-white/10" />
          <div className="absolute left-3 w-[68%] top-1/2 h-[2px] -translate-y-1/2 bg-sky-500" />
          {['Reg', 'Verify', 'Rank', 'Enroll'].map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center gap-0.5">
              <span
                className={`h-3 w-3 rounded-full border-2 ${
                  i <= 2
                    ? 'bg-sky-500 border-sky-500'
                    : 'bg-white dark:bg-[#0f151d] border-neutral-300 dark:border-white/25'
                }`}
              />
              <span className="text-[8px] font-mono text-neutral-500 dark:text-neutral-400">
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Mini Vertical Allocation Columns */}
        <div className="grid grid-cols-3 gap-2 items-end h-[28px] px-1">
          <div className="h-[88%] rounded-t bg-sky-600 dark:bg-sky-400" />
          <div className="h-[68%] rounded-t bg-cyan-500" />
          <div className="h-[52%] rounded-t bg-indigo-500 dark:bg-indigo-400" />
        </div>
      </div>

      {/* Floating Bottom Badges */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/35 backdrop-blur-md border border-white/15 px-2.5 py-1.5 text-[10px] font-medium text-white shadow-md transition-transform duration-500 ease-out group-hover:translate-x-0.5">
          <GraduationCap className="h-3 w-3 text-sky-200" />
          Workflow Portal
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 dark:bg-[#0f151d]/90 border border-white/40 dark:border-white/10 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-sky-900 dark:text-sky-300 shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1">
          MySQL · RBAC
        </span>
      </div>
    </div>
  );
}

const themes = {
  interviewprep: {
    bg: 'bg-gradient-to-br from-[#0d4642] via-[#0f766e] to-[#0b3332]',
    glow: 'bg-teal-300/25',
  },
  publicvoice: {
    bg: 'bg-gradient-to-br from-[#5a260a] via-[#b45309] to-[#431a05]',
    glow: 'bg-amber-300/25',
  },
  eduadmit: {
    bg: 'bg-gradient-to-br from-[#0c3556] via-[#0369a1] to-[#08253c]',
    glow: 'bg-sky-300/25',
  },
};

export function ProjectCardArt({ project }) {
  const theme = themes[project.id] || themes.interviewprep;
  const domain = getDomain(project.liveUrl);

  return (
    <div
      data-sfx-skip
      className={`relative h-[224px] w-full overflow-hidden ${theme.bg}`}
    >
      {/* Soft luminous ambient highlight */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl ${theme.glow} transition-transform duration-700 group-hover:scale-125`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Sleek Mini Browser Address Bar */}
      <div className="relative z-10 flex items-center gap-2 border-b border-white/15 bg-black/25 backdrop-blur-md px-3.5 py-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-rose-300/85" />
          <span className="h-2 w-2 rounded-full bg-amber-300/85" />
          <span className="h-2 w-2 rounded-full bg-emerald-300/85" />
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md bg-white/12 px-2 py-0.5 text-[9.5px] font-mono text-white/85">
          <Lock className="h-2.5 w-2.5 shrink-0 opacity-75" />
          <span className="truncate">{domain}</span>
        </div>
      </div>

      {/* Inner Visual Composition */}
      <div className="relative z-10 h-[calc(100%-34px)]">
        {project.id === 'interviewprep' && <InterviewPrepVisual />}
        {project.id === 'publicvoice' && <PublicVoiceVisual />}
        {project.id === 'eduadmit' && <EduAdmitVisual />}
      </div>
    </div>
  );
}
