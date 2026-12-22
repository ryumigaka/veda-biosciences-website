import { useEffect, useRef, useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import mark from '../assets/mark.png';
import { href, go } from '../router.js';

export { mark };

export const Logo = () => (
  <span className="flex items-center gap-2.5">
    <img src={mark} alt="" className="h-8 w-auto" />
    <span className="font-display text-[15px] leading-none font-extrabold tracking-wide text-night">VEDA<span className="block text-[9px] tracking-[0.32em] text-olive">BIOSCIENCES</span></span>
  </span>
);

// A real link (works with open-in-new-tab) that navigates without reloading.
export function Link({ to, onClick, ...props }) {
  return (
    <a {...props} href={href(to)} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      onClick?.();
      go(to);
    }} />
  );
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -40px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>;
}

export function CountUp({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => { const k = Math.min((now - start) / 1200, 1); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

export function PageHero({ crumb, title, intro, tabs }) {
  return (
    <>
      <div className="relative overflow-hidden border-b-2 border-olive bg-gradient-to-b from-mist to-white pt-32 pb-10">
        <div className="wrap">
          <p className="kicker text-ink/50"><Link to="/" className="hover:text-olive">Home</Link> / {crumb}</p>
          <h1 className="mt-3 animate-[rise_.7s_ease_both] text-4xl font-extrabold md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl animate-[rise_.7s_.12s_ease_both] text-ink/70">{intro}</p>
        </div>
      </div>
      {tabs && (
        <nav aria-label="On this page" className="wrap pt-4">
          <div className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1.5 shadow-sm">
            {tabs.map(([id, label], i) => (
              <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })} className="shrink-0 rounded-full px-4 py-2 text-xs font-semibold hover:bg-night hover:text-white">
                <span className="mr-2 text-[10px] text-leaf">{String(i + 1).padStart(2, '0')}</span>{label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}

export function Block({ id, num, title, intro, tint, children }) {
  return (
    <section id={id} className={`scroll-mt-28 py-14 md:py-20 ${tint ? 'bg-mist' : ''}`}>
      <div className="wrap">
        {title && (
          <Reveal className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold md:text-3xl">{num && <span className="mr-2 align-middle text-xs font-bold text-leaf">{num}</span>}{title}</h2>
            {intro && <p className="mt-3 leading-relaxed text-ink/70">{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export const Ticks = ({ items }) => (
  <ul className="space-y-3">{items.map((t) => <li key={t} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-olive" />{t}</li>)}</ul>
);

export function Table({ caption, head, rows }) {
  return (
    <Reveal className="overflow-hidden rounded-2xl border border-line bg-white">
      <p className="kicker bg-night px-5 py-3 text-white">{caption}</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-line">{head.map((h) => <th key={h} className="kicker px-5 py-3 text-ink/55">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-line last:border-0 hover:bg-mist">{r.map((c, i) => <td key={i} className={`px-5 py-3.5 align-top ${i ? 'text-ink/70' : 'font-semibold'}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </Reveal>
  );
}

export const Figure = ({ src, caption, className = 'aspect-[4/3]' }) => (
  <Reveal as="figure" className="group relative overflow-hidden rounded-3xl">
    <img src={src} alt={caption} loading="lazy" className={`w-full object-cover transition duration-700 group-hover:scale-105 ${className}`} />
    <figcaption className="kicker absolute bottom-3 left-3 rounded-full bg-night/75 px-3 py-1.5 text-white backdrop-blur">{caption}</figcaption>
  </Reveal>
);

export const ArrowLink = ({ to, children, className = 'text-olive' }) => (
  <Link to={to} className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${className}`}>{children}<ArrowRight size={15} className="transition group-hover:translate-x-1" /></Link>
);

// Native <dialog>: focus trapping and Escape come from the browser.
export function Modal({ open, onClose, title, children, drawer, wide }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className={drawer
        ? 'my-0 mr-0 ml-auto h-dvh max-h-dvh w-[86vw] max-w-sm bg-white p-0 text-ink'
        : `m-auto max-h-[92dvh] w-[94vw] rounded-3xl bg-white p-0 text-ink shadow-2xl ${wide ? 'max-w-3xl' : 'max-w-xl'}`}>
      {open && (
        <div className="p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h3 className="text-xl font-bold">{title}</h3>
            <button onClick={onClose} aria-label="Close" className="rounded-full border border-line p-2 hover:bg-mist"><X size={18} /></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
