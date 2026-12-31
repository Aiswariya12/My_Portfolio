import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Radio,
  Send,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import { copyToClipboard } from '../utils/helpers';
import {
  MagneticButton,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives';
import { Scroll3DObject } from './Scroll3D';

export function ContactSection({ onNotify, onBottleLaunch }) {
  const [copiedField, setCopiedField] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (field, value, label) => {
    try {
      await copyToClipboard(value);
      setCopiedField(field);
      onNotify(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      onNotify(`Could not copy — value: ${value}`, 'info');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify('Please fill in your name, email, and message', 'info');
      return;
    }

    onBottleLaunch?.();
    const subj = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    setSubmitted(true);
    onNotify('Message sealed — opening your email client');
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="section-divider relative py-20 sm:py-28 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Communication Station · 4000m"
          title="Ready to Explore"
          italicWord="Something New?"
          description="Have an opportunity, project idea, or collaboration in mind? Seal a note inside the bottle and let's build something meaningful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left Comm Station Cards (top aligned flush with frosted bottle body shoulders) */}
          <Reveal className="lg:col-span-5 lg:pt-24">
            <Scroll3DObject depth={22} tiltY={5} tiltX={3.5} innerClassName="flex flex-col gap-4">
              <SpotlightCard className="p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-ink)] transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', profile.email, 'Email address')}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Phone
                      </p>
                      <a
                        href={`tel:${profile.phone}`}
                        className="block text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-ink)] transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', profile.phone, 'Phone number')}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-2.5">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/75 px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </SpotlightCard>
            </Scroll3DObject>
          </Reveal>

          {/* Right Luxury Glass "Message Inside a Bottle" Dispatch Vessel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Scroll3DObject depth={30} tiltY={-4.5} tiltX={3.2} className="h-full">
              <div className="relative mx-auto w-full">
                {/* Cork Stopper + Brushed Titanium Collar */}
                <div className="relative z-20 flex flex-col items-center">
                  <div className="flex flex-col items-center">
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--bg-glass-strong)] px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--accent-ink)] shadow-sm">
                      <Radio className="h-2.5 w-2.5 animate-pulse" />
                      {submitted ? 'Sealed · Launched' : 'Sealed · Dispatch Ready'}
                    </span>

                    {/* Tapered natural cork stopper */}
                    <div
                      aria-hidden="true"
                      className="h-5 w-20 sm:w-24 rounded-t-md border border-[#b98d5c]/50 shadow-[inset_0_2px_4px_rgba(255,235,205,0.4),0_4px_12px_rgba(0,0,0,0.3)]"
                      style={{
                        background:
                          'linear-gradient(90deg, #87603c 0%, #c89d6b 35%, #b58453 68%, #775333 100%)',
                      }}
                    />

                    {/* Glass lip ring */}
                    <div
                      aria-hidden="true"
                      className="h-3 w-28 sm:w-32 rounded-full border border-[#A5F3E5]/45 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.55),0_2px_10px_rgba(55,214,208,0.22)]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(14,102,132,0.55), rgba(165,243,229,0.45) 45%, rgba(8,82,112,0.55))',
                      }}
                    />

                    {/* Curved Glass Neck flaring smoothly into Bottle Shoulders */}
                    <div
                      aria-hidden="true"
                      className="relative h-9 w-40 sm:w-48 overflow-hidden -mb-px"
                    >
                      <svg
                        viewBox="0 0 200 40"
                        preserveAspectRatio="none"
                        className="h-full w-full"
                      >
                        <path
                          d="M52,0 C52,18 6,22 0,40 L200,40 C194,22 148,18 148,0 Z"
                          fill="var(--bg-glass-strong)"
                          stroke="rgba(165,243,229,0.38)"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M66,2 C66,18 32,24 26,38"
                          fill="none"
                          stroke="rgba(255,255,255,0.32)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M134,2 C134,18 168,24 174,38"
                          fill="none"
                          stroke="rgba(55,214,208,0.24)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Frosted Glass Bottle Body */}
                <div
                  className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.4rem] border border-[#A5F3E5]/30 bg-[var(--bg-glass-strong)] backdrop-blur-2xl p-5 sm:p-8 shadow-[0_28px_72px_-20px_rgba(2,14,26,0.68),inset_0_1px_1px_rgba(255,255,255,0.34),inset_0_-18px_40px_rgba(8,126,171,0.16)]"
                >
                  {/* Vertical optical specular edge streaks for realistic thick curved glass */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-6 left-2.5 w-[2px] rounded-full bg-gradient-to-b from-white/55 via-[#A5F3E5]/25 to-white/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-8 right-2.5 w-[2px] rounded-full bg-gradient-to-b from-[#37D6D0]/35 via-white/18 to-[#A5F3E5]/28"
                  />
                  {/* Soft seawater caustic meniscus resting near bottom of bottle */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#37D6D0]/12 via-[#087EAB]/6 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 bottom-3 h-px bg-gradient-to-r from-transparent via-[#A5F3E5]/40 to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink)]">
                          Message in a <span className="font-serif italic font-normal text-[var(--accent-ink)]">Bottle</span>
                        </h3>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                          Write your note below — submitting opens your email client addressed to{' '}
                          <span className="inline-block whitespace-nowrap font-mono text-[11.5px] sm:text-xs text-[var(--accent-ink)]">
                            {profile.email}
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    <AnimatePresence>
                      {submitted && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.4 }}
                          className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[#37D6D0]/40 bg-[#37D6D0]/12 px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--accent-ink)]"
                        >
                          <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                          <span>Message Sealed &amp; Launched — draft opened in your email app.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={(e) => setForm({ ...form, subject: e.target.value })}
                          placeholder="Java Full Stack Role / Collaboration"
                          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell me about the opportunity, project, or idea..."
                          className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25 focus:outline-none transition-all"
                        />
                      </div>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                        <MagneticButton
                          type="submit"
                          className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#087EAB] to-[#37D6D0] px-6 py-3 text-sm font-bold text-[#061B2C] shadow-[var(--shadow-glow)] hover:brightness-105 transition-all"
                        >
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </MagneticButton>

                        <span className="font-mono text-[10.5px] text-[var(--ink-muted)]">
                          Direct ocean dispatch · Zero spam
                        </span>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </Scroll3DObject>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
