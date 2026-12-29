import { useEffect, useRef, useState } from 'react';

// Spinning 3D pack. Three.js is loaded on demand and only animates while on screen.
export default function Viewer({ design, canvasRef, label, fallback, onReady }) {
  const own = useRef(null);
  const canvas = canvasRef ?? own;
  const stage = useRef(null);
  const [state, setState] = useState('loading');

  useEffect(() => {
    let raf, live = true, visible = false, turn = -0.4, speed = 0.006, last = null, observers = [];
    const el = canvas.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    (async () => {
      try {
        const { createStage } = await import('../three/pack.js');
        await Promise.all(['800 40px "Plus Jakarta Sans Variable"', '600 30px "Inter Variable"'].map((f) => document.fonts.load(f)));
        if (!live) return;
        stage.current = createStage(el, { preserve: true });
      } catch { if (live) setState('failed'); return; }
      const size = () => { stage.current.resize(el.clientWidth, el.clientHeight); stage.current.render(turn); };
      observers = [new ResizeObserver(size), new IntersectionObserver(([e]) => { visible = e.isIntersecting; })];
      observers.forEach((o) => o.observe(el));
      const loop = () => {
        if (visible) { if (last === null && !still) turn += speed; stage.current.render(turn); }
        raf = requestAnimationFrame(loop);
      };
      size(); loop(); setState('ready');
    })();
    const down = (e) => { last = e.clientX; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (last !== null) { turn += (e.clientX - last) * 0.012; last = e.clientX; } };
    const up = () => { last = null; };
    const key = (e) => { if (e.key === 'ArrowLeft') turn -= 0.25; if (e.key === 'ArrowRight') turn += 0.25; };
    const events = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['keydown', key]];
    events.forEach(([n, f]) => el.addEventListener(n, f));
    return () => {
      live = false; cancelAnimationFrame(raf); observers.forEach((o) => o.disconnect());
      events.forEach(([n, f]) => el.removeEventListener(n, f));
      stage.current?.destroy(); stage.current = null;
    };
  }, [canvas]);

  useEffect(() => { if (state === 'ready') stage.current.set(design); }, [design, state]);

  useEffect(() => { onReady?.(state === 'ready'); }, [state, onReady]);

  if (state === 'failed') return fallback ? <img src={fallback} alt={label} className="size-full object-contain" /> : null;
  return <canvas ref={canvas} tabIndex={0} role="img" aria-label={`${label}. Drag or use arrow keys to spin.`} className={`size-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${state === 'ready' ? '' : 'opacity-0'}`} />;
}
