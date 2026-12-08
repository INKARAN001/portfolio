import { Github, Linkedin } from 'lucide-react';
import DataGlobe from './DataGlobe';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const letters = PROFILE.shortName.split('');

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-5 pt-20 sm:px-8 lg:pt-28">
        {/* Globe: top of the page on mobile, right-hand side on desktop */}
        <div className="relative -mx-5 h-[44svh] min-h-[280px] sm:-mx-8 lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-[86%] lg:w-[58%]">
          <DataGlobe className="h-full w-full cursor-crosshair touch-none" />
        </div>

        <div className="fade-in relative z-10 order-3 mt-6 max-w-xl lg:order-none lg:mt-6">
          <p className="flex items-center gap-2.5 text-[15px] text-lichen">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-turmeric opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-turmeric" />
            </span>
            Open to software engineering internships
          </p>
          <p className="mt-4 text-xl font-medium leading-snug text-bone sm:text-[1.75rem] sm:leading-[1.25]">
            Third-year computer science student at SLIIT. I build full-stack web apps with React and Spring Boot,
            and ship them with automated tests and CI/CD.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#what-i-did"
              className="rounded-full bg-turmeric px-6 py-3 font-semibold text-night transition-colors hover:bg-laterite"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-bone/30 px-6 py-3 font-semibold text-bone transition-colors hover:border-turmeric hover:text-turmeric"
            >
              Get in touch
            </a>
            <span className="flex">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-full p-3 text-lichen transition-colors hover:text-turmeric"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full p-3 text-lichen transition-colors hover:text-turmeric"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </span>
          </div>
        </div>

        <h1 className="hero-name display rise pointer-events-none relative z-10 order-2 -mt-[0.18em] overflow-hidden text-bone lg:order-none lg:mt-auto">
          {letters.map((ch, i) => (
            <span key={i} aria-hidden="true" className="prox" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
              {ch}
            </span>
          ))}
          <span className="sr-only">{PROFILE.name}</span>
        </h1>
        <div className="order-4 h-10 lg:h-6" />
      </div>
    </section>
  );
}
