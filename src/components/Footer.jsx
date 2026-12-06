import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-turmeric text-night">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <p className="display text-[15vw] lg:text-[11rem]">{PROFILE.motto}</p>
        <div className="flex flex-col justify-between gap-3 border-t border-night/20 py-6 text-[15px] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>
          <a href="#top" className="font-semibold underline-offset-4 hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
