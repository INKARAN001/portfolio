import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="what-i-did" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="display text-6xl text-bone sm:text-8xl">Selected work</h2>
          <p className="max-w-sm text-lg leading-relaxed text-lichen">
            Full-stack systems I built as part of a team. Open one to see how it works.
          </p>
        </div>
      </div>

      <ul className="mt-14 border-t border-moss-line">
        {PROJECTS.map((project) => {
          const [name, kind] = project.title.split(' — ');
          return (
            <li key={project.id} className="border-b border-moss-line">
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="fill-row group block w-full text-left text-bone"
              >
                <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:py-14">
                  <div className="lg:col-span-6">
                    <span className="text-[15px] text-lichen transition-colors group-hover:text-night/70 group-focus-visible:text-night/70">
                      {kind} &middot; {project.year}
                      {project.role && <> &middot; {project.role}</>}
                    </span>
                    <h3 className="display mt-2 text-5xl sm:text-7xl">{name}</h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-lg leading-relaxed">{project.tagline}</p>
                    <p className="mt-4 text-[15px] text-lichen transition-colors group-hover:text-night/70 group-focus-visible:text-night/70">
                      {project.techStack.slice(0, 5).join(', ')}
                    </p>
                  </div>
                  <div className="hidden justify-end lg:col-span-1 lg:flex">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-90">
                      <Plus className="h-6 w-6" />
                    </span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
