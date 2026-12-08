import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ProximityText from './ProximityText';

function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable; the link next to it still works
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="rounded-full border border-moss-line p-2.5 text-lichen transition-colors hover:border-turmeric hover:text-turmeric"
    >
      {copied ? <Check className="h-4 w-4 text-turmeric" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

const CHANNELS = [
  { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}`, copy: PROFILE.phone },
  { label: 'LinkedIn', value: 'in/inkaran-kanagalingam', href: PROFILE.linkedinUrl, copy: PROFILE.linkedinUrl, external: true },
  { label: 'GitHub', value: PROFILE.githubUsername, href: PROFILE.githubUrl, copy: PROFILE.githubUrl, external: true },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const send = (event) => {
    event.preventDefault();
    const body = `Hi Inkaran,\n\n${message || 'I came across your portfolio and would like to talk.'}\n\nBest,\n${name || ''}`;
    const subject = `Internship opportunity${name ? ` from ${name}` : ''}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="border-t border-moss-line py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="display text-[17vw] text-bone lg:text-[12rem]"><ProximityText text="Let’s work together" /></h2>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-lg text-lg leading-relaxed text-lichen">
              Hiring an intern for frontend, backend, DevOps, QA or business analysis? Email is the fastest way to
              reach me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[5.4vw] font-bold tracking-tight text-turmeric sm:text-3xl lg:text-4xl underline decoration-2 underline-offset-8 transition-colors hover:text-laterite sm:text-4xl"
              >
                {PROFILE.email}
              </a>
              <CopyButton text={PROFILE.email} label="email address" />
            </div>

            <ul className="mt-12 border-t border-moss-line">
              {CHANNELS.map((c) => (
                <li key={c.label} className="flex items-center justify-between gap-4 border-b border-moss-line py-5">
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noreferrer' : undefined}
                    className="group flex flex-1 items-baseline gap-6"
                  >
                    <span className="w-20 shrink-0 text-[15px] text-lichen sm:w-24">{c.label}</span>
                    <span className="text-lg font-semibold text-bone transition-colors group-hover:text-turmeric sm:text-xl">
                      {c.value}
                    </span>
                    {c.external && (
                      <ArrowUpRight className="h-5 w-5 self-center text-lichen transition-colors group-hover:text-turmeric" />
                    )}
                  </a>
                  <CopyButton text={c.copy} label={c.label} />
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={send} className="rounded-[2rem] bg-moss p-8 sm:p-10 lg:col-span-5">
            <h3 className="text-2xl font-bold tracking-tight text-bone">Send me a message</h3>
            <p className="mt-2 text-[15px] text-lichen">This opens your email app with the message ready to send.</p>

            <label htmlFor="contact-name" className="mt-8 block text-[15px] text-lichen">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="mt-2 w-full border-b border-moss-line bg-transparent py-2 text-lg text-bone outline-none transition-colors focus:border-turmeric"
            />

            <label htmlFor="contact-message" className="mt-8 block text-[15px] text-lichen">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full resize-none border-b border-moss-line bg-transparent py-2 text-lg text-bone outline-none transition-colors focus:border-turmeric"
            />

            <button
              type="submit"
              className="mt-10 w-full rounded-full bg-turmeric px-6 py-3.5 font-semibold text-night transition-colors hover:bg-laterite"
            >
              Open in email app
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
