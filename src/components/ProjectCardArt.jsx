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
  if (!url) return 'ocean.station';
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function InterviewPrepVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      <div className="rounded-xl bg-[#041827]/82 backdrop-blur-md p-3 shadow-lg border border-[#A5F3E5]/20 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#37D6D0] shadow-[0_0_8px_#37D6D0]" />
            <span className="font-mono text-[10px] font-semibold text-[#F8FCFF]">
              Mock Assessment
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#37D6D0]/15 border border-[#37D6D0]/35 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#A5F3E5] tabular-nums">
            <Clock className="h-2.5 w-2.5" />
            14:55
          </span>
        </div>

        <div className="space-y-1.5">
          {[
            { label: 'Spring Boot', pct: '86%', width: 'w-[86%]', color: 'bg-[#37D6D0]' },
            { label: 'JWT & Security', pct: '74%', width: 'w-[74%]', color: 'bg-[#A5F3E5]' },
            { label: 'Core Java / SQL', pct: '92%', width: 'w-[92%]', color: 'bg-[#087EAB]' },
          ].map((bar) => (
            <div key={bar.label} className="flex items-center gap-2">
              <span className="w-[74px] shrink-0 text-[9.5px] font-medium text-[#DCEFF8]/85 truncate">
                {bar.label}
              </span>
              <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${bar.color} ${bar.width}`} />
              </div>
              <span className="w-6 text-right font-mono text-[9px] text-[#A5F3E5]/80">
                {bar.pct}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#A5F3E5]/20 px-2.5 py-1.5 text-[10px] font-medium text-[#F8FCFF]">
          <Sparkles className="h-3 w-3 text-[#37D6D0]" />
          AI Assistant
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#37D6D0]/30 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-[#A5F3E5]">
          <ShieldCheck className="h-3 w-3 text-[#37D6D0]" />
          JWT RBAC
        </span>
      </div>
    </div>
  );
}

function PublicVoiceVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      <div className="relative rounded-xl bg-[#041827]/82 backdrop-blur-md p-3 shadow-lg border border-[#37D6D0]/22 overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(55,214,208,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(55,214,208,0.45) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold text-[#F8FCFF]">
              Sonar Issue Radar
            </span>
            <span className="rounded-full bg-[#37D6D0]/15 border border-[#37D6D0]/35 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#A5F3E5]">
              Live Sync
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: 'Roads', status: 'Active', dot: 'bg-[#087EAB]' },
              { label: 'Drainage', status: 'Verified', dot: 'bg-[#37D6D0]' },
              { label: 'Water', status: 'Resolved', dot: 'bg-[#A5F3E5]' },
            ].map((pin) => (
              <div
                key={pin.label}
                className="rounded-lg bg-[#061B2C]/85 border border-[#A5F3E5]/15 px-2 py-2 text-center"
              >
                <MapPin className="mx-auto h-3 w-3 text-[#37D6D0] mb-0.5" />
                <p className="text-[9.5px] font-semibold text-[#F8FCFF] leading-tight">
                  {pin.label}
                </p>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[8.5px] font-mono text-[#DCEFF8]/75">
                  <span className={`h-1.5 w-1.5 rounded-full ${pin.dot}`} />
                  {pin.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#A5F3E5]/20 px-2.5 py-1.5 text-[10px] font-medium text-[#F8FCFF]">
          <CheckCircle2 className="h-3 w-3 text-[#37D6D0]" />
          Duplicate Check
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#37D6D0]/30 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-[#A5F3E5]">
          PostgreSQL
        </span>
      </div>
    </div>
  );
}

function EduAdmitVisual() {
  return (
    <div className="relative h-full w-full p-4 pt-3 flex flex-col justify-between gap-2.5">
      <div className="rounded-xl bg-[#041827]/82 backdrop-blur-md p-3 shadow-lg border border-[#A5F3E5]/20 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[10px] font-semibold text-[#F8FCFF]">
            Seat Allocation
          </span>
          <span className="rounded-full bg-[#37D6D0]/15 border border-[#37D6D0]/35 px-2 py-0.5 font-mono text-[9px] font-semibold text-[#A5F3E5]">
            Merit Ranked
          </span>
        </div>

        <div className="relative flex items-center justify-between mb-3 px-1">
          <div className="absolute left-3 right-3 top-1/2 h-[2px] -translate-y-1/2 bg-white/15" />
          <div className="absolute left-3 w-[68%] top-1/2 h-[2px] -translate-y-1/2 bg-[#37D6D0]" />
          {['Reg', 'Verify', 'Rank', 'Enroll'].map((step, i) => (
            <div key={step} className="relative z-10 flex flex-col items-center gap-0.5">
              <span
                className={`h-3 w-3 rounded-full border-2 ${
                  i <= 2
                    ? 'bg-[#37D6D0] border-[#A5F3E5] shadow-[0_0_8px_#37D6D0]'
                    : 'bg-[#041827] border-white/25'
                }`}
              />
              <span className="text-[8px] font-mono text-[#DCEFF8]/75">{step}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 items-end h-[28px] px-1">
          <div className="h-[88%] rounded-t bg-[#37D6D0]" />
          <div className="h-[68%] rounded-t bg-[#087EAB]" />
          <div className="h-[54%] rounded-t bg-[#A5F3E5]/85" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#A5F3E5]/20 px-2.5 py-1.5 text-[10px] font-medium text-[#F8FCFF]">
          <GraduationCap className="h-3 w-3 text-[#37D6D0]" />
          Workflow Portal
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#041827]/72 backdrop-blur-md border border-[#37D6D0]/30 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold text-[#A5F3E5]">
          MySQL · RBAC
        </span>
      </div>
    </div>
  );
}

const themes = {
  interviewprep: {
    bg: 'bg-gradient-to-br from-[#062E3C] via-[#087EAB] to-[#061B2C]',
    glow: 'bg-[#37D6D0]/30',
  },
  publicvoice: {
    bg: 'bg-gradient-to-br from-[#061B2C] via-[#0B5A7A] to-[#073B4C]',
    glow: 'bg-[#A5F3E5]/28',
  },
  eduadmit: {
    bg: 'bg-gradient-to-br from-[#06253C] via-[#086A94] to-[#041524]',
    glow: 'bg-[#37D6D0]/32',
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
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full blur-3xl ${theme.glow} transition-transform duration-700 group-hover:scale-125`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(165,243,229,0.9) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Underwater Research Station Bar */}
      <div className="relative z-10 flex items-center gap-2 border-b border-[#A5F3E5]/18 bg-[#04121F]/45 backdrop-blur-md px-3.5 py-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-[#37D6D0]" />
          <span className="h-2 w-2 rounded-full bg-[#A5F3E5]/80" />
          <span className="h-2 w-2 rounded-full bg-[#087EAB]" />
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md bg-[#F8FCFF]/10 px-2 py-0.5 text-[9.5px] font-mono text-[#DCEFF8]">
          <Lock className="h-2.5 w-2.5 shrink-0 opacity-75" />
          <span className="truncate">{domain}</span>
        </div>
      </div>

      <div className="relative z-10 h-[calc(100%-34px)]">
        {project.id === 'interviewprep' && <InterviewPrepVisual />}
        {project.id === 'publicvoice' && <PublicVoiceVisual />}
        {project.id === 'eduadmit' && <EduAdmitVisual />}
      </div>
    </div>
  );
}
