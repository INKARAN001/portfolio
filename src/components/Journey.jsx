import { BookOpen, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { ACADEMIC_CURRICULUM, JOURNEY } from '../data/portfolioData';

export default function Journey() {
  const [selectedYearId, setSelectedYearId] = useState(ACADEMIC_CURRICULUM[0].id);
  const activeYear =
    ACADEMIC_CURRICULUM.find((item) => item.id === selectedYearId) ?? ACADEMIC_CURRICULUM[0];

  return (
    <section id="journey" className="border-t border-indigo-200/60 py-20 dark:border-indigo-400/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            02 / My Journey
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Academic &amp; Engineering Progression
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            From foundational programming and data modeling in Year 1 to enterprise software engineering, databases,
            and industry readiness in Year 3.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {JOURNEY.map((step) => (
            <div
              key={step.role}
              className="flex flex-col justify-between rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/60"
            >
              <div>
                <span className="inline-block rounded-md bg-indigo-50 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {step.period}
                </span>
                <div className="mt-3 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 shrink-0 text-indigo-500" />
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {step.role}
                  </h3>
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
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

        <div className="mt-10 rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/80 sm:p-8">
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
