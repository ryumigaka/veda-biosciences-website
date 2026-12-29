import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data.js';
import { SERVICES } from '../site.js';
import { byName, styleOf, imageOf } from '../products.js';
import { KINDS } from '../kinds.js';
import { photo, video, poster } from '../photos.js';
import { Link, Reveal, CountUp, Ticks, ArrowLink, Block, Figure } from '../components/ui.jsx';
import Viewer from '../components/Viewer.jsx';
import Certificates from '../components/Certificates.jsx';
import catalogue from '../assets/veda-catalogue.pdf';

const HERO = [['Protein', 'Whey Protein Isolate (82.35% Protein)'], ['Beverage', 'Collagen Water'], ['Gummies', 'Sleep Gummies'], ['Capsules', 'PCOS Balance'], ['Softgels', 'Omega-3 Fish Oil Softgels']];

function Hero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % HERO.length), 4500);
    return () => clearInterval(id);
  }, [auto]);
  const p = byName(HERO[i][1]);
  const design = useMemo(() => ({ kind: KINDS[p.format], brand: 'Your Brand', name: p.name, sub: p.benefits[0], size: p.packs, ...styleOf(p) }), [p]);
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {video && <video src={video} poster={poster} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} className="absolute inset-0 size-full object-cover opacity-20 blur-[2px] motion-reduce:hidden" />}
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/40" />
      <div className="wrap relative grid min-h-[40rem] items-center gap-6 pt-28 pb-10 lg:grid-cols-2">
        <div>
          <p className="kicker animate-[rise_.7s_ease_both] text-leaf">Third-party manufacturer · New Delhi</p>
          <h1 className="mt-4 animate-[rise_.8s_.1s_ease_both] text-4xl leading-[1.08] font-extrabold md:text-6xl">Nutraceutical manufacturing, made for your brand.</h1>
          <p className="mt-5 max-w-md animate-[rise_.8s_.2s_ease_both] text-white/70">Protein, capsules, gummies, softgels, effervescents and ready-to-drink beverages. Launch and grow a supplement brand without owning a factory.</p>
          <div className="mt-8 flex animate-[rise_.8s_.3s_ease_both] flex-wrap gap-3">
            <Link to="/request-a-quote" className="btn-light">Request a Quote<ArrowRight size={15} /></Link>
            <a href={catalogue} download="Veda-Biosciences-Catalogue.pdf" className="btn border border-white/25 bg-white/10 hover:bg-white/20">Download Company Profile<Download size={15} /></a>
          </div>
        </div>
        <div className="h-80 bg-[radial-gradient(circle_at_50%_55%,rgb(127_166_46/0.4),transparent_60%)] sm:h-[28rem]">
          <Viewer design={design} label={p.name} fallback={imageOf(p.name)} />
        </div>
      </div>
      <div className="wrap relative flex flex-wrap gap-2 pb-6">
        {HERO.map(([label], n) => (
          <button key={label} onClick={() => { setI(n); setAuto(false); }} aria-pressed={n === i} className={`kicker border-b-2 px-2 py-2 transition ${n === i ? 'border-leaf text-white' : 'border-white/15 text-white/50 hover:text-white'}`}>0{n + 1} {label}</button>
        ))}
      </div>
    </section>
  );
}

const STATS = [[PRODUCTS.length, 'Ready formulations'], [8, 'Dosage forms'], [CATEGORIES.length, 'Product categories'], [5, 'Licences & certificates']];
const BADGES = ['FSSAI Central Licensed', 'ISO 22000:2018 Food Safety', 'ISO 9001:2015 Quality', 'EU Halal Certified', 'Udyam MSME Registered', 'GMP practices'];
const MODEL_IMAGES = ['Whey Protein Fusion (80% Protein)', 'Ashwagandha KSM-66 Gummies', 'Multivitamin & Mineral + Ginseng', 'Vitamin D3 + K2 Softgels'];

export default function Home({ openCategory }) {
  return (
    <>
      <Hero />
      <dl className="grid grid-cols-2 bg-night text-white lg:grid-cols-4">
        {STATS.map(([n, l]) => <div key={l} className="flex flex-col-reverse border-t border-l border-white/10 px-6 py-5"><dt className="kicker text-white/50">{l}</dt><dd className="font-display text-3xl font-extrabold"><CountUp to={n} /></dd></div>)}
      </dl>
      <div className="overflow-hidden border-b border-line py-3" aria-label="Certifications">
        <ul className="flex w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
          {[...BADGES, ...BADGES, ...BADGES, ...BADGES].map((b, i) => <li key={i} aria-hidden={i >= BADGES.length} className="kicker flex items-center gap-2 px-6 text-ink/60"><span className="size-1.5 rounded-full bg-leaf" />{b}</li>)}
        </ul>
      </div>

      <Block>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Figure src={photo('about')} caption="R&D · illustrative visual" />
          <Reveal>
            <h2 className="text-3xl font-extrabold">A manufacturing partner for your brand. <span className="accent">From idea to dispatch.</span></h2>
            <p className="mt-4 mb-5 text-ink/70">Veda Biosciences is a third-party nutraceutical manufacturer. We make nutraceutical, herbal, sports nutrition and functional health products with a strong focus on quality, compliance and consistency.</p>
            <Ticks items={['Private labelling under your brand name', 'Custom formulations, flavours and packaging', 'Flexible batch sizes for new and established brands']} />
            <div className="mt-6"><ArrowLink to="/our-story">Read our story</ArrowLink></div>
          </Reveal>
        </div>
      </Block>

      <Block tint title={<>What we do. <span className="accent">Four production models.</span></>}>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 90}>
              <Link to={`/services/${s.slug}`} className="lift group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
                <span className="block bg-[#e9f0e1]"><img src={imageOf(MODEL_IMAGES[i])} alt="" loading="lazy" className="aspect-square w-full object-contain transition duration-700 group-hover:scale-110" /></span>
                <span className="block grow p-5"><span className="block font-display font-bold">{s.name}</span><span className="mt-1.5 block text-sm text-ink/65">{s.short}</span><span className="mt-4 flex items-center gap-1 text-sm font-semibold text-olive">Learn more<ArrowRight size={14} /></span></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Block>

      <section className="py-14">
        <Reveal className="wrap">
          <div className="grid overflow-hidden rounded-3xl bg-night text-white md:grid-cols-2">
            <figure className="relative">
              <img src={photo('factory-3-double-cone-blender')} alt="3D illustration of our double cone blender" loading="lazy" className="size-full max-h-[28rem] object-cover" />
              <figcaption className="kicker absolute bottom-3 left-3 rounded-full bg-night/75 px-3 py-1.5">Double cone blender · 3D illustration</figcaption>
            </figure>
            <div className="p-8 md:p-10">
              <h2 className="text-3xl font-extrabold">Inside the facility. <span className="text-leaf">Built for supplements.</span></h2>
              <p className="mt-4 mb-6 text-sm text-white/65">Dedicated areas for development, blending, packing and material storage in Bawana Industrial Area.</p>
              <div className="[&_svg]:text-leaf"><Ticks items={['Ribbon and double cone blenders', 'Vibro sifter', 'In-house R&D lab with humidity chamber', 'Separate packing area and material store']} /></div>
              <div className="mt-6"><ArrowLink to="/facility" className="text-white">See the facility</ArrowLink></div>
            </div>
          </div>
        </Reveal>
      </section>

      <Block title={<>{PRODUCTS.length} formulations. <span className="accent">{CATEGORIES.length} categories.</span></>} intro="Ready recipes you can launch under your own brand, or use as the starting point for your own.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => {
            const list = PRODUCTS.filter((p) => p.category === c);
            return (
              <Reveal key={c} delay={(i % 3) * 70}>
                <button onClick={() => openCategory(c)} className="lift group flex w-full items-center gap-4 rounded-2xl border border-line bg-white p-4 text-left">
                  <img src={imageOf(list[0].name)} alt="" loading="lazy" className="size-24 shrink-0 rounded-xl bg-mist object-contain transition duration-500 group-hover:scale-110" />
                  <span><span className="kicker block text-leaf">{String(i + 1).padStart(2, '0')} / {CATEGORIES.length}</span><span className="block font-display font-bold">{c}</span><span className="text-xs text-ink/55">{list.length} products</span></span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Block>

      <Block tint title={<>Accredited and <span className="accent">on the record.</span></>} intro="Open any frame to read the full document.">
        <Certificates />
      </Block>
    </>
  );
}
