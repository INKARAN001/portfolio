import { useEffect, useRef } from 'react';

// Interactive 3D particle globe drawn on a 2D canvas (no 3D library needed).
// Points sit on a Fibonacci sphere, assemble from a scattered state on load,
// rotate slowly, tilt toward the pointer and get pushed away where it touches.
export default function DataGlobe({ className = '', broken = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let radius = 0;
    let frame = 0;
    let rafId = 0;
    let visible = true;

    const pointer = { x: -9999, y: -9999, tx: 0, ty: 0, active: false };
    const tilt = { x: 0, y: 0 };
    let burst = 0;

    const count = window.innerWidth < 768 ? 850 : 1500;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        // scattered start position for the load-in assembly
        sx: (Math.random() - 0.5) * 6,
        sy: (Math.random() - 0.5) * 6,
        sz: (Math.random() - 0.5) * 6,
        ox: 0,
        oy: 0,
        accent: Math.random() < 0.12,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * 0.4;
    };

    const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

    const draw = () => {
      frame += 1;
      const assemble = broken
        ? 0.2 + 0.07 * Math.sin(frame * 0.015)
        : reduceMotion
          ? 1
          : ease((frame - 10) / 110);
      const spin = reduceMotion ? 0.6 : frame * 0.0022;

      tilt.x += (pointer.ty * 0.5 - tilt.x) * 0.04;
      tilt.y += (pointer.tx * 0.7 - tilt.y) * 0.04;
      burst *= 0.94;

      const ay = spin + tilt.y;
      const ax = -0.35 + tilt.x;
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const cxs = width / 2;
      const cys = height / 2;
      const scale = radius * (1 + burst * 0.5);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        const bx = p.sx + (p.x - p.sx) * assemble;
        const by = p.sy + (p.y - p.sy) * assemble;
        const bz = p.sz + (p.z - p.sz) * assemble;

        // rotate around Y, then X
        const x1 = bx * cy - bz * sy;
        const z1 = bx * sy + bz * cy;
        const y2 = by * cx - z1 * sx;
        const z2 = by * sx + z1 * cx;

        const persp = 2.6 / (2.6 + z2);
        let px = cxs + x1 * scale * persp;
        let py = cys + y2 * scale * persp;

        // pointer repulsion with spring back
        const dx = px + p.ox - pointer.x;
        const dy = py + p.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        const reach = 90;
        if (pointer.active && dist < reach && dist > 0.01) {
          const force = (1 - dist / reach) * 14;
          p.ox += (dx / dist) * force;
          p.oy += (dy / dist) * force;
        }
        p.ox *= 0.9;
        p.oy *= 0.9;
        px += p.ox;
        py += p.oy;

        const depth = (z2 + 1) / 2; // 0 = front, 1 = back
        const alpha = 0.22 + (1 - depth) * 0.78;
        const size = (p.accent ? 2.6 : 1.7) * persp;

        ctx.fillStyle = p.accent
          ? `rgba(217, 255, 54, ${alpha})`
          : `rgba(214, 210, 203, ${alpha * 0.85})`;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }

      if (visible && !reduceMotion) rafId = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.tx = (pointer.x / rect.width - 0.5) * 2;
      pointer.ty = (pointer.y / rect.height - 0.5) * 2;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.tx = 0;
      pointer.ty = 0;
    };
    const onDown = (event) => {
      onMove(event);
      burst = 1;
    };

    resize();
    draw();

    const observer = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible && !reduceMotion) rafId = requestAnimationFrame(draw);
    });
    observer.observe(canvas);

    const sizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw();
    });
    sizeObserver.observe(canvas);
    window.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      sizeObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [broken]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
