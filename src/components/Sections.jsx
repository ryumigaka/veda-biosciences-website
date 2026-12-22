import { useState } from 'react';
import { Target, Eye, Award, Handshake, Lightbulb, Users, Scale, Blend, CupSoda, Pill, Candy, Sparkles, Droplet, Tablets, Package, FlaskConical, ArrowUpRight, ChevronDown, Check, Factory, MapPin } from 'lucide-react';
import { Section, mark } from './ui.jsx';

const VALUES = [
  [Award, 'Quality First', 'We prioritise uncompromised quality in every product we manufacture.'],
  [Handshake, 'Integrity & Transparency', 'We believe in honest partnerships and clear processes.'],
  [Lightbulb, 'Innovation', 'We continuously evolve through research, modern technology and improved formulations.'],
  [Users, 'Customer Commitment', 'We work closely with our clients to support their growth and success.'],
  [Scale, 'Compliance & Responsibility', 'We follow industry standards and responsible manufacturing practices.'],
];

export function About() {
  const [v, setV] = useState(0);
  return (
    <Section id="about" eyebrow="About Veda Biosciences" title="Science-backed manufacturing for wellness brands">
      <div className="grid gap-5 lg:grid-cols-6">
        <article className="card relative overflow-hidden lg:col-span-4 lg:p-9">
          <img src={mark} alt="" className="absolute -right-6 -bottom-6 w-56 opacity-10" />
          <p className="relative max-w-2xl text-lg leading-relaxed">Veda Biosciences is a trusted third-party nutraceutical manufacturing company in New Delhi. We partner with brands to manufacture nutraceutical, herbal, sports nutrition and functional health products with a strong focus on quality, compliance and consistency.</p>
          <p className="relative mt-4 max-w-2xl text-ink/70">Whether you are an emerging D2C startup or an established global brand, we support your growth with scalable manufacturing solutions.</p>
        </article>
        <article className="card flex flex-col justify-center bg-olive! text-white lg:col-span-2">
          <MapPin className="mb-4" />
          <p className="label text-white/80">Manufacturing facility</p>
          <p className="mt-2 text-xl font-bold">Bawana Industrial Area, New Delhi 110040</p>
        </article>
        {[[Target, 'Our Mission', 'To empower wellness brands by delivering safe, effective, and high-quality nutraceutical manufacturing solutions through innovation, integrity, and excellence.'],
          [Eye, 'Our Vision', 'To become a preferred and trusted manufacturing partner in the nutraceutical industry by setting new benchmarks in quality, reliability, and customer satisfaction.']].map(([Icon, t, d]) => (
          <article key={t} className="card lift lg:col-span-3">
            <Icon className="mb-4 text-olive" />
            <h3 className="text-xl font-extrabold">{t}</h3>
            <p className="mt-2 leading-relaxed text-ink/70">{d}</p>
          </article>
        ))}
        <article className="card lg:col-span-6">
          <h3 className="label mb-4 text-olive">Our 5 core values</h3>
          <div className="flex flex-wrap gap-2">
            {VALUES.map(([Icon, t], i) => (
              <button key={t} onClick={() => setV(i)} aria-pressed={v === i} className={`btn border ${v === i ? 'border-olive bg-olive text-white' : 'border-line hover:border-olive'}`}><Icon size={16} />{t}</button>
            ))}
          </div>
          <p className="mt-5 text-ink/75" aria-live="polite">{VALUES[v][2]}</p>
        </article>
      </div>
    </Section>
  );
}

const DOSAGE = [
  { icon: Blend, title: 'Powders & Protein Blends', text: 'Whey isolate, concentrate, fusion, mass gainers, electrolytes, superfoods', filter: 'Powder' },
  { icon: CupSoda, title: 'Functional Beverages / RTD', text: 'Protein water, collagen water, amino water, energy drinks, L-carnitine', filter: 'Liquid', badge: 'High-Growth Specialty' },
  { icon: Pill, title: 'Capsules', text: 'Hard gelatin & veg capsules for herbal, multivitamin, PCOS and fat burner ranges', filter: 'Capsule' },
  { icon: Candy, title: 'Pectin Gummies', text: "Ashwagandha KSM-66, sleep and women's PCOS gummies", filter: 'Gummy' },
  { icon: Sparkles, title: 'Effervescent Tablets', text: 'Multivitamin + ginseng, beauty glutathione, liver detox', filter: 'Effervescent' },
  { icon: Droplet, title: 'Softgels', text: 'Omega-3 fish oil, Vitamin D3 + K2 MK-7, CoQ10', filter: 'Softgel' },
  { icon: Tablets, title: 'Tablets', text: 'Precision-dosed nutraceutical tablets', form: 'Tablets' },
  { icon: Package, title: 'Sachets', text: 'Single-serve, on-the-go premix and hydration sachets', form: 'Sachets' },
  { icon: FlaskConical, title: 'Custom Private Label & R&D', text: 'Bespoke flavour profiles, stability trials and compliant packaging', form: 'Custom R&D' },
];

export function Dosage({ onPick }) {
  return (
    <Section id="dosage" className="bg-white" eyebrow="Manufacturing capabilities" title="9 dosage forms under one roof" intro="Choose a format to see matching products, or start an enquiry for tablets, sachets and custom development.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DOSAGE.map((d) => (
          <button key={d.title} onClick={() => onPick(d)} className={`lift group flex flex-col items-start rounded-3xl border p-6 text-left ${d.badge ? 'border-leaf bg-gradient-to-br from-leaf/15 to-white' : 'border-line bg-lab'}`}>
            <span className="flex w-full items-start justify-between gap-2">
              <span className="grid size-12 place-items-center rounded-2xl bg-olive text-white"><d.icon size={22} /></span>
              {d.badge && <span className="label rounded-full bg-forest px-3 py-1.5 text-[#c8e58a]">{d.badge}</span>}
            </span>
            <span className="mt-5 text-lg font-extrabold">{d.title}</span>
            <span className="mt-1.5 text-sm leading-relaxed text-ink/65">{d.text}</span>
            <span className="label mt-auto flex items-center gap-1 pt-5 text-olive">{d.filter ? 'View products' : 'Start enquiry'}<ArrowUpRight size={13} className="transition group-hover:translate-x-1" /></span>
          </button>
        ))}
      </div>
    </Section>
  );
}

const PILLARS = [
  'Maintaining the highest standards of Quality Assurance (QA) and Quality Control (QC) across all operations.',
  'Complying with all applicable regulatory, statutory and food safety requirements, including FSSAI and GMP guidelines.',
  'Continuously upgrading our manufacturing systems, technologies and processes to achieve operational excellence.',
  'Building long-term trust with clients through transparency, reliability and product integrity.',
  'Encouraging a quality-driven culture among employees through regular training, skill enhancement and accountability.',
  'Promoting research, innovation and continuous improvement to develop advanced wellness and nutraceutical solutions.',
  'Ensuring hygiene, safety and sustainability in our manufacturing environment and business practices.',
];

export function Quality() {
  return (
    <Section id="quality" dark className="bg-forest" eyebrow="Official Quality Policy · FSSAI 13325998000728" title="“Quality Is Not Just a Process — It Is Our Responsibility.”" intro="We are committed to delivering high-quality nutraceutical, functional beverage and wellness products that consistently meet customer expectations, regulatory requirements and international quality standards.">
      <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
        {PILLARS.map((p, i) => (
          <li key={p} className={`flex gap-4 bg-forest p-6 text-white/80 ${i === 6 ? 'md:col-span-2' : ''}`}>
            <Check className="mt-0.5 shrink-0 text-leaf" size={20} />{p}
          </li>
        ))}
      </ol>
    </Section>
  );
}

const WHY = [
  ['End-to-End Third-Party Solutions', 'From formulation selection to final dispatch with one manufacturing partner.'],
  ['Customized Formulations & Private Labeling', 'Your recipe, your flavour, your brand on the pack.'],
  ['Standardized High-Grade Raw Materials', 'Quality ingredients and standardised processes for batch consistency.'],
  ['Modern Manufacturing & QA/QC Systems', 'Quality checks built into every stage of production.'],
  ['Flexible Batch Sizes & Timely Delivery', 'Batches sized for a first launch or a scaled-up range.'],
  ['Dedicated Support for Emerging & Established Brands', 'Guidance on product, packaging and compliance at every step.'],
];

export function Why() {
  return (
    <Section id="why" eyebrow="Why partner with us" title="Built to help your brand launch and grow">
      <div className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map(([t, d], i) => (
          <article key={t} className="border-r border-b border-line bg-white p-7 transition hover:bg-leaf/5">
            <p className="font-mono text-3xl text-olive">0{i + 1}</p>
            <h3 className="mt-6 text-lg font-extrabold">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{d}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

const STEPS = [
  ['Product & Formulation Selection', 'Pick a ready formulation from our catalogue or brief us on a custom one. Share any reference sheet or COA you have.'],
  ['MOQ, Pricing & Packaging Finalization', 'We agree the minimum order quantity, price, flavour, pack size and packaging format for your product.'],
  ['Agreement & KYC Compliance', 'Manufacturing agreement is signed and business documents are collected: GST, PAN and FSSAI.'],
  ['Label & Artwork Approval', 'Label content and artwork are reviewed and approved by you before production.'],
  ['GMP Manufacturing & QA Testing', 'Your batch is produced following Good Manufacturing Practices, with in-house quality control.'],
  ['Final Inspection & Dispatch', 'Finished goods are inspected, packed and dispatched nationwide or for export.'],
];

export function Process() {
  const [s, setS] = useState(0);
  return (
    <Section id="process" className="bg-white" eyebrow="Third-party manufacturing roadmap" title="From idea to dispatch in 6 steps">
      <ol className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        {STEPS.map(([t], i) => (
          <li key={t}>
            <button onClick={() => setS(i)} aria-current={s === i ? 'step' : undefined} className="flex h-full w-full items-center gap-3 text-left lg:flex-col lg:items-start">
              <span className={`grid size-11 shrink-0 place-items-center rounded-full font-mono text-sm ${i <= s ? 'bg-olive text-white' : 'border border-line bg-lab'}`}>{i + 1}</span>
              <span className={`hidden h-1 w-full rounded lg:block ${i <= s ? 'bg-leaf' : 'bg-line'}`} />
              <span className={`text-sm font-bold ${s === i ? 'text-olive' : 'text-ink/70'}`}>{t}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex gap-5 rounded-3xl border border-line bg-lab p-7" aria-live="polite">
        <Factory className="shrink-0 text-olive" />
        <div>
          <p className="label text-olive">Step {s + 1} of 6</p>
          <h3 className="mt-1 text-xl font-extrabold">{STEPS[s][0]}</h3>
          <p className="mt-2 text-ink/70">{STEPS[s][1]}</p>
        </div>
      </div>
    </Section>
  );
}

const FAQS = [
  ['Can you develop a custom formulation for my brand?', 'Yes. We offer customised formulations and private labelling, including flavour profiles and stability trials. Share your brief, reference product or formulation sheet and we will take it from there.'],
  ['Which dosage forms do you manufacture?', 'Powders and protein blends, ready-to-drink liquids, capsules, pectin gummies, effervescent tablets, softgels, tablets, sachets, and custom private label projects.'],
  ['What is the minimum order quantity for a startup?', 'MOQ depends on the product, format and packaging. We offer flexible batch sizes for startups through to enterprises. Use “Inquire / Get MOQ” on any product for a specific figure.'],
  ['Which certifications and licences do you hold?', 'An FSSAI Central License (13325998000728), ISO 22000:2018, ISO 9001:2015, EU Halal certification and UDYAM MSME registration. Details are in the Certifications section.'],
  ['Do you help with private label packaging and artwork?', 'Yes. Packaging format and pack sizes are finalised with you, and label artwork is approved by you before production begins.'],
  ['Can you manufacture for export?', 'Our EU Halal certificate covers contract manufacturing and export of nutraceuticals, dietary supplements and beverage premixes. Import rules differ by country, so tell us your destination market early.'],
  ['What documents are needed to start?', 'Typically GST, PAN and FSSAI details for KYC, followed by a signed manufacturing agreement.'],
];

export function Faqs() {
  return (
    <Section id="faqs" eyebrow="FAQs" title="Questions brands ask before they start">
      <div className="max-w-3xl space-y-3">
        {FAQS.map(([q, a]) => (
          <details key={q} name="faq" className="group rounded-2xl border border-line bg-white px-6">
            <summary className="flex list-none items-center justify-between gap-4 py-5 font-bold [&::-webkit-details-marker]:hidden">{q}<ChevronDown size={18} className="shrink-0 text-olive transition group-open:rotate-180" /></summary>
            <p className="pb-5 leading-relaxed text-ink/70">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
