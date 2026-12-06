import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleMessageSubmit = (event) => {
    event.preventDefault();
    const formatted = `Hi Inkaran,\n\n${message || 'I came across your portfolio and would love to connect!'}\n\nBest,\n${senderName || 'Visitor'}`;
    if (PROFILE.email) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Visitor'}`);
      const body = encodeURIComponent(formatted);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    } else {
      handleCopy(formatted, 'draft');
    }
  };

  return (
    <section id="contact" className="border-t border-indigo-200/60 py-20 dark:border-indigo-400/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              04 / Contact
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s build something great together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              I&apos;m currently a third-year Computer Science undergraduate seeking a Software Engineering internship
              (Frontend, Backend, DevOps, QA, or BA) while actively building my skills toward Data Engineering. Reach
              out directly via email, phone, or LinkedIn.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-indigo-200/60 bg-white p-4 dark:border-indigo-400/15 dark:bg-[#0f1229]/70">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block">LinkedIn</span>
                    <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                      /in/inkaran-kanagalingam
                    </span>
                  </span>
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.linkedinUrl, 'linkedin')}
                    aria-label="Copy LinkedIn URL"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    {copiedKey === 'linkedin' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open LinkedIn"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-indigo-200/60 bg-white p-4 dark:border-indigo-400/15 dark:bg-[#0f1229]/70">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Github className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block">GitHub</span>
                    <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                      @{PROFILE.githubUsername}
                    </span>
                  </span>
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.githubUrl, 'github')}
                    aria-label="Copy GitHub URL"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    {copiedKey === 'github' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open GitHub"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {PROFILE.email && (
                <div className="flex items-center justify-between rounded-2xl border border-indigo-200/60 bg-white p-4 dark:border-indigo-400/15 dark:bg-[#0f1229]/70">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block">Email</span>
                      <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                        {PROFILE.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy Email Address"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}

              {PROFILE.phone && (
                <div className="flex items-center justify-between rounded-2xl border border-indigo-200/60 bg-white p-4 dark:border-indigo-400/15 dark:bg-[#0f1229]/70">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block">Phone</span>
                      <span className="font-mono text-xs font-normal text-slate-500 dark:text-slate-400">
                        {PROFILE.phone}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy Phone Number"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-400"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleMessageSubmit}
              className="rounded-2xl border border-indigo-200/60 bg-white p-6 shadow-sm dark:border-indigo-400/15 dark:bg-[#0f1229]/80 sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Quick Message Composer
              </h3>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                {PROFILE.email
                  ? 'Compose a message to open directly in your email client.'
                  : 'Draft an introduction message and copy it in one click to send on LinkedIn.'}
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-indigo-50/40 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-indigo-400/15 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Inkaran, we'd love to chat about an internship opportunity..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-indigo-50/40 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 dark:border-indigo-400/15 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:from-indigo-400 hover:to-violet-400"
                  >
                    {PROFILE.email ? (
                      <>
                        <Send className="h-4 w-4" />
                        Open in Mail App
                      </>
                    ) : copiedKey === 'draft' ? (
                      <>
                        <Check className="h-4 w-4" />
                        Copied Message!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Draft for LinkedIn
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
