import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-indigo-200/60 py-8 dark:border-indigo-400/15">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.
        </p>
        <p className="font-mono text-slate-600 dark:text-slate-300">
          &ldquo;{PROFILE.motto}&rdquo;
        </p>
      </div>
    </footer>
  );
}
