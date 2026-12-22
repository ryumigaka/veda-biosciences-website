import { useState } from 'react';
import { Menu, Phone, Mail } from 'lucide-react';
import { CONTACT, NAV } from '../data.js';
import { Logo, Link, Modal } from './ui.jsx';

export default function Header({ path }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="bg-deep text-sm text-white">
        <div className="wrap flex justify-between gap-4 py-1.5">
          <span className="hidden sm:block">FSSAI Central Licence 13325998000728</span>
          <span className="flex gap-5">
            <a href={CONTACT.tel} className="flex items-center gap-1.5 hover:underline"><Phone size={14} />{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="hidden items-center gap-1.5 hover:underline md:flex"><Mail size={14} />{CONTACT.email}</a>
          </span>
        </div>
      </div>
      <div className="border-b border-line">
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="Veda Biosciences home"><Logo /></Link>
          <nav aria-label="Main" className="hidden gap-7 text-base font-semibold lg:flex">
            {NAV.map(([label, to]) => (
              <Link key={to} to={to} aria-current={path === to ? 'page' : undefined} className={`border-b-2 py-1 whitespace-nowrap hover:text-olive ${path === to ? 'border-olive text-olive' : 'border-transparent'}`}>{label}</Link>
            ))}
          </nav>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-md border border-line p-2.5 lg:hidden"><Menu size={20} /></button>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu" drawer>
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="border-b border-line py-3.5 font-semibold">{label}</Link>)}
        </nav>
      </Modal>
    </header>
  );
}
