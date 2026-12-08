import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;
  const [name, kind] = project.title.split(' — ');
  const media = [
    ...(project.tour ? [{ type: 'video', src: project.tour.src, thumb: project.tour.poster, caption: 'Screen tour of the app' }] : []),
    ...(project.gallery ?? []).map((g) => ({ ...g, type: 'image', thumb: g.src })),
  ];
  const current = media[shot];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-night/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
    >
      <div
        data-lenis-prevent
        className="panel-in h-full w-full max-w-3xl overflow-y-auto bg-moss px-6 py-8 sm:px-12 sm:py-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6">
          <p className="text-[15px] text-lichen">
            {kind} &middot; {project.year}
            {project.role && <> &middot; {project.role}</>}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-full border border-moss-line p-2.5 text-bone transition-colors hover:border-turmeric hover:text-turmeric"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 id="project-title" className="display mt-4 text-6xl text-bone sm:text-7xl">
          {name}
        </h3>
        <p className="mt-6 text-lg leading-relaxed text-bone">{project.summary}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <span key={m} className="rounded-full bg-turmeric px-3.5 py-1.5 text-sm font-semibold text-night">
              {m}
            </span>
          ))}
        </div>

        {current && (
          <figure className="mt-10">
            {current.type === 'video' ? (
              <div className="overflow-hidden rounded-2xl border border-moss-line bg-night">
                <video
                  key={current.src}
                  src={current.src}
                  poster={current.thumb}
                  autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
                  muted
                  loop
                  playsInline
                  controls
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            ) : (
              <a
                href={current.src}
                target="_blank"
                rel="noreferrer"
                className="block overflow-hidden rounded-2xl border border-moss-line bg-night"
                aria-label={`Open full-size screenshot: ${current.caption}`}
              >
                <img
                  key={current.src}
                  src={current.src}
                  alt={`${name}: ${current.caption}`}
                  width="1600"
                  height="1000"
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </a>
            )}
            <figcaption className="mt-3 text-[15px] text-lichen">{current.caption}</figcaption>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {media.map((m, i) => (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => setShot(i)}
                  aria-label={m.type === 'video' ? 'Play the screen tour' : `Show screenshot: ${m.caption}`}
                  aria-pressed={i === shot}
                  className={`relative overflow-hidden rounded-lg border-2 transition-colors ${
                    i === shot ? 'border-turmeric' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={m.thumb} alt="" loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
                  {m.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-night/40">
                      <Play className="h-5 w-5 fill-turmeric text-turmeric" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </figure>
        )}

        {project.myPart && (
          <>
            <h4 className="mt-12 text-xl font-semibold text-turmeric">What I did</h4>
            <ul className="mt-4 space-y-4">
              {project.myPart.map((point) => (
                <li key={point} className="border-l-2 border-turmeric pl-4 leading-relaxed text-bone">
                  {point}
                </li>
              ))}
            </ul>
          </>
        )}

        <h4 className="mt-12 text-xl font-semibold text-turmeric">{project.highlightsTitle ?? 'What I did'}</h4>
        <ul className="mt-4 space-y-4">
          {project.highlights.map((point) => (
            <li key={point} className="border-l-2 border-moss-line pl-4 leading-relaxed text-lichen">
              {point.replaceAll('`', '')}
            </li>
          ))}
        </ul>

        <h4 className="mt-12 text-xl font-semibold text-turmeric">Built with</h4>
        <p className="mt-4 leading-relaxed text-bone">{project.techStack.join(', ')}</p>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-flex items-center gap-2 rounded-full bg-turmeric px-6 py-3 font-semibold text-night transition-colors hover:bg-laterite"
        >
          View code on GitHub
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
