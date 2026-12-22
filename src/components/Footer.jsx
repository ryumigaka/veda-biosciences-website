import { NAV, CONTACT } from '../data.js';
import { Link } from './ui.jsx';

export default function Footer() {
  const link = 'text-white/80 hover:text-white hover:underline';
  return (
    <footer className="bg-deep pt-14 pb-28 text-[15px] text-white sm:pb-8">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl">Veda Biosciences</p>
            <p className="mt-3 max-w-xs text-white/75">Third-party nutraceutical and functional beverage manufacturing. Your Vision. Our Expertise. Better Health. Together.</p>
          </div>
          <nav aria-label="Footer">
            <p className="mb-3 font-semibold">Pages</p>
            <ul className="space-y-1.5">{NAV.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul>
          </nav>
          <address className="space-y-2 not-italic">
            <p className="mb-3 font-semibold">Contact</p>
            <p className="text-white/75">{CONTACT.address}</p>
            <p><a href={CONTACT.tel} className={link}>{CONTACT.phone}</a></p>
            <p><a href={`mailto:${CONTACT.email}`} className={`${link} break-all`}>{CONTACT.email}</a></p>
          </address>
        </div>
        <p className="mt-10 border-t border-white/15 pt-5 text-sm text-white/65">© {new Date().getFullYear()} Veda Biosciences · FSSAI 13325998000728 · ISO 22000:2018 · ISO 9001:2015 · EU Halal</p>
      </div>
    </footer>
  );
}
