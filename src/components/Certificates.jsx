import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Modal, Reveal } from './ui.jsx';

const files = import.meta.glob('../assets/certs/*.jpg', { eager: true, query: '?url', import: 'default' });
const img = (n) => files[`../assets/certs/${n}.jpg`];
const TORIS = 'Toris Management Pvt. Ltd. (IAF & EGAC accredited, CAB #012319A)';
const SCOPE = 'Manufacturer and traders of health supplements and nutraceuticals';

export const CERTS = [
  { id: 'fssai', name: 'FSSAI Central License', no: '13325998000728', by: 'Food Safety and Standards Authority of India', scope: 'Manufacturer of Food, Health Supplements & Nutraceuticals', valid: '20-11-2027', verify: 'https://foscos.fssai.gov.in', note: 'Page 1 (Form C) of the licence.' },
  { id: 'iso22000', name: 'ISO 22000:2018', no: '0217F279726', by: TORIS, scope: `Food Safety Management System, Category CIV. ${SCOPE}`, valid: '16-02-2029', verify: 'https://www.torismanagement.com' },
  { id: 'iso9001', name: 'ISO 9001:2015', no: '0217Q279626', by: TORIS, scope: `Quality Management System. ${SCOPE}`, valid: '16-02-2029', verify: 'https://www.torismanagement.com' },
  { id: 'halal', name: 'Halal (EU)', no: 'EU-02-D-01509', by: 'EU Certification Limited, London, UK', scope: 'Contract manufacturer, formulator, supplier and exporter of nutraceuticals, dietary supplements and beverage premixes', valid: '11-11-2029', verify: 'https://www.eucert.co.uk' },
  { id: 'udyam', name: 'Udyam MSME Registration', no: 'UDYAM-DL-06-0191769', by: 'Ministry of MSME, Government of India', scope: 'Registered manufacturing unit (NIC 10799)', verify: 'https://udyamregistration.gov.in', note: 'Personal contact details are blacked out.' },
  { id: 'quality-policy', name: 'Quality Policy', by: 'Veda Biosciences', scope: 'Our signed-off commitment to quality, food safety and compliance' },
];

export default function Certificates() {
  const [c, setC] = useState(null);
  return (
    <>
      <ul className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((x, i) => (
          <Reveal as="li" key={x.id} delay={(i % 3) * 90}>
            <button onClick={() => setC(x)} aria-label={`View ${x.name}`} className="group block w-full text-left">
              {/* Frame: moulding, gold fillet, white mount */}
              <span className="block rounded-md bg-gradient-to-br from-[#3b4a30] via-night to-[#2c3a24] p-3 shadow-2xl shadow-night/25 transition duration-500 group-hover:-translate-y-2 group-hover:rotate-[0.4deg]">
                <span className="block border-2 border-[#c9a95c] bg-white p-3 shadow-inner">
                  <span className="relative block aspect-[1/1.414]">
                    <img src={img(x.id)} alt={`${x.name} certificate`} loading="lazy" className="size-full object-contain" />
                    <span className="absolute inset-0 grid place-items-center bg-night/0 opacity-0 transition group-hover:bg-night/35 group-hover:opacity-100 group-focus-visible:opacity-100"><Maximize2 className="text-white" /></span>
                  </span>
                </span>
              </span>
              <span className="mt-4 block text-center">
                <span className="block font-display font-bold">{x.name}</span>
                {x.no && <span className="block text-xs break-all text-ink/60">{x.no}</span>}
                {x.valid && <span className="kicker mt-1 block text-olive">Valid up to {x.valid}</span>}
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
      <Modal open={!!c} onClose={() => setC(null)} title={c?.name ?? ''} wide>
        {c && (
          <>
            <dl className="mb-4 divide-y divide-line text-sm">
              {[['Number', c.no], ['Issued by', c.by], ['Scope', c.scope], ['Valid up to', c.valid], ['Note', c.note]].filter(([, v]) => v).map(([k, v]) => <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2"><dt className="text-ink/55">{k}</dt><dd className="break-words">{v}</dd></div>)}
            </dl>
            {c.verify && <p className="mb-4 text-sm">Check it with the issuer: <a href={c.verify} target="_blank" rel="noreferrer" className="font-semibold break-all text-olive underline">{c.verify.replace('https://', '')}</a></p>}
            <img src={img(c.id)} alt={`${c.name} certificate, full page`} className="w-full border border-line" />
          </>
        )}
      </Modal>
    </>
  );
}
