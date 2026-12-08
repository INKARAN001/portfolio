import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import ProximityText from './ProximityText';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function playTour(row, play) {
  const video = row.querySelector('video.tour-hover');
  if (!video) return;
  if (play && !reduceMotion()) {
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onOpen = (e) => {
      const p = PROJECTS.find((x) => x.id === e.detail);
      if (p) setTimeout(() => setSelected(p), 650);
    };
    window.addEventListener('open-project', onOpen);
    return () => window.removeEventListener('open-project', onOpen);
  }, []);

  return (
    <section id="what-i-did" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="display text-6xl text-bone sm:text-8xl"><ProximityText text="Selected work" /></h2>
          <p className="max-w-sm text-lg leading-relaxed text-lichen">
            Full-stack systems I built as part of a team. Open one to see more screenshots.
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
                onMouseEnter={(e) => playTour(e.currentTarget, true)}
                onMouseLeave={(e) => playTour(e.currentTarget, false)}
                className="fill-row group block w-full text-left text-bone"
              >
                <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-14">
                  <div className="lg:col-span-5">
                    <span className="text-[15px] text-lichen transition-colors group-hover:text-night/70 group-focus-visible:text-night/70">
                      {kind} &middot; {project.year}
                      {project.role && <> &middot; {project.role}</>}
                    </span>
                    <h3 className="display mt-2 text-5xl sm:text-7xl">{name}</h3>
                    <p className="mt-5 text-lg leading-relaxed">{project.tagline}</p>
                    <p className="mt-4 text-[15px] text-lichen transition-colors group-hover:text-night/70 group-focus-visible:text-night/70">
                      {project.techStack.slice(0, 5).join(', ')}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-3 font-semibold">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-90">
                        <Plus className="h-5 w-5" />
                      </span>
                      See screenshots and details
                    </span>
                  </div>
                  {project.gallery?.[0] && (
                    <div className="lg:col-span-7">
                      <div className="relative overflow-hidden rounded-2xl border border-moss-line bg-moss shadow-2xl shadow-black/40 transition-colors group-hover:border-night/20">
                        <img
                          src={project.gallery[0].src}
                          alt={`${name}: ${project.gallery[0].caption}`}
                          width="1600"
                          height="1000"
                          loading="lazy"
                          className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        {project.tour && (
                          <video
                            src={project.tour.src}
                            muted
                            loop
                            playsInline
                            preload="none"
                            aria-hidden="true"
                            className="tour-hover absolute inset-0 hidden h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:block"
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <ProjectModal key={selected?.id ?? 'none'} project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
