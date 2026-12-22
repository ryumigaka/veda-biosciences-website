import { useState } from 'react';
import { MapPin, Phone, Mail, Upload, X, MessageCircle, Send, Copy, Navigation } from 'lucide-react';
import { CONTACT, PRODUCTS } from '../data.js';
import { Section, Modal } from './ui.jsx';

const PILLS = ['Powder', 'Liquid / RTD', 'Capsules', 'Gummies', 'Effervescent', 'Softgels', 'Tablets', 'Sachets', 'Custom R&D'];
const COUNTRIES = ['India', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Singapore', 'Malaysia', 'Nepal', 'Bangladesh', 'Sri Lanka', 'South Africa', 'Other'];
const STAGES = ['New Startup', 'Existing Brand', 'Custom R&D', 'Export'];

const Field = ({ label, ...props }) => (
  <label className="block text-sm font-bold">{label}{props.required && ' *'}
    <input {...props} className="field mt-1.5 font-normal" />
  </label>
);

export default function Contact({ product, setProduct, forms, setForms }) {
  const [files, setFiles] = useState([]);
  const [over, setOver] = useState(false);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const addFiles = (list) => setFiles((f) => [...f, ...[...list].filter((x) => /\.(pdf|xlsx?|csv)$/i.test(x.name)).map((x) => x.name)]);
  const toggle = (p) => setForms((f) => (f.includes(p) ? f.filter((x) => x !== p) : [...f, p]));

  // There is no server behind this form: it prepares a message the visitor sends themselves.
  const submit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    setCopied(false);
    setMessage([
      'New manufacturing enquiry for Veda Biosciences',
      `Name: ${d.name}`, `Company: ${d.company}`, `Email: ${d.email}`, `Phone: ${d.phone}`, `Country: ${d.country}`,
      `Project stage: ${d.stage}`,
      `Dosage forms: ${forms.join(', ') || 'Not specified'}`,
      `Product of interest: ${product || 'Not specified'}`,
      files.length ? `Files to attach: ${files.join(', ')}` : '',
      d.notes ? `Notes: ${d.notes}` : '',
    ].filter(Boolean).join('\n'));
  };

  return (
    <Section id="contact" eyebrow="Request a quote" title="Let’s build your brand together" intro="Tell us what you want to make. We will come back to you on formulation, MOQ, pricing and packaging.">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <div className="min-w-0 space-y-4">
          {[[MapPin, 'Factory', CONTACT.address, CONTACT.map], [Phone, 'Phone / WhatsApp', CONTACT.phone, CONTACT.tel], [Phone, 'Alternate phone', CONTACT.phone2, CONTACT.tel2], [Mail, 'Email', CONTACT.email, `mailto:${CONTACT.email}`]].map(([Icon, t, v, href]) => (
            <a key={t} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card lift flex gap-4">
              <Icon className="shrink-0 text-olive" />
              <span className="min-w-0"><span className="label block text-ink/55">{t}</span><span className="mt-1 block font-bold break-words">{v}</span></span>
            </a>
          ))}
          <p className="card text-sm text-ink/70">Planning a factory visit? Please call or WhatsApp us first to fix a time.</p>
          <a href={CONTACT.map} target="_blank" rel="noreferrer" className="dots relative block overflow-hidden rounded-3xl bg-forest text-white">
            <svg aria-hidden="true" viewBox="0 0 400 220" className="w-full">
              <g stroke="#7FA62E" strokeOpacity=".45" fill="none" strokeWidth="2"><path d="M0 160 90 130 190 145 270 90 400 70" /><path d="M60 0 110 90 90 130 130 220" /><path d="M250 0 270 90 330 220" /></g>
              <circle cx="190" cy="145" r="26" fill="#7FA62E" opacity=".2" /><circle cx="190" cy="145" r="9" fill="#c8e58a" />
              <text x="190" y="190" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Bawana Industrial Area</text>
              <text x="190" y="207" textAnchor="middle" fill="#fff" opacity=".65" fontSize="10">North West Delhi · stylised map</text>
            </svg>
            <span className="label absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/10 px-3 py-2"><Navigation size={13} />Open in Google Maps</span>
          </a>
        </div>

        <form onSubmit={submit} className="card grid content-start gap-4 sm:grid-cols-2 lg:p-9">
          <Field label="Full name" name="name" required autoComplete="name" />
          <Field label="Brand / Company name" name="company" required autoComplete="organization" />
          <Field label="Work email" name="email" type="email" required autoComplete="email" />
          <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
          <label className="block text-sm font-bold">Country
            <select name="country" className="field mt-1.5 font-normal">{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="block text-sm font-bold">Project stage
            <select name="stage" className="field mt-1.5 font-normal">{STAGES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-bold">Dosage forms</legend>
            <div className="flex flex-wrap gap-2">
              {PILLS.map((p) => <button type="button" key={p} onClick={() => toggle(p)} aria-pressed={forms.includes(p)} className={`rounded-full border px-3.5 py-2 text-xs font-bold ${forms.includes(p) ? 'border-olive bg-olive text-white' : 'border-line hover:border-olive'}`}>{p}</button>)}
            </div>
          </fieldset>
          <label className="block text-sm font-bold sm:col-span-2">Selected product of interest
            <input list="products" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Choose “Inquire” on a product, or type here" className={`field mt-1.5 font-normal ${product ? 'border-leaf! bg-leaf/5!' : ''}`} />
            <datalist id="products">{PRODUCTS.map((p) => <option key={p.name} value={p.name} />)}</datalist>
          </label>
          <label className="block text-sm font-bold sm:col-span-2">Notes
            <textarea name="notes" rows="3" className="field mt-1.5 font-normal" />
          </label>
          <div className="sm:col-span-2">
            <label
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(e.dataTransfer.files); }}
              className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed p-6 text-center text-sm focus-within:border-olive ${over ? 'border-olive bg-leaf/10' : 'border-line'}`}
            >
              <Upload className="mb-2 text-olive" />
              <span className="font-bold">Attach formulation sheet, COA or brief</span>
              <span className="text-ink/60">Drop PDF / XLSX here or click to choose. You attach the file in WhatsApp or email when you send.</span>
              <input type="file" multiple accept=".pdf,.xls,.xlsx,.csv" className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
            </label>
            {files.map((f, i) => (
              <p key={i} className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-lab px-3 py-2 font-mono text-xs break-all">{f}
                <button type="button" aria-label={`Remove ${f}`} onClick={() => setFiles((x) => x.filter((_, j) => j !== i))}><X size={14} /></button>
              </p>
            ))}
          </div>
          <button className="btn-primary sm:col-span-2"><Send size={16} />Prepare my enquiry</button>
        </form>
      </div>

      <Modal open={!!message} onClose={() => setMessage('')} title="One more step: send your enquiry">
        <p className="text-sm text-ink/70">Your enquiry is ready but <strong>not sent yet</strong>. Send it by WhatsApp or email{files.length > 0 && ' and attach your files there'}.</p>
        <pre className="mt-4 max-h-56 overflow-auto rounded-2xl bg-lab p-4 font-mono text-xs whitespace-pre-wrap">{message}</pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className="btn-primary" target="_blank" rel="noreferrer" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`}><MessageCircle size={16} />Send on WhatsApp</a>
          <a className="btn-outline" href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Manufacturing enquiry')}&body=${encodeURIComponent(message)}`}><Mail size={16} />Send by email</a>
          <button className="btn-outline" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true))}><Copy size={16} />{copied ? 'Copied' : 'Copy'}</button>
        </div>
      </Modal>
    </Section>
  );
}
