import { SKILL_GROUPS, TARGET_ROLES } from '../data/portfolioData';
import ProximityText from './ProximityText';

export default function Skills() {
  return (
    <section id="what-i-can-do" className="bg-moss py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="display text-6xl text-bone sm:text-8xl"><ProximityText text="What I can do" /></h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-lichen">
          The roles I&apos;m ready to take on as an intern, and the tools I use to do them.
        </p>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-moss-line sm:grid-cols-2">
          {TARGET_ROLES.map((role) => (
            <div key={role.title} className="bg-moss p-8 transition-colors hover:bg-night sm:p-10">
              <h3 className="text-3xl font-bold tracking-tight text-bone">{role.title}</h3>
              <p className="mt-3 leading-relaxed text-lichen">{role.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="border-b border-turmeric pb-3 text-lg font-semibold text-turmeric">{group.title}</h3>
              <ul className="mt-4 space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-bone">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
