import { Search } from 'lucide-react';
import { PRODUCTS, CATEGORIES, FORMATS, formatLabel } from '../data.js';
import { Section } from './ui.jsx';

export default function Catalog({ format, setFormat, category, setCategory, query, setQuery, onInquire }) {
  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (format === 'All' || p.format === format) &&
    (category === 'All' || p.category === category) &&
    (!q || `${p.name} ${p.ingredients}`.toLowerCase().includes(q)));
  const reset = () => { setFormat('All'); setCategory('All'); setQuery(''); };
  const chip = (on) => `shrink-0 rounded-md border px-3.5 py-2 text-sm font-semibold ${on ? 'border-olive bg-olive text-white' : 'border-line bg-white hover:border-olive'}`;

  return (
    <Section>
      <label className="relative block max-w-xl">
        <span className="sr-only">Search products</span>
        <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-olive" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “Collagen”, “Whey”, “KSM-66” or “Myo-Inositol”" className="field pl-11!" />
      </label>
      <div role="group" aria-label="Category" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
        {['All', ...CATEGORIES].map((c) => <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>{c}</button>)}
      </div>
      <div role="group" aria-label="Dosage format" className="mt-3 flex flex-wrap items-center gap-2">
        <span className="mr-1 font-semibold">Format</span>
        {FORMATS.map((f) => <button key={f} onClick={() => setFormat(f)} aria-pressed={format === f} className={chip(format === f)}>{formatLabel(f)}</button>)}
      </div>

      <p className="mt-7 text-ink/65" role="status">{list.length} of {PRODUCTS.length} products</p>

      {list.length === 0 ? (
        <div className="card mt-4 text-center">
          <p className="font-bold">No matching product. We can develop it for you.</p>
          <button onClick={reset} className="btn-outline mt-4">Clear filters</button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.name} className="card flex flex-col">
              <p className="text-sm font-semibold text-olive">{p.category} · {formatLabel(p.format)}</p>
              <h3 className="mt-2 text-xl leading-snug font-semibold">{p.name}</h3>
              <p className="mt-1 text-[15px] text-ink/60">{p.packs}</p>
              <p className="mt-3 text-[15px] leading-relaxed">{p.ingredients}</p>
              <p className="mt-2 mb-5 text-[15px] text-ink/65">{p.benefits.join(' · ')}</p>
              <button onClick={() => onInquire(p)} className="btn-outline mt-auto w-full">Enquire / Get MOQ</button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/60">Products are health supplements and foods, not medicines. They are not intended to diagnose, treat, cure or prevent any disease. Final ingredients, claims and labels are subject to applicable FSSAI regulations.</p>
    </Section>
  );
}
