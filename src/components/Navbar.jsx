import { useState } from 'react';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About Me', href: '#about' },
  { label: 'My Journey', href: '#journey' },
  { label: 'What I Can Do', href: '#what-i-can-do' },
  { label: 'What I Did', href: '#what-i-did' },
  { label: "Let's Work Together", href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-200/60 bg-[#f8f9ff]/85 backdrop-blur-xl dark:border-indigo-500/15 dark:bg-[#08091a]/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 font-mono text-sm font-semibold text-indigo-600 transition group-hover:bg-indigo-500/20 dark:text-indigo-400">
            {PROFILE.initials}
          </span>
          <span className="font-display">
            {PROFILE.shortName}
            <span className="text-violet-500">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="hidden rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-300 dark:hover:text-indigo-400 sm:inline-flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="hidden rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-300 dark:hover:text-indigo-400 sm:inline-flex"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-indigo-400/15 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-indigo-400/15 dark:text-slate-300 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-indigo-200/60 bg-white px-4 py-4 dark:border-indigo-500/15 dark:bg-[#0f1229] md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-indigo-50 dark:text-slate-200 dark:hover:bg-indigo-500/10"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-slate-200 pt-3 dark:border-indigo-500/15">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
