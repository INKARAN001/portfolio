import { Fragment, useEffect } from 'react';

// Splits text into letters that light up as the cursor comes near them.
// Words stay unbroken so headings still wrap between words, not mid-word.
export default function ProximityText({ text }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, w) => (
        <Fragment key={w}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((ch, i) => (
              <span key={i} className="prox">
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 && ' '}
        </Fragment>
      ))}
    </>
  );
}

// One shared pointer listener drives every `.prox` letter on the page.
export function ProximityController({ radius = 160 }) {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return undefined;

    let x = -9999;
    let y = -9999;
    let raf = 0;
    let lit = new Set();

    const update = () => {
      raf = 0;
      const next = new Set();
      const letters = document.querySelectorAll('.prox');
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        // skip letters far off-screen or far from the pointer
        if (r.bottom < y - radius || r.top > y + radius || r.right < x - radius || r.left > x + radius) continue;
        const dx = r.left + r.width / 2 - x;
        const dy = r.top + r.height / 2 - y;
        const d = Math.hypot(dx, dy);
        const p = Math.exp(-((d / radius) ** 2) * 2.2);
        if (p > 0.02) {
          el.style.setProperty('--p', p.toFixed(3));
          next.add(el);
        }
      }
      for (const el of lit) if (!next.has(el)) el.style.setProperty('--p', '0');
      lit = next;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onLeave = () => {
      x = -9999;
      y = -9999;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', schedule);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [radius]);

  return null;
}
