import { ArrowRight, Cpu, Database, Github, Globe, Linkedin, Terminal } from 'lucide-react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolioData';

export default function Hero({ githubStats }) {
  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-65" />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-[34rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[120px] animate-glow" />
      <div className="pointer-events-none absolute top-10 right-1/4 h-64 w-[24rem] rounded-full bg-violet-500/15 blur-[120px] animate-glow" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-700 dark:text-violet-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.availability}
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400 sm:text-base">
              {PROFILE.title} &mdash; <span className="text-slate-500 dark:text-slate-400">{PROFILE.motto}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#what-i-did"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-400 hover:to-violet-400"
              >
                What I Did
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-500/50 hover:text-indigo-600 dark:border-indigo-400/20 dark:bg-white/5 dark:text-slate-100 dark:hover:text-indigo-300"
              >
                Let&apos;s Work Together
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-indigo-400/15 dark:text-slate-300 dark:hover:bg-indigo-500/10"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-indigo-400/15 dark:text-slate-300 dark:hover:bg-indigo-500/10"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-indigo-200/70 bg-white/90 shadow-xl shadow-indigo-500/5 backdrop-blur-md dark:border-indigo-400/20 dark:bg-[#0f1229]/90">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-indigo-400/15">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  ~/inkaran/profile.json
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="relative overflow-hidden rounded-xl border border-indigo-500/30">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-60 w-full object-cover object-[center_40%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08091a]/95 via-[#08091a]/60 to-transparent p-4">
                    <div className="font-display text-lg font-semibold text-white">
                      @{PROFILE.githubUsername}
                    </div>
                    <div className="text-xs text-slate-200">{PROFILE.university}</div>
                    <div className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-indigo-300">
                      <span>{githubStats.public_repos} Public Repos</span>
                      <span>•</span>
                      <span>{githubStats.followers} Followers</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-indigo-50/70 px-3 py-2 dark:bg-indigo-500/10">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Globe className="h-3.5 w-3.5 text-violet-500" />
                      Frontend Dev
                    </span>
                    <span className="text-slate-900 dark:text-white">React 18 / Vite / Tailwind</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-indigo-50/70 px-3 py-2 dark:bg-indigo-500/10">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Terminal className="h-3.5 w-3.5 text-indigo-500" />
                      Backend &amp; APIs
                    </span>
                    <span className="text-slate-900 dark:text-white">Java 17 / Spring Boot / JWT</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-indigo-50/70 px-3 py-2 dark:bg-indigo-500/10">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Database className="h-3.5 w-3.5 text-fuchsia-500" />
                      Data &amp; Databases
                    </span>
                    <span className="text-slate-900 dark:text-white">MySQL / MongoDB / SQL / Python</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-indigo-50/70 px-3 py-2 dark:bg-indigo-500/10">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Cpu className="h-3.5 w-3.5 text-emerald-500" />
                      Target Internships
                    </span>
                    <span className="text-slate-900 dark:text-white">SE / DevOps / QA / BA / Data</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-indigo-200/60 bg-white/85 p-5 transition hover:border-indigo-500/40 dark:border-indigo-400/15 dark:bg-[#0f1229]/70"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {item.label}
              </div>
              <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
