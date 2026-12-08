import { useState } from 'react';
import { ACADEMIC_CURRICULUM, JOURNEY } from '../data/portfolioData';
import ProximityText from './ProximityText';

const stripCodes = (text) => text.replace(/\s*\((IT|SE)\d{4}(\/(IT|SE)\d{4})*\)/g, '');

export default function Journey() {
  const [yearId, setYearId] = useState(ACADEMIC_CURRICULUM[0].id);
  const year = ACADEMIC_CURRICULUM.find((y) => y.id === yearId) ?? ACADEMIC_CURRICULUM[0];
  const modules = year.semesters.flatMap((s) => s.modules.map((m) => ({ ...m, semester: s.name })));

  return (
    <section id="journey" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <h2 className="display text-6xl text-bone sm:text-8xl"><ProximityText text="My journey" /></h2>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-lichen">
        From first programs in year one to enterprise software engineering in year three, at SLIIT&apos;s Faculty of
        Computing.
      </p>

      <ol className="relative mt-16 border-l border-moss-line">
        {JOURNEY.map((step, i) => (
          <li key={step.role} className="relative grid gap-4 pb-14 pl-8 last:pb-0 sm:pl-12 lg:grid-cols-12">
            <span
              className={`absolute -left-[7px] top-3 h-3.5 w-3.5 rounded-full ${
                i === 0 ? 'bg-turmeric ring-4 ring-turmeric/25' : 'border-2 border-lichen bg-night'
              }`}
            />
            <p className="display text-5xl text-turmeric lg:col-span-3 lg:text-6xl">
              {step.period.split(' — ')[0]}
            </p>
            <div className="lg:col-span-8">
              <h3 className="text-2xl font-bold tracking-tight text-bone">{step.role}</h3>
              <p className="mt-1 text-[15px] text-lichen">
                {step.period.includes(' — ') ? `${step.period.split(' — ')[1]}, ` : ''}
                {step.organization.replace(' — ', ', ')}
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-lichen">{stripCodes(step.description)}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-24">
        <div className="flex flex-col justify-between gap-6 border-b border-moss-line pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h3 className="text-3xl font-bold tracking-tight text-bone">Modules I&apos;ve studied</h3>
            <p className="mt-2 leading-relaxed text-lichen">{year.summary}</p>
          </div>
          <div role="tablist" aria-label="Choose a year" className="flex shrink-0 gap-1 rounded-full bg-moss p-1">
            {ACADEMIC_CURRICULUM.map((y) => {
              const active = y.id === year.id;
              return (
                <button
                  key={y.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setYearId(y.id)}
                  className={`rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                    active ? 'bg-turmeric text-night' : 'text-lichen hover:text-bone'
                  }`}
                >
                  {y.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <ul key={year.id} className="grid sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.name + m.semester} className="border-b border-moss-line py-5 pr-6">
              <p className="text-lg font-semibold text-bone">{m.name}</p>
              <p className="mt-1 text-[15px] leading-snug text-lichen">{m.detail ?? m.semester}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
