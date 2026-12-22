import { useEffect, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import { NAV, sectionOf } from '../site.js';
import { Logo, Link, Modal } from './ui.jsx';

export default function Header({ path }) {
  const [menu, setMenu] = useState(null);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => { setMenu(null); setDrawer(false); }, [path]);
  const current = sectionOf(path);
  const item = (label) => `flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-mist ${current === label ? 'bg-mist text-olive' : ''}`;

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3" onKeyDown={(e) => e.key === 'Escape' && setMenu(null)}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-line/70 bg-white/92 pr-2.5 pl-6 shadow-lg shadow-night/5 backdrop-blur-md">
        <Link to="/" aria-label="Veda Biosciences home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => n.to ? (
            <Link key={n.label} to={n.to} className={item(n.label)}>{n.label}</Link>
          ) : (
            <div key={n.label} className="relative" onMouseEnter={() => setMenu(n.label)} onMouseLeave={() => setMenu(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}>
              <button aria-expanded={menu === n.label} onClick={() => setMenu(n.label)} onFocus={() => setMenu(n.label)} className={item(n.label)}>{n.label}<ChevronDown size={14} className={`transition ${menu === n.label ? 'rotate-180' : ''}`} /></button>
              {menu === n.label && (
                <div className="absolute top-full left-0 animate-[drop_.2s_ease] pt-3">
                  <ul className="w-60 rounded-2xl border border-line bg-white p-2 shadow-xl">
                    {n.items.map(([l, to]) => <li key={to}><Link to={to} onClick={() => setMenu(null)} className="block rounded-xl px-4 py-2.5 text-sm hover:bg-mist hover:pl-5 hover:text-olive transition-all">{l}</Link></li>)}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden px-5! py-2.5! sm:inline-flex">Contact Us</Link>
          <button onClick={() => setDrawer(true)} aria-label="Open menu" className="rounded-full border border-line p-2.5 lg:hidden"><Menu size={20} /></button>
        </div>
      </div>
      <Modal open={drawer} onClose={() => setDrawer(false)} title="Menu" drawer>
        <nav aria-label="Mobile">
          {NAV.map((n) => n.to ? (
            <Link key={n.label} to={n.to} onClick={() => setDrawer(false)} className="block border-b border-line py-3 font-semibold">{n.label}</Link>
          ) : (
            <details key={n.label} name="drawer" className="border-b border-line">
              <summary className="flex list-none justify-between py-3 font-semibold">{n.label}<ChevronDown size={18} /></summary>
              {n.items.map(([l, to]) => <Link key={to} to={to} onClick={() => setDrawer(false)} className="block py-2 pl-3 text-sm">{l}</Link>)}
            </details>
          ))}
          <Link to="/contact" onClick={() => setDrawer(false)} className="btn-primary mt-6 w-full">Contact Us</Link>
        </nav>
      </Modal>
    </header>
  );
}
