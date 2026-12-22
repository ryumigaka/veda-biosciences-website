import { BadgeCheck } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data.js';
import { DOSAGE, WHY } from '../content.js';
import { Section, Heading, Link, Picture, Gallery } from '../components/ui.jsx';
import { gallery } from '../photos.js';
import { go } from '../router.js';

export default function Home({ pickFormat, pickCategory }) {
  return (
    <>
      <section className="bg-mist">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="text-4xl leading-tight font-semibold md:text-[3.25rem]">Third-party nutraceutical manufacturing you can trust</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">Veda Biosciences manufactures health supplements, sports nutrition, functional beverages and herbal wellness products for brands, from our facility in New Delhi.</p>
            <p className="mt-3 font-serif text-lg text-olive italic">Your Vision. Our Expertise. Better Health. Together.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Request a Quote</Link>
              <Link to="/products" className="btn-outline">View Our Products</Link>
            </div>
          </div>
          <Picture name="hero" kind="range" alt="Ribbon blender at the Veda Biosciences facility" className="aspect-[4/3] rounded-lg" />
        </div>
      </section>

      <div className="bg-deep text-white">
        <ul className="wrap grid gap-3 py-5 text-[15px] font-semibold sm:grid-cols-2 lg:grid-cols-4">
          {['FSSAI Central Licensed', 'ISO 22000:2018 Food Safety', 'ISO 9001:2015 Quality', 'EU Halal Certified'].map((c) => <li key={c} className="flex items-center gap-2 lg:justify-center"><BadgeCheck size={20} className="text-[#b9d77a]" />{c}</li>)}
        </ul>
      </div>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Picture name="about" kind="capsules" alt="Research and development lab at Veda Biosciences" className="aspect-[4/3] rounded-lg" />
          <div>
            <Heading title="About Veda Biosciences" />
            <p className="leading-relaxed">We are a trusted third-party nutraceutical manufacturing company committed to high-quality, science-backed wellness solutions. We partner with brands to make nutraceutical, herbal, sports nutrition and functional health products with a strong focus on quality, compliance and consistency.</p>
            <Link to="/about" className="btn-outline mt-6">More about us</Link>
          </div>
        </div>
      </Section>

      <Section tint>
        <Heading center title="What we manufacture" intro="Choose a dosage form to see the products we make in it." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DOSAGE.map((d) => (
            <button key={d.title} onClick={() => pickFormat(d.filter)} className="group overflow-hidden rounded-lg border border-line bg-white text-left hover:border-olive">
              <Picture name={d.kind} kind={d.kind} alt={d.title} className="aspect-[16/10]" />
              <span className="block p-5">
                <span className="block font-serif text-xl font-semibold text-deep group-hover:text-olive">{d.title}</span>
                <span className="mt-1.5 block text-[15px] text-ink/70">{d.text}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-8 text-center">We also make tablets, sachets and custom private label products. <Link to="/manufacturing" className="font-semibold text-olive underline">See manufacturing</Link></p>
      </Section>

      {gallery.length >= 3 && (
        <Section>
          <Heading center title="Inside our facility" />
          <Gallery items={[gallery[2], gallery[3], gallery[5] ?? gallery[0]]} />
          <p className="mt-8 text-center"><Link to="/manufacturing" className="btn-outline">See the facility and video</Link></p>
        </Section>
      )}

      <Section>
        <Heading center title="Health categories" intro={`${PRODUCTS.length} formulations ready for your brand.`} />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button onClick={() => pickCategory(c)} className="flex w-full items-center justify-between gap-3 rounded-md bg-deep px-5 py-4 text-left font-semibold text-white hover:bg-olive">
                {c}<span className="text-sm font-normal text-white/75">{PRODUCTS.filter((p) => p.category === c).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Section tint>
        <Heading center title="Why partner with us" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([t, d]) => <article key={t} className="card"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-[15px] text-ink/70">{d}</p></article>)}
        </div>
        <div className="mt-10 text-center"><button onClick={() => go('/contact')} className="btn-primary">Start your project</button></div>
      </Section>
    </>
  );
}
