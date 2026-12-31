import { useState } from 'react';
import {
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
  School,
  User,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import { Reveal, SectionHeader, SpotlightCard } from './MotionPrimitives';
import { OceanCompass } from './OceanCompass';
import { Scroll3DObject } from './Scroll3D';

const details = [
  { label: 'Name', value: profile.name, icon: User },
  { label: 'Education', value: profile.educationShort, icon: GraduationCap },
  { label: 'Institution', value: profile.institution, icon: School },
  { label: 'Graduation', value: profile.graduation, icon: Calendar },
  { label: 'Location', value: profile.location, icon: MapPin },
  { label: 'Career Interest', value: profile.careerInterest, icon: Briefcase },
];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="section-divider relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="About Me · 200m"
          title="Every Explorer Has a"
          italicWord="Journey."
          description="Navigating from Core Java and relational databases to secure Spring Boot backends and fluid React.js interfaces—building practical software one dive at a time."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Glassmorphism Profile Dossier (now houses Aiswariya's authentic portrait cleanly) */}
          <Reveal className="lg:col-span-7">
            <Scroll3DObject depth={20} tiltY={4} tiltX={3} className="h-full">
              <SpotlightCard className="h-full p-5 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--border)]">
                    <div className="relative h-16 w-16 shrink-0 rounded-2xl p-[2px] bg-gradient-to-br from-[#37D6D0] via-[#A5F3E5] to-[#087EAB] shadow-[0_0_24px_rgba(55,214,208,0.22)]">
                      {!imgFailed && profile.avatarUrl ? (
                        <img
                          src={profile.avatarUrl}
                          alt={profile.name}
                          onError={() => setImgFailed(true)}
                          className="h-full w-full rounded-[14px] object-cover bg-[#061B2C]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#061B2C] font-serif italic text-xl text-[#A5F3E5]">
                          {profile.initials}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                        Explorer Profile
                      </p>
                      <h3 className="text-xl font-bold tracking-tight text-[var(--ink)] truncate">
                        {profile.name}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] truncate">
                        {profile.role} · {profile.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-[15px] sm:text-base leading-[1.74] text-[var(--ink-secondary)]">
                    {profile.summary}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/50 p-3.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-[13px] font-semibold text-[var(--ink)] leading-snug break-words">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </Scroll3DObject>
          </Reveal>

          {/* Interactive 3D Ocean Compass */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <Scroll3DObject depth={22} tiltY={-4} tiltX={3} className="h-full">
              <OceanCompass />
            </Scroll3DObject>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
