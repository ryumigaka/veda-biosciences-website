import { Search } from 'lucide-react';
import { PRODUCTS, CATEGORIES, FORMATS, formatLabel } from '../data.js';
import { imageOf } from '../products.js';
import { Reveal } from './ui.jsx';

// Also match ingredients without their bracketed detail, as the ingredient library lists them.
const searchText = (p) => `${p.name} ${p.ingredients} ${p.ingredients.replace(/\s*\(.*?\)/g, '')}`.toLowerCase();

export default function Catalog({ filter, setFilter, onInquire, onDesign }) {
  const { category, format, query } = filter;
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => (format === 'All' || p.format === format) && (category === 'All' || p.category === category) && (!q || searchText(p).includes(q)));
  const chip = (on) => `shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${on ? 'border-night bg-night text-white' : 'border-line bg-white hover:border-olive'}`;
  return (
    <>
      <label className="relative block max-w-xl">
        <span className="sr-only">Search products</span>
        <Search size={17} className="absolute top-1/2 left-4 -translate-y-1/2 text-olive" />
        <input type="search" value={query} onChange={(e) => setFilter({ ...filter, query: e.target.value })} placeholder="Search by product or ingredient, e.g. Collagen" className="field rounded-full! pl-11!" />
      </label>
      <div role="group" aria-label="Category" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
        {['All', ...CATEGORIES].map((c) => <button key={c} onClick={() => setFilter({ ...filter, category: c })} aria-pressed={category === c} className={chip(category === c)}>{c}</button>)}
      </div>
      <div role="group" aria-label="Dosage format" className="mt-2 flex flex-wrap gap-2">
        {FORMATS.map((f) => <button key={f} onClick={() => setFilter({ ...filter, format: f })} aria-pressed={format === f} className={chip(format === f)}>{f === 'All' ? 'All formats' : formatLabel(f)}</button>)}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <p role="status" className="text-ink/60">{list.length} of {PRODUCTS.length} products</p>
        {list.length > 0 && list.length < PRODUCTS.length && <button onClick={() => setFilter({ category: 'All', format: 'All', query: '' })} className="font-semibold text-olive underline">Clear filters</button>}
      </div>
      {!list.length && <div className="card mt-4 text-center"><p className="font-semibold">No matching product. We can develop it for you.</p><button onClick={() => setFilter({ category: 'All', format: 'All', query: '' })} className="btn-outline mt-4">Clear filters</button></div>}
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 3) * 70}>
            <article className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
              <div className="relative bg-gradient-to-b from-mist to-[#e8efe0]">
                <img src={imageOf(p.name)} alt={`${p.name} pack (illustrative 3D render)`} loading="lazy" className="mx-auto aspect-square w-full max-w-72 object-contain transition duration-700 group-hover:scale-110" />
                <span className="kicker absolute top-3 left-3 rounded-full bg-white px-3 py-1.5 text-olive">{formatLabel(p.format)}</span>
              </div>
              <div className="flex grow flex-col p-5">
                <p className="kicker text-ink/45">{p.category}</p>
                <h3 className="mt-1.5 text-lg leading-snug font-bold">{p.name}</h3>
                <p className="mt-1 text-xs text-ink/55">{p.packs}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{p.ingredients}</p>
                <p className="mt-2 mb-4 text-xs font-semibold text-olive">{p.benefits.join(' · ')}</p>
                <div className="mt-auto flex gap-2">
                  <button onClick={() => onInquire(p)} className="btn-primary grow px-3! py-2.5!">Enquire / Get MOQ</button>
                  <button onClick={() => onDesign(p)} className="btn-outline px-4! py-2.5!" aria-label={`Design ${p.name}`}>Design</button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/55">Images are illustrative 3D renders, not photographs of finished packs. Products are health supplements and foods, not medicines, and are not intended to diagnose, treat, cure or prevent any disease. Final ingredients, claims and labels are subject to applicable FSSAI regulations.</p>
    </>
  );
}
