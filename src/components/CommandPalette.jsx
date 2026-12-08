import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, CornerDownLeft, FolderOpen, Hash, Mail, Search } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

const openUrl = (url) => window.open(url, '_blank', 'noopener');

function buildActions() {
  const sections = [
    ['About me', 'about'],
    ['Selected work', 'what-i-did'],
    ['What I can do', 'what-i-can-do'],
    ['Certifications', 'certifications'],
    ['My journey', 'journey'],
    ['Contact', 'contact'],
  ].map(([label, id]) => ({ group: 'Go to', label, icon: Hash, run: () => goTo(id) }));

  const projects = PROJECTS.map((p) => ({
    group: 'Projects',
    label: `Open ${p.title.split(' — ')[0]}`,
    icon: FolderOpen,
    run: () => {
      goTo('what-i-did');
      window.dispatchEvent(new CustomEvent('open-project', { detail: p.id }));
    },
  }));

  const links = [
    {
      group: 'Contact',
      label: 'Copy email address',
      hint: PROFILE.email,
      icon: Copy,
      copy: PROFILE.email,
    },
    { group: 'Contact', label: 'Send me an email', icon: Mail, run: () => (window.location.href = `mailto:${PROFILE.email}`) },
    { group: 'Contact', label: 'Open LinkedIn', icon: ArrowUpRight, run: () => openUrl(PROFILE.linkedinUrl) },
    { group: 'Contact', label: 'Open GitHub', icon: ArrowUpRight, run: () => openUrl(PROFILE.githubUrl) },
  ];

  return [...sections, ...projects, ...links];
}

// Ctrl + K (or Cmd + K) opens a quick menu to jump anywhere or copy contact details.
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);
  const actions = useMemo(buildActions, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.group} ${a.label}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setIndex(0);
    setCopied(false);
    window.__lenis?.stop();
    const t = setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      clearTimeout(t);
      window.__lenis?.start();
    };
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  if (!open) return null;

  const run = async (action) => {
    if (!action) return;
    if (action.copy) {
      try {
        await navigator.clipboard.writeText(action.copy);
        setCopied(true);
        setTimeout(() => setOpen(false), 700);
      } catch {
        setOpen(false);
      }
      return;
    }
    setOpen(false);
    action.run();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[index]);
    }
  };

  let lastGroup = null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-night/70 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick menu"
        className="palette-in w-full max-w-xl overflow-hidden rounded-2xl border border-moss-line bg-moss shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-moss-line px-5">
          <Search className="h-5 w-5 shrink-0 text-lichen" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section, open a project, copy my email…"
            aria-label="Search"
            aria-controls="palette-results"
            aria-activedescendant={results[index] ? `palette-item-${index}` : undefined}
            className="w-full bg-transparent py-4 text-lg text-bone outline-none placeholder:text-lichen"
          />
          <kbd className="rounded-md border border-moss-line px-2 py-0.5 text-xs text-lichen">Esc</kbd>
        </div>

        <ul id="palette-results" role="listbox" data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-center text-lichen">No matches. Try &ldquo;project&rdquo; or &ldquo;email&rdquo;.</li>
          )}
          {results.map((a, i) => {
            const Icon = a.icon;
            const header = a.group !== lastGroup ? a.group : null;
            lastGroup = a.group;
            const selected = i === index;
            return (
              <li key={a.label}>
                {header && <p className="px-3 pb-1 pt-3 text-xs font-semibold text-lichen">{header}</p>}
                <div
                  id={`palette-item-${i}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(a)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ${
                    selected ? 'bg-turmeric text-night' : 'text-bone'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1 font-medium">
                    {a.copy && copied && selected ? 'Copied to clipboard' : a.label}
                  </span>
                  {a.hint && <span className={`truncate text-sm ${selected ? 'text-night/70' : 'text-lichen'}`}>{a.hint}</span>}
                  {selected && <CornerDownLeft className="h-4 w-4 shrink-0" />}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-moss-line px-5 py-3 text-xs text-lichen">
          <span>↑ ↓ to move</span>
          <span>Enter to open</span>
          <span className="ml-auto">Ctrl + K to close</span>
        </div>
      </div>
    </div>
  );
}
