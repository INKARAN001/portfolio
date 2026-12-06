import { Code2, Database, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PILLARS = [
  {
    icon: Code2,
    title: 'Full-Stack Software Engineering',
    description:
      'Building clean, responsive React & Tailwind interfaces backed by Spring Boot 3 REST APIs, JWT security, MySQL, and MongoDB.',
  },
  {
    icon: ShieldCheck,
    title: 'DevOps, QA & Business Analysis',
    description:
      'Applying SDLC & Agile practices, OOAD modeling, role-based access workflows, automated testing, and cloud deployment pipelines.',
  },
  {
    icon: Database,
    title: 'Growing Into Data Engineering',
    description:
      'Leveraging relational & NoSQL data modeling, SQL transactions, Python, and statistics to build toward scalable data pipelines.',
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-indigo-200/60 py-20 dark:border-indigo-400/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            01 / About Me
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Software Engineering at the core, building toward Data Engineering.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            I&apos;m <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE.name}</strong>, a{' '}
            {PROFILE.title.toLowerCase()} at{' '}
            <strong className="font-semibold text-slate-900 dark:text-white">{PROFILE.university}</strong>. I enjoy
            turning real business requirements into reliable full-stack applications—and I&apos;m currently seeking a
            Software Engineering internship across Frontend, Backend, DevOps, QA, or BA while expanding my skills in
            Data Engineering.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-indigo-200/60 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-500/45 dark:border-indigo-400/15 dark:bg-[#0f1229]/70"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
