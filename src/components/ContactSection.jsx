import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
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
  const [form, setForm] = useState({ name: '', email: '', message: '' });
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

  const handleSocialClick = (e, label, url) => {
    if (!url) {
      e.preventDefault();
      onNotify(`Add your ${label} URL in src/data/portfolioData.js`, 'info');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onNotify('Please complete all fields before sending', 'info');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Aiswariya,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    onNotify('Opening your email client with the message');
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-t border-[var(--border)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-[360px] w-[360px] rounded-full blur-[130px]"
        style={{ background: 'var(--orb-1)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let’s build something"
          italicWord="dependable"
          description="Seeking an entry-level Java Full Stack Developer or Software Developer role. Feel free to reach out for opportunities, collaborations, or a quick conversation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5 flex flex-col gap-4">
            <Scroll3DObject
              depth={24}
              tiltY={6}
              tiltX={3.5}
              innerClassName="flex flex-col gap-4"
            >
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--warm-border)] bg-[var(--warm-soft)] text-[var(--warm)]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] transition-colors"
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
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-2.5">
                <a
                  href={profile.linkedinUrl || '#contact'}
                  target={profile.linkedinUrl ? '_blank' : undefined}
                  rel={profile.linkedinUrl ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, 'LinkedIn', profile.linkedinUrl)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.githubUrl || '#contact'}
                  target={profile.githubUrl ? '_blank' : undefined}
                  rel={profile.githubUrl ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocialClick(e, 'GitHub', profile.githubUrl)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent-border)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </SpotlightCard>
            </Scroll3DObject>
          </Reveal>

          {/* Message Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Scroll3DObject depth={32} tiltY={-5.5} tiltX={4} className="h-full">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-[var(--ink)]">
                Send a message
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                Compose a note below—submitting launches your default email app pre-addressed to{' '}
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
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter or Hiring Manager"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    />
                  </div>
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
                    placeholder="Share role details, interview scheduling, or project questions..."
                    className="w-full resize-none rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/55 px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <MagneticButton
                    type="submit"
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white dark:text-[#081211] shadow-[var(--shadow-glow)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </MagneticButton>

                  {submitted && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-ink)]">
                      <Check className="h-3.5 w-3.5" />
                      Draft prepared in email app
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
