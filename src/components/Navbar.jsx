import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#what-i-did' },
  { label: 'Skills', href: '#what-i-can-do' },
  { label: 'Journey', href: '#journey' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? 'bg-night/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="text-lg font-bold tracking-tight text-bone">
          {PROFILE.shortName}
          <span className="text-turmeric">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-lichen transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            className="flex items-center gap-2 rounded-full border border-moss-line px-3 py-1.5 text-[13px] text-lichen transition-colors hover:border-turmeric hover:text-bone"
            aria-label="Open quick menu (Ctrl + K)"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="font-sans">Ctrl K</kbd>
          </button>
          <a
            href="#contact"
            className="rounded-full bg-turmeric px-5 py-2 text-[15px] font-semibold text-night transition-colors hover:bg-laterite"
          >
            Hire me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="rounded-full p-2 text-bone md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-moss-line px-5 pb-8 pt-4 md:hidden">
          {[...NAV_LINKS, { label: 'Contact', href: '#contact' }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="display block py-2 text-5xl text-bone"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
