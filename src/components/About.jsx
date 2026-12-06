import { useRef } from 'react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolioData';

const PILLARS = [
  {
    title: 'Full-stack software engineering',
    description:
      'Clean, responsive React and Tailwind interfaces backed by Spring Boot REST APIs, JWT security, MySQL and MongoDB.',
  },
  {
    title: 'DevOps, QA and business analysis',
    description:
      'SDLC and Agile practice, OOAD modelling, role-based access workflows, testing, and deploying to Render and Vercel.',
  },
  {
    title: 'Growing into data engineering',
    description:
      'Relational and NoSQL data modelling, SQL, Python and statistics, building toward reliable data pipelines.',
  },
];

function TiltPortrait() {
  const ref = useRef(null);

  const onMove = (event) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative">
      <div
        ref={ref}
        className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-moss transition-transform duration-300 ease-out will-change-transform"
      >
        <img
          src={PROFILE.avatarUrl}
          alt={`Portrait of ${PROFILE.name}`}
          className="h-full w-full scale-[1.55] object-cover"
          style={{ transformOrigin: '44% 44%' }}
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="display text-6xl text-bone sm:text-8xl">About me</h2>
          <p className="mt-10 max-w-2xl text-2xl leading-snug text-bone sm:text-3xl">
            I turn real business requirements into full-stack applications that work end to end, from the database
            schema to the last button on the screen.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-lichen">
            I&apos;m in my third year of the BSc (Hons) in Computer Science at SLIIT. I&apos;m looking for a software
            engineering internship in frontend, backend, DevOps, QA or business analysis, and I spend my spare time
            learning data engineering.
          </p>

          <ul className="mt-14 divide-y divide-moss-line border-y border-moss-line">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                <h3 className="text-xl font-semibold text-turmeric">{pillar.title}</h3>
                <p className="leading-relaxed text-lichen">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:pt-4">
          <div className="mx-auto max-w-sm lg:max-w-none">
            <TiltPortrait />
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-lichen">{item.label}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight text-bone">{item.value}</dd>
                <dd className="mt-1 text-sm leading-snug text-lichen">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
