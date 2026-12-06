import { useState } from 'react';
import { BookOpen, Code2, Database, GraduationCap, ShieldCheck } from 'lucide-react';
import { ACADEMIC_CURRICULUM, JOURNEY, PROFILE } from '../data/portfolioData';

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
  const [selectedYearId, setSelectedYearId] = useState(ACADEMIC_CURRICULUM[0].id);
  const activeYear =
    ACADEMIC_CURRICULUM.find((item) => item.id === selectedYearId) ?? ACADEMIC_CURRICULUM[0];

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

        <div id="journey" className="mt-16">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <GraduationCap className="h-4 w-4" />
            Academic &amp; Engineering Journey
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {JOURNEY.map((step) => (
              <div
                key={step.role}
                className="flex flex-col justify-between rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/60"
              >
                <div>
                  <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                    {step.period}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {step.role}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {step.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-indigo-400/15 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/80 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 dark:border-indigo-400/15 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                <BookOpen className="h-4 w-4" />
                Coursework Curriculum
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {activeYear.heading}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{activeYear.summary}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {ACADEMIC_CURRICULUM.map((year) => {
                const isSelected = year.id === activeYear.id;
                return (
                  <button
                    key={year.id}
                    type="button"
                    onClick={() => setSelectedYearId(year.id)}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-500/40 dark:border-indigo-400/15 dark:bg-white/5 dark:text-slate-300'
                    }`}
                  >
                    {year.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-6 grid gap-6 ${
              activeYear.semesters.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {activeYear.semesters.map((semester) => (
              <div key={semester.name}>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {semester.name}
                </h4>
                <div
                  className={`mt-3 grid gap-3 ${
                    activeYear.semesters.length === 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                  }`}
                >
                  {semester.modules.map((mod) => (
                    <div
                      key={mod.code ?? mod.name}
                      className="rounded-xl border border-slate-200 bg-indigo-50/40 p-4 transition hover:border-indigo-500/40 dark:border-indigo-400/15 dark:bg-indigo-500/[0.06]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                          {mod.name}
                        </span>
                        {mod.code && (
                          <span className="shrink-0 rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                            {mod.code}
                          </span>
                        )}
                      </div>
                      {mod.credits && (
                        <div className="mt-1 font-mono text-[11px] text-violet-600 dark:text-violet-400">
                          {mod.credits}
                        </div>
                      )}
                      {mod.detail && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {mod.detail}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
