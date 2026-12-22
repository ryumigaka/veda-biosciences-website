import { Search, ArrowRight, Check } from 'lucide-react';
import { PRODUCTS, CATEGORIES, FORMATS, formatLabel } from '../data.js';
import { Section } from './ui.jsx';

export default function Catalog({ format, setFormat, category, setCategory, query, setQuery, onInquire }) {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (format === 'All' || p.format === format) &&
    (category === 'All' || p.category === category) &&
    (!q || `${p.name} ${p.ingredients}`.toLowerCase().includes(q)));
  const reset = () => { setFormat('All'); setCategory('All'); setQuery(''); };
  const chip = (on) => `shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${on ? 'border-olive bg-olive text-white' : 'border-line bg-white hover:border-olive'}`;

  return (
    <Section id="catalog" eyebrow="Product catalog" title="Find your next product" intro="Every formulation can be private labelled. Search by product or ingredient.">
      <label className="relative block max-w-xl">
        <span className="sr-only">Search products</span>
        <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-olive" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “Collagen”, “Whey”, “KSM-66” or “Myo-Inositol”" className="field pl-11!" />
      </label>
      <div role="group" aria-label="Category" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
        {['All', ...CATEGORIES].map((c) => <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>{c}</button>)}
      </div>
      <div role="group" aria-label="Dosage format" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="label mr-1 text-ink/60">Format</span>
        {FORMATS.map((f) => <button key={f} onClick={() => setFormat(f)} aria-pressed={format === f} className={chip(format === f)}>{formatLabel(f)}</button>)}
      </div>

      <p className="label mt-7 text-ink/60" aria-live="polite">{list.length} of {PRODUCTS.length} products</p>

      {list.length === 0 ? (
        <div className="card mt-4 text-center">
          <p className="font-bold">No matching product. We can develop it for you.</p>
          <button onClick={reset} className="btn-outline mt-4">Clear filters</button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.name} className="card lift flex flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="label text-olive">{p.category}</span>
                <span className="label shrink-0 rounded-full bg-leaf/15 px-2.5 py-1 text-olive-dark">{formatLabel(p.format)}</span>
              </div>
              <h3 className="mt-3 text-lg leading-snug font-extrabold">{p.name}</h3>
              <p className="mt-2 font-mono text-xs text-ink/60">{p.packs}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70"><span className="font-bold text-ink">Key ingredients: </span>{p.ingredients}</p>
              <ul className="mt-3 mb-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
                {p.benefits.map((b) => <li key={b} className="flex items-center gap-1"><Check size={13} className="text-olive" />{b}</li>)}
              </ul>
              <button onClick={() => onInquire(p)} className="btn-outline mt-auto w-full">Inquire / Get MOQ<ArrowRight size={15} /></button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/60">Products are health supplements and foods, not medicines. They are not intended to diagnose, treat, cure or prevent any disease. Final ingredients, claims and labels are subject to applicable FSSAI regulations.</p>
    </Section>
  );
}
