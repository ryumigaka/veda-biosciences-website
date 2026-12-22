import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import mark from '../assets/mark.png';

export const Logo = ({ light }) => (
  <span className="flex items-center gap-2.5">
    <img src={mark} alt="" className="h-9 w-auto" />
    <span className={`text-[15px] font-extrabold tracking-[0.06em] whitespace-nowrap ${light ? 'text-white' : 'text-olive'}`}>VEDA BIOSCIENCES</span>
  </span>
);
export { mark };

export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView();

export function Section({ id, eyebrow, title, intro, children, className = '', dark }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {title && (
          <header className="mb-12 max-w-2xl">
            <p className={`label mb-3 ${dark ? 'text-leaf' : 'text-olive'}`}>{eyebrow}</p>
            <h2 className={`text-3xl font-extrabold md:text-[2.6rem] md:leading-[1.12] ${dark ? 'text-white' : ''}`}>{title}</h2>
            {intro && <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-white/70' : 'text-ink/70'}`}>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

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
        : 'm-auto max-h-[90dvh] w-[92vw] max-w-xl rounded-3xl bg-white p-0 text-ink shadow-2xl'}
    >
      {open && (
        <div className="p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h3 className="text-xl font-extrabold">{title}</h3>
            <button onClick={onClose} aria-label="Close" className="rounded-full border border-line p-2 hover:bg-lab"><X size={18} /></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
