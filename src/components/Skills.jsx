import { Compass } from 'lucide-react';
import { SKILL_GROUPS, TARGET_ROLES } from '../data/portfolioData';

const ACCENT_CLASSES = {
  cyan: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300',
};

export default function Skills() {
  return (
    <section
      id="what-i-can-do"
      className="border-t border-indigo-200/60 py-20 dark:border-indigo-400/15"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            03 / What I Can Do
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Capabilities, Roles &amp; Technical Stack
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Roles I&apos;m ready to contribute to during a Software Engineering internship, along with the tools and
            frameworks I work with—and the Data Engineering skills I&apos;m actively building.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/60 sm:p-7">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Compass className="h-4 w-4" />
            Internship Roles &amp; Growth Direction
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_ROLES.map((role) => (
              <div
                key={role.title}
                className="rounded-xl border border-slate-200 bg-indigo-50/40 p-4 dark:border-indigo-400/15 dark:bg-[#08091a]/70"
              >
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {role.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {role.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/70"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                    ACCENT_CLASSES[group.accent] ?? ACCENT_CLASSES.cyan
                  }`}
                >
                  {group.skills.length} skills
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-slate-200 bg-indigo-50/40 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-indigo-500/45 hover:text-indigo-600 dark:border-indigo-400/15 dark:bg-[#08091a] dark:text-slate-200 dark:hover:text-indigo-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
