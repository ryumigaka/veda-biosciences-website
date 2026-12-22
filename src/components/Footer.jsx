import { useEffect, useState } from 'react';
import { Download, MessageCircle, Mail, Phone } from 'lucide-react';
import { CONTACT } from '../data.js';
import { FOOTER } from '../site.js';
import { Logo, Link } from './ui.jsx';
import catalogue from '../assets/veda-catalogue.pdf';

function Clock() {
  const read = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  const [time, setTime] = useState(read);
  useEffect(() => { const id = setInterval(() => setTime(read()), 15000); return () => clearInterval(id); }, []);
  return <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs"><span className="size-1.5 animate-pulse rounded-full bg-leaf" />New Delhi <b>{time}</b> IST</p>;
}

// Giant wordmark filled with a slowly moving "liquid".
function Wordmark() {
  const wave = 'M-300 70 q75 -28 150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 t150 0 V200 H-300 Z';
  return (
    <svg viewBox="0 0 1000 190" aria-hidden="true" className="mt-6 block w-full">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FA62E" /><stop offset="1" stopColor="#173824" /></linearGradient>
        <clipPath id="word"><text x="500" y="178" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" fontFamily="Plus Jakarta Sans Variable, sans-serif" fontWeight="800" fontSize="236">VEDA</text></clipPath>
      </defs>
      <g clipPath="url(#word)">
        <rect width="1000" height="190" fill="#e7eedf" />
        <path d={wave} fill="url(#fill)" opacity=".55" className="animate-[wave_7s_linear_infinite]" transform="translate(0 -12)" />
        <path d={wave} fill="url(#fill)" className="animate-[wave_4.5s_linear_infinite]" />
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mist pt-14 pb-24 sm:pb-8">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="text-sm text-ink/70">
            <Logo />
            <p className="mt-4 max-w-xs">Third-party nutraceutical and functional beverage manufacturer in New Delhi, India.</p>
            <p className="mt-3 max-w-xs text-xs">{CONTACT.address}</p>
            <p className="mt-3"><a href={CONTACT.tel} className="hover:text-olive">{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`} className="break-all hover:text-olive">{CONTACT.email}</a></p>
            <div className="mt-4 flex gap-2">
              {[[MessageCircle, 'WhatsApp', CONTACT.whatsapp], [Phone, 'Call', CONTACT.tel], [Mail, 'Email', `mailto:${CONTACT.email}`]].map(([I, l, h]) => <a key={l} href={h} aria-label={l} target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="grid size-9 place-items-center rounded-full border border-line bg-white transition hover:-translate-y-0.5 hover:bg-night hover:text-white"><I size={16} /></a>)}
            </div>
            <Clock />
          </div>
          {FOOTER.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <p className="kicker mb-4">{title}</p>
              <ul className="space-y-2.5 text-sm text-ink/70">{links.map(([l, to]) => <li key={to}><Link to={to} className="inline-block transition-all hover:translate-x-1 hover:text-olive">{l}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
          <p className="text-sm text-ink/70">Get our company profile and product catalogue.</p>
          <a href={catalogue} download="Veda-Biosciences-Catalogue.pdf" className="btn-primary"><Download size={15} />Download PDF</a>
        </div>
        <ul className="kicker flex flex-wrap gap-x-6 gap-y-2 py-4 text-ink/55"><li>FSSAI 13325998000728</li><li>ISO 9001:2015</li><li>ISO 22000:2018</li><li>EU Halal</li><li>Udyam MSME</li></ul>
        <Wordmark />
        <div className="mt-4 flex flex-wrap justify-between gap-3 text-xs text-ink/55">
          <p>© {new Date().getFullYear()} Veda Biosciences. All rights reserved.</p>
          <p className="flex gap-4"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms and Conditions</Link><Link to="/sitemap">Sitemap</Link></p>
        </div>
      </div>
    </footer>
  );
}
