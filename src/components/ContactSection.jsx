import { useState } from 'react';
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

export function ContactSection({ onNotify }) {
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

    const subj = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    onNotify('Opening your email client with the message');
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
          description="Have an opportunity, project idea, or collaboration in mind? Let's connect and build something meaningful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Comm Station Cards */}
          <Reveal className="lg:col-span-5">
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

          {/* Right Signal Transmission Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Scroll3DObject depth={30} tiltY={-5} tiltX={3.8} className="h-full">
              <SpotlightCard className="h-full p-5 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                    Transmit a Message
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-ink)]">
                    <Radio className="h-3 w-3 animate-pulse" />
                    Signal Open
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                  Submitting opens your email client pre-addressed to{' '}
                  <span className="font-mono text-xs text-[var(--accent-ink)] break-all">
                    {profile.email}
                  </span>
                  .
                </p>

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

                    {submitted && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ink)]">
                        <Check className="h-3.5 w-3.5" />
                        Draft opened in email client
                      </span>
                    )}
                  </div>
                </form>
              </SpotlightCard>
            </Scroll3DObject>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
