import { useState } from 'react';
import { ShieldCheck, BadgeCheck, Award, Globe, Factory, ClipboardCheck, ArrowRight } from 'lucide-react';
import { Section, Modal } from './ui.jsx';
import fssai from '../assets/cert-fssai.jpg';
import iso22000 from '../assets/cert-iso22000.jpg';
import iso9001 from '../assets/cert-iso9001.jpg';
import halal from '../assets/cert-halal.jpg';

const TORIS = 'Toris Management Pvt. Ltd. (IAF & EGAC accredited, CAB #012319A)';
const SCOPE = 'Manufacturer and traders of health supplements and nutraceuticals';

const CERTS = [
  { icon: ShieldCheck, name: 'FSSAI Central License', label: 'License No', no: '13325998000728', by: 'Food Safety and Standards Authority of India, Govt. of India', scope: 'Manufacturer of Food, Health Supplements & Nutraceuticals', issued: '21-11-2025', valid: '20-11-2027', image: fssai, verify: 'https://foscos.fssai.gov.in' },
  { icon: BadgeCheck, name: 'ISO 22000:2018 (FSMS)', label: 'Cert No', no: '0217F279726', by: TORIS, scope: `Food Safety Management System, Category CIV. ${SCOPE}`, issued: '17-02-2026', valid: '16-02-2029', image: iso22000, verify: 'https://www.torismanagement.com' },
  { icon: Award, name: 'ISO 9001:2015 (QMS)', label: 'Cert No', no: '0217Q279626', by: TORIS, scope: `Quality Management System. ${SCOPE}`, issued: '17-02-2026', valid: '16-02-2029', image: iso9001, verify: 'https://www.torismanagement.com' },
  { icon: Globe, name: 'HALAL Certified (EU)', label: 'Cert No', no: 'EU-02-D-01509', by: 'EU Certification Limited, London, UK', scope: 'Contract manufacturer, formulator, supplier and exporter of nutraceuticals, dietary supplements and beverage premixes', issued: '12-11-2026', valid: '11-11-2029', image: halal, verify: 'https://www.eucert.co.uk' },
  { icon: Factory, name: 'UDYAM MSME Registered', label: 'Reg No', no: 'UDYAM-DL-06-0191769', by: 'Ministry of MSME, Govt. of India', scope: 'Registered manufacturing unit (NIC 10799)', issued: '19-01-2026', verify: 'https://udyamregistration.gov.in' },
  { icon: ClipboardCheck, name: 'GMP & Make in India Aligned', scope: 'Strict Good Manufacturing Practices and in-house quality control. This is our operating practice, not a separately numbered certificate.' },
];

export default function Certifications() {
  const [c, setC] = useState(null);
  const rows = c && [['Number', c.no], ['Issued by', c.by], ['Scope', c.scope], ['Issued on', c.issued], ['Valid up to', c.valid]].filter(([, v]) => v);
  return (
    <Section id="certifications" className="bg-white" eyebrow="Accreditations & compliance vault" title="Credentials you can check" intro="Licence and certificate numbers, issuing authorities and validity dates, open for your due diligence.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((x) => (
          <article key={x.name} className="card lift flex flex-col bg-lab!">
            <x.icon className="text-olive" size={30} />
            <h3 className="mt-4 text-lg font-extrabold">{x.name}</h3>
            {x.no && <p className="mt-2 font-mono text-xs break-all">{x.label}: {x.no}</p>}
            <p className="mt-2 mb-5 text-sm text-ink/65">{x.by ?? x.scope}</p>
            <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
              <span className="label text-ink/60">{x.valid ? `Valid upto ${x.valid}` : x.no ? 'Registered' : 'In-house practice'}</span>
              <button onClick={() => setC(x)} className="flex items-center gap-1 text-sm font-bold text-olive hover:underline" aria-label={`View details: ${x.name}`}>View details<ArrowRight size={14} /></button>
            </div>
          </article>
        ))}
      </div>
      <Modal open={!!c} onClose={() => setC(null)} title={c?.name ?? ''}>
        {c && (
          <>
            <dl className="divide-y divide-line text-sm">
              {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5"><dt className="label text-ink/55">{k}</dt><dd className="break-words">{v}</dd></div>)}
            </dl>
            {c.verify && <p className="mt-4 text-sm">Check it with the issuer: <a href={c.verify} target="_blank" rel="noreferrer" className="font-bold break-all text-olive underline">{c.verify.replace('https://', '')}</a></p>}
            {c.image && <img src={c.image} alt={`${c.name} certificate`} className="mt-4 w-full rounded-xl border border-line" />}
          </>
        )}
      </Modal>
    </Section>
  );
}
