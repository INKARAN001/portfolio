import { useState } from 'react';
import { ArrowUpRight, Compass, FolderGit2, Github, Info } from 'lucide-react';
import { PROJECTS, TARGET_ROLES } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="border-t border-indigo-200/60 py-20 dark:border-indigo-400/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            02 / Selected Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Full-Stack Software Engineering Projects
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            End-to-end web applications built with React, Tailwind CSS, Java, Spring Boot, MySQL, and MongoDB. Click
            any project to inspect its features and architecture.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-indigo-200/60 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-indigo-400/15 dark:bg-[#0f1229]/80 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                    <FolderGit2 className="h-3.5 w-3.5" />
                    {project.language}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.year}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-700 dark:text-violet-300"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-indigo-400/15 dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-indigo-400/15">
                      +{project.techStack.length - 6}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-indigo-400/15">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-violet-500 dark:text-indigo-400"
                >
                  <Info className="h-3.5 w-3.5" />
                  Architecture &amp; Features
                </button>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  View Code
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-indigo-200/60 bg-white p-6 dark:border-indigo-400/15 dark:bg-[#0f1229]/60 sm:p-7">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            <Compass className="h-4 w-4" />
            Internship Roles &amp; Growth Direction
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Actively seeking a Software Engineering internship while building practical foundations for Data Engineering:
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
