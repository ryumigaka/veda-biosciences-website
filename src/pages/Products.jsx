import { Download } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data.js';
import { PageHero, Block, Reveal, Table } from '../components/ui.jsx';
import Catalog from '../components/Catalog.jsx';
import catalogue from '../assets/veda-catalogue.pdf';

export function Products({ filter, setFilter, onInquire, onDesign }) {
  const open = (category) => { setFilter({ category, format: 'All', query: '' }); document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <>
      <PageHero crumb="Products" title="Product Categories" intro={`${PRODUCTS.length} formulations from our catalogue, each available under your brand.`} tabs={[['overview', 'Overview'], ['directory', 'All products'], ['studio', 'Design your product']]} />
      <Block id="overview" num="01" title="Category directory" intro="Choose a category or a product name to jump to it below.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c} delay={(i % 3) * 70} className="card p-5!">
              <button onClick={() => open(c)} className="flex w-full justify-between gap-2 text-left font-display font-bold hover:text-olive">{c}<span className="kicker text-ink/40">{PRODUCTS.filter((p) => p.category === c).length}</span></button>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PRODUCTS.filter((p) => p.category === c).map((p) => <button key={p.name} onClick={() => { setFilter({ category: c, format: 'All', query: p.name }); document.getElementById('directory').scrollIntoView({ behavior: 'smooth' }); }} className="rounded-full bg-mist px-2.5 py-1 text-[11px] text-olive hover:bg-olive hover:text-white">{p.name.replace(/\s*\(.*?\)/g, '')}</button>)}
              </div>
            </Reveal>
          ))}
        </div>
        <a href={catalogue} download="Veda-Biosciences-Catalogue.pdf" className="btn-primary mt-8"><Download size={15} />Download catalogue (PDF)</a>
      </Block>
      <Block id="directory" num="02" title="All products" tint><Catalog {...{ filter, setFilter, onInquire, onDesign }} /></Block>
    </>
  );
}

export function Ingredients({ setFilter, openProducts }) {
  // One row per catalogue category, listing each distinct ingredient entry.
  const rows = CATEGORIES.map((c) => [c, [...new Set(PRODUCTS.filter((p) => p.category === c).flatMap((p) => p.ingredients.replace(/\s*\(.*?\)/g, '').split(/,\s*|\s\+\s/)))]]);
  return (
    <>
      <PageHero crumb="Ingredient Library" title="Ingredient Library" intro="The actives and bases in our catalogue formulations. Select one to see the products that use it." tabs={[['library', 'Ingredients'], ['formats', 'Pack formats']]} />
      <Block id="library" num="01" title="By category">
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map(([c, list], i) => (
            <Reveal key={c} delay={(i % 2) * 80} className="card">
              <h3 className="font-bold">{c}</h3>
              <div className="mt-3 flex flex-wrap gap-2">{list.map((x) => <button key={x} onClick={() => { setFilter({ category: 'All', format: 'All', query: x }); openProducts(); }} className="rounded-full border border-line px-3 py-1.5 text-xs transition hover:border-olive hover:bg-mist">{x}</button>)}</div>
            </Reveal>
          ))}
        </div>
      </Block>
      <Block id="formats" num="02" title="Pack formats" tint>
        <Table caption="Catalogue pack sizes" head={['Format', 'Packs']} rows={[['Protein & mass gainer', '500g to 5kg'], ['Amino acids & sports powders', '100g to 315g'], ['Wellness powders', '100g to 400g'], ['Capsules', '60, 90, 120'], ['Ready-to-drink', '200ml to 500ml'], ['Gummies and softgels', '30, 60'], ['Effervescent tablets', '10, 20']]} />
      </Block>
    </>
  );
}
