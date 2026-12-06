const STACK = [
  'React',
  'Spring Boot',
  'Java 17',
  'Tailwind CSS',
  'MySQL',
  'MongoDB',
  'Spring Security',
  'ASP.NET Core',
  'PostgreSQL',
  'Kafka',
  'Docker',
  'GitHub Actions',
  'Git & GitHub',
  'Vercel',
  'Python',
  'SQL',
];

export default function StackBand() {
  const row = [...STACK, ...STACK];
  return (
    <div className="overflow-hidden border-y border-night bg-turmeric py-4 text-night" aria-label="Technologies I work with">
      <div className="marquee" aria-hidden="true">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap px-6 text-2xl font-bold tracking-tight sm:text-3xl">
            {item}
            <span className="ml-12 inline-block h-2 w-2 rotate-45 bg-night" />
          </span>
        ))}
      </div>
    </div>
  );
}
