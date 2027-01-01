import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { copyText } from '../lib/clipboard';
import { Reveal, SectionLabel } from './PrintKit';

const EMAIL = 'leobell444@gmail.com';

const TOPICS = [
  'Full-time backend role',
  'Android / local-first app',
  'Voice AI or streaming pipeline',
  'Vector search / RAG system',
  'Open-source collaboration',
  'Technical advisory',
];

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });

  const handleCopyEmail = async () => {
    const ok = await copyText(EMAIL);
    if (!ok) return;
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[leolabs.com.et] ${formData.topic} - ${formData.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\n${formData.message}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b-2 border-ink bg-paper-deep py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <SectionLabel index="05" label="Open channel" />
              <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.8rem)] leading-[0.92] tracking-[-0.035em]">
                Hard problem?
                <br />
                <span className="text-cobalt">Send a note.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                Whether you are hiring for a backend role, need a small
                Android tool, or want a second pair of eyes on an
                architecture, email is the best way to reach me.
              </p>
              <div className="mt-5 border-l-4 border-cobalt pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt">
                  Leo Labs Telegram channel
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  A little corner of the internet for people who like making
                  things: new ideas, experiments, lessons, and whatever
                  interesting stuff happens along the way.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-7 border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#1B1714] sm:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  Email
                </p>
                <div className="mt-2 flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex min-h-[44px] items-center gap-2 break-all font-mono text-sm font-semibold underline decoration-2 underline-offset-4 hover:text-cobalt sm:text-base"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-print justify-center bg-paper-deep text-ink"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    {copiedEmail ? 'Copied' : 'Copy email'}
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="https://github.com/lenchobel"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-between gap-3 border-2 border-ink bg-paper px-4 py-3 transition-colors hover:bg-mustard"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/lencho-belay-a47a70402"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-between gap-3 border-2 border-ink bg-paper px-4 py-3 transition-colors hover:bg-mustard"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://t.me/Leolabscom"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-between gap-3 border-2 border-ink bg-cobalt px-4 py-3 text-paper transition-colors hover:bg-mustard hover:text-ink sm:col-span-2"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Join the Telegram channel
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_0_#1B1714] sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-none tracking-[-0.02em]">
                    Draft an email
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                    This form prepares a message in your own email app.
                    Nothing is sent from this web page.
                  </p>
                </div>
                <span className="rounded-full border-2 border-ink bg-mustard px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]">
                  Opens mail app
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.12em]"
                    >
                      Your name / company *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(event) =>
                        setFormData({ ...formData, name: event.target.value })
                      }
                      placeholder="Name or team"
                      className="print-input mt-1.5 min-h-[44px] text-base sm:text-sm"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.12em]"
                    >
                      Your email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      inputMode="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(event) =>
                        setFormData({ ...formData, email: event.target.value })
                      }
                      placeholder="you@example.com"
                      className="print-input mt-1.5 min-h-[44px] text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[10px] uppercase tracking-[0.12em]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={formData.topic}
                    onChange={(event) =>
                      setFormData({ ...formData, topic: event.target.value })
                    }
                    className="print-input mt-1.5 min-h-[44px] text-base sm:text-sm"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.12em]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        message: event.target.value,
                      })
                    }
                    placeholder="Outline the role, project, or problem..."
                    className="print-input mt-1.5 min-h-[132px] resize-y text-base leading-relaxed sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="btn-print w-full justify-center bg-vermilion-deep text-paper sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Open email draft
                  </button>
                  <p
                    aria-live="polite"
                    className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-ink-soft sm:text-right"
                  >
                    {draftOpened
                      ? 'Draft opened / nothing sent from this page'
                      : 'No server / no form tracking'}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
