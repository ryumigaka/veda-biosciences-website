import { NAV, CONTACT } from '../data.js';
import { Logo } from './ui.jsx';

export default function Footer() {
  const link = 'text-sm text-white/65 hover:text-white';
  return (
    <footer className="bg-forest pt-16 pb-28 text-white sm:pb-10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 text-sm text-white/65">Your Vision. Our Expertise. Better Health. Together.</p>
          </div>
          <nav aria-label="Footer">
            <p className="label mb-4 text-leaf">Quick links</p>
            <ul className="space-y-2">{NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} className={link}>{l}</a></li>)}</ul>
          </nav>
          <div>
            <p className="label mb-4 text-leaf">Dosage forms</p>
            <ul className="space-y-2">{['Powders', 'RTD Beverages', 'Capsules', 'Gummies', 'Effervescents', 'Softgels', 'Tablets & Sachets'].map((d) => <li key={d}><a href="#dosage" className={link}>{d}</a></li>)}</ul>
          </div>
          <address className="space-y-3 text-sm text-white/65 not-italic">
            <p className="label text-leaf">Contact</p>
            <p>{CONTACT.address}</p>
            <p><a href={CONTACT.tel} className={link}>{CONTACT.phone}</a></p>
            <p><a href={CONTACT.tel2} className={link}>{CONTACT.phone2}</a></p>
            <p><a href={`mailto:${CONTACT.email}`} className={`${link} break-all`}>{CONTACT.email}</a></p>
          </address>
        </div>
        <p className="label mt-12 border-y border-white/10 py-4 text-white/70">FSSAI 13325998000728 &nbsp;|&nbsp; ISO 22000 &nbsp;|&nbsp; ISO 9001 &nbsp;|&nbsp; EU Halal</p>
        <p className="mt-5 text-xs text-white/50">© {new Date().getFullYear()} Veda Biosciences. All rights reserved. · vedabiosciences.com</p>
      </div>
    </footer>
  );
}
