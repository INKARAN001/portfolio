import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, SKILL_GROUPS, TARGET_ROLES } from '../data/portfolioData';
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

        <div id="certifications" className="mt-24">
          <h3 className="text-3xl font-bold tracking-tight text-bone">Certifications</h3>
          <ul className="mt-8 border-t border-moss-line">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.name}
                className="grid items-baseline gap-1 border-b border-moss-line py-5 sm:grid-cols-[1fr_auto] sm:gap-8"
              >
                <div>
                  <p className="text-xl font-semibold text-bone">{cert.name}</p>
                  <p className="mt-1 text-[15px] text-lichen">{cert.issuer}</p>
                </div>
                <div className="flex items-center gap-5 text-[15px]">
                  <span className="text-lichen">{cert.date}</span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-turmeric hover:text-laterite"
                    >
                      Verify <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
