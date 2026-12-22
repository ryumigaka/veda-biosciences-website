import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import mark from '../assets/mark.png';
import { href, go } from '../router.js';
import { photo } from '../photos.js';
import Art from './Art.jsx';

export { mark };

export const Logo = () => (
  <span className="flex items-center gap-2.5">
    <img src={mark} alt="" className="h-10 w-auto" />
    <span className="font-serif text-lg font-semibold tracking-wide whitespace-nowrap text-olive">VEDA BIOSCIENCES</span>
  </span>
);

// A real link (works with open-in-new-tab) that navigates without reloading.
export function Link({ to, onClick, ...props }) {
  return (
    <a
      {...props}
      href={href(to)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onClick?.();
        go(to);
      }}
    />
  );
}

export function Heading({ title, intro, center }) {
  return (
    <header className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
      <span className={`mt-4 block h-0.5 w-14 bg-leaf ${center ? 'mx-auto' : ''}`} />
      {intro && <p className="mt-4 leading-relaxed text-ink/75">{intro}</p>}
    </header>
  );
}

export const Section = ({ tint, children }) => (
  <section className={`py-16 md:py-20 ${tint ? 'bg-mist' : ''}`}><div className="wrap">{children}</div></section>
);

export function PageTitle({ title, text }) {
  return (
    <div className="border-b border-line bg-mist py-14">
      <div className="wrap">
        <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/75">{text}</p>
      </div>
    </div>
  );
}

// Shows the real photograph when one has been added, otherwise an illustration.
export function Picture({ name, kind, alt, className = '' }) {
  const src = photo(name);
  return src
    ? <img src={src} alt={alt} className={`w-full object-cover ${className}`} />
    : <div className={`grid w-full place-items-center overflow-hidden bg-[#e9efe2] ${className}`}><Art kind={kind} label={`Illustration: ${alt}`} /></div>;
}

export const Gallery = ({ items }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(({ src, caption }) => (
      <li key={caption}>
        <figure>
          <img src={src} alt={`${caption} at Veda Biosciences`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          <figcaption className="mt-2 text-[15px] text-ink/70">{caption}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
);

// Native <dialog>: focus trapping and Escape come from the browser.
export function Modal({ open, onClose, title, children, drawer }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={drawer
        ? 'my-0 mr-0 ml-auto h-dvh max-h-dvh w-[86vw] max-w-sm bg-white p-0 text-ink'
        : 'm-auto max-h-[90dvh] w-[92vw] max-w-xl rounded-lg bg-white p-0 text-ink shadow-2xl'}
    >
      {open && (
        <div className="p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold">{title}</h3>
            <button onClick={onClose} aria-label="Close" className="rounded-md border border-line p-2 hover:bg-mist"><X size={18} /></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
