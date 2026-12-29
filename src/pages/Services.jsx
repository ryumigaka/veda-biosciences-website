import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SERVICES } from '../site.js';
import { photo } from '../photos.js';
import { PageHero, Block, Link, Reveal, Ticks, Figure, Table } from '../components/ui.jsx';

const START = [
  ['An approved recipe', 'contract-manufacturing', 'You have the formula. We review it and plan production.'],
  ['A brand name', 'private-label', 'Choose a catalogue formulation and put your brand on it.'],
  ['A product idea', 'custom-formulation', 'We develop the formulation, flavour and pack with you.'],
  ['A market abroad', 'export', 'Tell us the destination so documentation and labels are planned early.'],
];
const DETAIL = {
  'contract-manufacturing': { title: 'Contract Manufacturing', intro: 'Your recipe, produced in our facility.', good: ['Brands with a tested formulation', 'Companies moving production from another manufacturer'], you: 'Formula, specifications, brand artwork', us: 'Sourcing, blending, filling, packing and quality checks' },
  'private-label': { title: 'Private Label', intro: 'A catalogue formulation launched under your brand.', good: ['New brands that want to launch quickly', 'Gyms, clinics, retailers and online sellers'], you: 'Brand name, artwork approval, sales channel', us: 'Ready formulation, production, packing and labelling' },
  'custom-formulation': { title: 'Custom Formulation (OEM / ODM)', intro: 'A product developed around your brief in our R&D lab.', good: ['Brands that want a distinct product', 'Specific flavour, format or ingredient requirements'], you: 'Brief, target consumer, price point, feedback on samples', us: 'Formulation, flavour profiles, stability trials and scale-up' },
  export: { title: 'Export-Ready Production', intro: 'Production planned with your destination market in mind.', good: ['Exporters and distributors', 'Brands selling in Halal markets'], you: 'Destination country, labelling and import requirements', us: 'Production, our certificates and dispatch documentation support' },
};

export function Services() {
  const [s, setS] = useState(0);
  return (
    <>
      <PageHero crumb="Services" title="Four ways to make your product." intro="Where you start depends on what you already have." tabs={[['start', 'Starting point'], ['all', 'All services'], ['how', 'How we work']]} />
      <Block id="start" num="01" title="Where are you starting?">
        <div className="grid gap-4 md:grid-cols-2">
          <ul className="overflow-hidden rounded-2xl border border-line">
            {START.map(([t], i) => <li key={t}><button onClick={() => setS(i)} aria-pressed={s === i} className={`flex w-full items-center justify-between border-b border-line px-5 py-4 text-left text-sm font-semibold transition ${s === i ? 'bg-night text-white' : 'hover:bg-mist'}`}><span><span className="mr-3 text-xs text-leaf">0{i + 1}</span>{t}</span><ChevronRight size={15} /></button></li>)}
          </ul>
          <div key={s} className="card animate-[drop_.35s_ease] bg-mist!">
            <h3 className="text-2xl font-bold">{DETAIL[START[s][1]].title}</h3>
            <p className="mt-2 mb-5 text-ink/70">{START[s][2]}</p>
            <Link to={`/services/${START[s][1]}`} className="btn-primary">Explore this service</Link>
          </div>
        </div>
      </Block>
      <Block id="all" num="02" title="All services" tint>
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {SERVICES.map((x, i) => <Reveal as="li" key={x.slug}><Link to={`/services/${x.slug}`} className="group flex items-center gap-4 px-6 py-5 hover:bg-mist"><span className="text-xs font-bold text-leaf">0{i + 1}</span><span className="grow"><span className="block font-display font-bold">{x.name}</span><span className="text-sm text-ink/60">{x.short}</span></span><ChevronRight className="transition group-hover:translate-x-1" /></Link></Reveal>)}
        </ul>
      </Block>
      <Block id="how" num="03" title="How we work">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Ticks items={['We agree the product, pack and quantity before anything is made', 'The manufacturing agreement and KYC documents come first', 'You approve label and artwork before production', 'Every batch goes through in-house quality control']} />
          <Figure src={photo('factory-5-production-room')} caption="Production room · 3D illustration" />
        </div>
      </Block>
    </>
  );
}

export function ServiceDetail({ id }) {
  const d = DETAIL[id];
  return (
    <>
      <PageHero crumb={<><Link to="/services">Services</Link> / {d.title}</>} title={d.title} intro={d.intro} tabs={[['fit', 'Who it suits'], ['roles', 'Who does what']]} />
      <Block id="fit" num="01" title="Who it suits">
        <div className="grid items-center gap-8 md:grid-cols-2"><Ticks items={d.good} /><Figure src={photo(id === 'custom-formulation' ? 'about' : 'factory-2-ribbon-blender')} caption={id === 'custom-formulation' ? 'R&D lab · illustrative visual' : 'Ribbon blender · 3D illustration'} /></div>
      </Block>
      <Block id="roles" num="02" title="Who does what" tint>
        <Table caption={d.title} head={['You bring', 'We manage']} rows={[[d.you, d.us]]} />
        <Link to="/request-a-quote" className="btn-primary mt-8">Request a Quote</Link>
      </Block>
    </>
  );
}
