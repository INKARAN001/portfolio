import { useCallback, useEffect, useRef, useState } from 'react';
import { KEYBOARD_ROWS } from '../data/portfolioData';

const ALL_KEYS = KEYBOARD_ROWS.flat();
const BY_KEY = Object.fromEntries(ALL_KEYS.map((k) => [k.key, k]));

// A tilted 3D keyboard where every keycap is a skill. Keycaps press down on
// hover/click and when the matching key is pressed on a real keyboard.
export default function SkillKeyboard() {
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const touched = useRef(false);
  const [active, setActive] = useState(ALL_KEYS[2]);
  const [down, setDown] = useState(() => new Set());

  const press = useCallback((k) => {
    setActive(k);
    setDown((prev) => new Set(prev).add(k.key));
  }, []);
  const release = useCallback((k) => {
    setDown((prev) => {
      const next = new Set(prev);
      next.delete(k.key);
      return next;
    });
  }, []);
  const interact = () => {
    touched.current = true;
  };

  // Real keyboard: only while the keyboard is on screen and nobody is typing in a field
  useEffect(() => {
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    }, { threshold: 0.4 });
    if (sectionRef.current) io.observe(sectionRef.current);

    const typing = (t) => t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    const onDown = (e) => {
      if (!visible || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
      const k = BY_KEY[e.key.toLowerCase()];
      if (!k) return;
      if (k.key === ' ') e.preventDefault();
      touched.current = true;
      press(k);
    };
    const onUp = (e) => {
      const k = BY_KEY[e.key.toLowerCase()];
      if (k) release(k);
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      io.disconnect();
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [press, release]);

  // Until someone interacts, the keyboard "types" by itself to show it is alive
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let i = 2;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (sectionRef.current) io.observe(sectionRef.current);
    const timer = setInterval(() => {
      if (touched.current || !visible) return;
      i = (i + 5) % ALL_KEYS.length;
      const k = ALL_KEYS[i];
      press(k);
      setTimeout(() => release(k), 220);
    }, 1700);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, [press, release]);

  // Board tilts toward the pointer
  const onTilt = (e) => {
    const el = boardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.parentElement.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--tilt-x', `${-y * 8}deg`);
    el.style.setProperty('--tilt-y', `${x * 10}deg`);
  };
  const resetTilt = () => {
    boardRef.current?.style.setProperty('--tilt-x', '0deg');
    boardRef.current?.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div ref={sectionRef} className="grid items-center gap-12 lg:grid-cols-12">
      <div className="kb-scene lg:col-span-7" onPointerMove={onTilt} onPointerLeave={resetTilt}>
        <div ref={boardRef} className="kb-board" onPointerDown={interact}>
          {KEYBOARD_ROWS.map((row, r) => (
            <div key={r} className="kb-row">
              {row.map((k) => {
                const isActive = active?.key === k.key;
                const isDown = down.has(k.key);
                return (
                  <button
                    key={k.key}
                    type="button"
                    className={`keycap ${k.wide ? 'keycap-wide' : ''} ${isActive ? 'is-active' : ''} ${isDown ? 'is-down' : ''}`}
                    aria-label={k.name}
                    aria-pressed={isActive}
                    onPointerEnter={() => {
                      interact();
                      setActive(k);
                    }}
                    onPointerDown={() => press(k)}
                    onPointerUp={() => release(k)}
                    onPointerLeave={() => release(k)}
                    onFocus={() => setActive(k)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') press(k);
                    }}
                    onKeyUp={(e) => {
                      if (e.key === 'Enter') release(k);
                    }}
                  >
                    <span className="keycap-letter" aria-hidden="true">
                      {k.key === ' ' ? 'space' : k.key.toUpperCase()}
                    </span>
                    <span className="keycap-label">{k.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5" aria-live="polite">
        <p className="text-[15px] text-lichen">
          <span className="[@media(hover:hover)]:hidden">Tap a key to see how I used it</span>
          <span className="hidden [@media(hover:hover)]:inline">Hover a key, or type on your keyboard</span>
        </p>
        <h3 key={active.key} className="display kb-title mt-3 text-6xl text-turmeric sm:text-7xl">
          {active.name}
        </h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-bone">{active.detail}</p>
      </div>
    </div>
  );
}
