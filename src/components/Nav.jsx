import { useState } from 'react';
import { Menu, Download } from 'lucide-react';
import { NAV } from '../data.js';
import { Logo, Modal, scrollToId } from './ui.jsx';

export default function Nav({ onCatalogue }) {
  const [open, setOpen] = useState(false);
  // Close the drawer first so the body is scrollable again before jumping.
  const go = (id) => { setOpen(false); setTimeout(() => scrollToId(id), 30); };
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <a href="#top" aria-label="Veda Biosciences home"><Logo /></a>
        <nav aria-label="Main" className="hidden gap-5 text-[13px] font-semibold whitespace-nowrap text-ink/70 xl:flex">
          {NAV.map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-olive">{label}</a>)}
        </nav>
        <div className="hidden gap-2 md:flex">
          <button onClick={onCatalogue} className="btn-outline px-4! py-2.5!"><Download size={15} /><span><span className="xl:hidden 2xl:inline">Download </span>Catalogue</span></button>
          <button onClick={() => scrollToId('contact')} className="btn-primary px-4! py-2.5!">Request a Quote</button>
        </div>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-full border border-line p-2.5 xl:hidden"><Menu size={20} /></button>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu" drawer>
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map(([label, id]) => <button key={id} onClick={() => go(id)} className="border-b border-line py-3.5 text-left font-semibold">{label}</button>)}
        </nav>
        <div className="mt-6 grid gap-3">
          <button onClick={() => go('contact')} className="btn-primary">Request a Quote</button>
          <button onClick={() => { setOpen(false); onCatalogue(); }} className="btn-outline">Download Catalogue</button>
        </div>
      </Modal>
    </header>
  );
}
