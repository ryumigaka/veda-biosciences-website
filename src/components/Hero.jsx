import { useState } from 'react';
import { ArrowRight, ShieldCheck, BadgeCheck, FlaskConical } from 'lucide-react';
import Art from './Art.jsx';
import { scrollToId } from './ui.jsx';

const SHOWCASE = [
  ['rtd', 'RTD Beverages', 'Protein, collagen, amino and energy drinks'],
  ['whey', 'Whey Proteins', 'Isolate, concentrate and fusion blends'],
  ['gummy', 'Pectin Gummies', 'Ashwagandha, sleep and PCOS formulas'],
  ['eff', 'Effervescents', 'Multivitamin, beauty and liver support'],
];
const STATS = [['9+', 'Dosage formats manufactured'], ['45+', 'Ready-to-launch formulations'], ['100%', 'Regulatory & QA/QC compliant'], ['Flexible', 'Startup to enterprise batch sizes']];
const NODES = [[60,80],[180,40],[260,150],[400,90],[520,190],[640,60],[720,170],[860,100],[960,210],[1100,70],[150,420],[320,500],[900,460],[1060,380]];
const LINKS = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[10,11],[12,13],[0,10],[8,13]];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [kind, name, text] = SHOWCASE[active];
  return (
    <section id="top" className="relative overflow-hidden bg-forest text-white">
      <div className="dots absolute inset-0" />
      <svg aria-hidden="true" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full animate-[drift_14s_ease-in-out_infinite] text-leaf opacity-25">
        {LINKS.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="currentColor" />)}
        {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="currentColor" />)}
      </svg>
      <div className="absolute -top-40 right-0 size-[36rem] rounded-full bg-olive/30 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
        <div>
          <p className="label inline-block rounded-full border border-leaf/40 bg-leaf/10 px-4 py-2 text-[#b9d77a]">FSSAI Central Licensed • ISO 22000:2018 • EU Halal Certified</p>
          <h1 className="mt-7 text-[2.6rem] leading-[1.05] font-extrabold sm:text-6xl">
            <span className="inline-block">Your Vision.</span> <span className="inline-block">Our Expertise.</span>
            <span className="block bg-gradient-to-r from-[#c8e58a] to-leaf bg-clip-text pb-2 text-transparent"><span className="inline-block">Better Health.</span> <span className="inline-block">Together.</span></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">End-to-end third-party contract manufacturing and private labelling for science-backed nutraceuticals, sports nutrition, ready-to-drink functional beverages, pectin gummies, effervescent tablets and herbal wellness products.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => scrollToId('contact')} className="btn bg-leaf text-forest hover:bg-[#93bd3c]">Start Your Custom Formulation<ArrowRight size={16} /></button>
            <button onClick={() => scrollToId('catalog')} className="btn border border-white/30 hover:bg-white/10">Explore 45+ Products</button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-md">
            <Art kind={kind} label={`Illustration of ${name}`} />
            <p className="mt-3 text-center font-bold">{name}</p>
            <p className="text-center text-sm text-white/65">{text}</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SHOWCASE.map(([k, n], i) => (
                <button key={k} onClick={() => setActive(i)} aria-pressed={i === active} className={`rounded-xl px-2 py-2 text-xs font-bold transition ${i === active ? 'bg-leaf text-forest' : 'bg-white/10 hover:bg-white/20'}`}>{n}</button>
              ))}
            </div>
          </div>
          {[[ShieldCheck, 'FSSAI Central', 'top-8 left-2 xl:-left-8'], [BadgeCheck, 'ISO 22000:2018', 'top-24 right-2 xl:-right-5 [animation-delay:-2s]'], [BadgeCheck, 'EU Halal', 'top-44 left-2 xl:-left-6 [animation-delay:-4s]'], [FlaskConical, '9 Dosage Formats', 'top-56 right-2 xl:-right-4 [animation-delay:-3s]']].map(([Icon, t, pos]) => (
            <span key={t} className={`label absolute ${pos} hidden animate-[float_6s_ease-in-out_infinite] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md sm:flex`}><Icon size={14} className="text-leaf" />{t}</span>
          ))}
        </div>
      </div>

      <dl className="relative mx-auto grid max-w-7xl grid-cols-2 border-t border-white/10 px-5 lg:grid-cols-4 lg:px-8">
        {STATS.map(([v, l]) => (
          <div key={l} className="flex flex-col-reverse py-7 pr-4">
            <dt className="mt-1 text-sm text-white/60">{l}</dt>
            <dd className="text-3xl font-extrabold text-[#c8e58a]">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
