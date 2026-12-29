import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data.js';
import { packSizes, byName, styleOf, imageOf } from '../products.js';
import { KINDS } from '../kinds.js';
import Viewer from './Viewer.jsx';
import { Reveal, ArrowLink } from './ui.jsx';

const FLAVOURS = {
  Chocolate: [['Rich Chocolate', '#6b4226'], ['Cafe Mocha', '#8a5a3b'], ['Cookies & Cream', '#cbb89d']],
  'Creamy Classics': [['Vanilla', '#ead9a6'], ['Malai Kulfi', '#e8c988'], ['Banana', '#edd45c']],
  Fruit: [['Mango', '#f2a516'], ['Strawberry', '#e0525f'], ['Mixed Berry', '#8d2f5e'], ['Watermelon', '#ee6a6a'], ['Blueberry', '#5460a8']],
  Citrus: [['Lemon', '#e3d94a'], ['Orange', '#f08a1d'], ['Lime & Mint', '#a5cf52']],
  Plain: [['Unflavoured', '#e9e6da']],
};
const COLOURS = [['#1d3b2a', 'Forest'], ['#4F6D1F', 'Olive'], ['#14213d', 'Navy'], ['#8e3a63', 'Plum'], ['#c46a12', 'Amber'], ['#1f6f8b', 'Teal'], ['#161616', 'Black']];

export default function Studio({ choice, setChoice, onQuote }) {
  const product = byName(choice) ?? PRODUCTS[0];
  const [brand, setBrand] = useState('');
  const [family, setFamily] = useState('');
  const [flavourName, setFlavour] = useState('');
  const [colour, setColour] = useState('');
  const [pack, setPack] = useState(0);
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  // A new product (picked here or from the catalogue) starts from its own pack and colour.
  const [shown, setShown] = useState(choice);
  if (shown !== choice) { setShown(choice); setPack(0); setColour(''); }
  const sizes = packSizes(product);
  const size = sizes[Math.min(pack, sizes.length - 1)];
  const hasFlavour = !['Capsule', 'Softgel'].includes(product.format);
  const flavour = hasFlavour ? (FLAVOURS[family] ?? []).find(([n]) => n === flavourName) : undefined;

  const design = useMemo(() => {
    const s = styleOf(product);
    return { kind: KINDS[product.format], brand, name: product.name, sub: flavour?.[0] ?? product.benefits[0], size, color: colour || s.color, liquid: flavour?.[1] ?? s.liquid };
  }, [product, brand, flavour, size, colour]);

  const pick = (name) => setChoice(name);
  const download = () => {
    const a = document.createElement('a');
    a.href = canvas.current.toDataURL('image/png');
    a.download = 'my-product-design.png';
    a.click();
  };
  const select = 'w-full rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-sm outline-none focus:border-leaf [&_option]:text-ink [&_optgroup]:text-ink';
  const name = brand.trim() || 'Your Brand';

  return (
    <section id="studio" className="scroll-mt-24 py-16">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl font-extrabold md:text-4xl">Your brand,<br /><span className="accent">made in Delhi.</span></h2>
          <div className="max-w-sm text-sm text-ink/70">
            <p className="mb-2">Name it, pick the product and pack, and see it in 3D. Send it to us with your quote request.</p>
            <ArrowLink to="/services/private-label">How private label works</ArrowLink>
          </div>
        </Reveal>

        <div className="grid overflow-hidden rounded-3xl bg-night text-white shadow-2xl shadow-night/20 lg:grid-cols-2">
          <div className="space-y-5 border-white/10 p-6 sm:p-9 lg:border-r">
            <div>
              <h3 className="text-xl font-bold">Design your product</h3>
              <p className="text-sm text-white/60">Everything here goes into your quote request.</p>
            </div>
            <label className="kicker block text-white/55">Brand name
              <input value={brand} onChange={(e) => setBrand(e.target.value)} maxLength={22} placeholder="YOUR BRAND" className="mt-1 w-full border-b border-white/15 bg-transparent py-2 font-display text-3xl font-extrabold tracking-tight text-white uppercase outline-none placeholder:text-white/80 focus:border-leaf" />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="kicker text-white/55">Category
                <select value={product.category} onChange={(e) => pick(PRODUCTS.find((p) => p.category === e.target.value).name)} className={`${select} mt-2 font-sans text-white normal-case tracking-normal`}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <label className="kicker text-white/55">Product
                <select value={product.name} onChange={(e) => pick(e.target.value)} className={`${select} mt-2 font-sans text-white normal-case tracking-normal`}>{PRODUCTS.filter((p) => p.category === product.category).map((p) => <option key={p.name}>{p.name}</option>)}</select>
              </label>
            </div>
            {hasFlavour && (
              <fieldset>
                <legend className="kicker mb-2 text-white/55">Flavour request</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <select aria-label="Flavour family" value={family} onChange={(e) => { setFamily(e.target.value); setFlavour(FLAVOURS[e.target.value]?.[0][0] ?? ''); }} className={select}><option value="">Flavour family</option>{Object.keys(FLAVOURS).map((f) => <option key={f}>{f}</option>)}</select>
                  <select aria-label="Flavour" value={flavourName} disabled={!family} onChange={(e) => setFlavour(e.target.value)} className={`${select} disabled:opacity-40`}>{(FLAVOURS[family] ?? [['Flavour']]).map(([f]) => <option key={f}>{f}</option>)}</select>
                </div>
              </fieldset>
            )}
            <fieldset>
              <legend className="kicker mb-2 text-white/55">Pack size</legend>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => <button key={s} onClick={() => setPack(sizes.indexOf(s))} aria-pressed={s === size} className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${s === size ? 'border-white bg-white text-night' : 'border-white/15 bg-white/5 hover:border-white/50'}`}>{s}</button>)}
              </div>
            </fieldset>
            <fieldset>
              <legend className="kicker mb-2 text-white/55">Brand colour</legend>
              <div className="flex flex-wrap gap-3">
                {COLOURS.map(([c, n]) => <button key={c} onClick={() => setColour(c)} aria-label={n} aria-pressed={design.color === c} style={{ background: c }} className={`size-8 rounded-full border-2 transition hover:scale-110 ${design.color === c ? 'border-white ring-2 ring-leaf' : 'border-white/30'}`} />)}
              </div>
            </fieldset>
            <button onClick={() => onQuote({ product: product.name, notes: [`Brand name: ${name}`, `Pack size: ${size}`, flavour ? `Flavour: ${flavour[0]}` : '', `Brand colour: ${COLOURS.find(([c]) => c === design.color)?.[1] ?? 'Catalogue default'}`].filter(Boolean).join('\n') })} className="btn-light max-w-full">
              <span className="truncate">Request a Quote for <b className="uppercase">{name}</b></span><ArrowRight size={16} className="shrink-0" />
            </button>
            <p className="text-[11px] text-white/45">A visual preview only. Final pack, label and flavour are agreed with you before production.</p>
          </div>

          <div className="relative min-h-[26rem] bg-[radial-gradient(circle_at_50%_45%,rgb(127_166_46/0.35),transparent_62%)] lg:min-h-full">
            <button onClick={download} disabled={!ready} className="disabled:invisible btn absolute top-4 right-4 z-10 border border-white/20 bg-white/10 px-4! py-2! text-xs hover:bg-white hover:text-night"><Download size={14} />Download my design</button>
            <div className="absolute inset-x-0 top-12 bottom-10"><Viewer design={design} canvasRef={canvas} onReady={setReady} label={`${name} ${product.name}`} fallback={imageOf(product.name)} /></div>
            <p className="kicker absolute bottom-4 left-5 text-white/50">{size}</p>
            <p className="kicker absolute right-5 bottom-4 text-white/50">Drag to <span className="text-white">spin</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
