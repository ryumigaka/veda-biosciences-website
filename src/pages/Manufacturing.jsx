import { photo, video, poster, gallery } from '../photos.js';
import { PageHero, Block, Reveal, Ticks, Figure, Table } from '../components/ui.jsx';

export function Facility() {
  const pick = gallery.filter((g) => !/store/i.test(g.caption)).slice(1, 5);
  return (
    <>
      <PageHero crumb="Manufacturing / Facility" title="Our Facility" intro="F-142, DSIIDC Phase-2, Bawana Industrial Area, New Delhi." tabs={[['built', 'Built for supplements'], ['equipment', 'Equipment'], ['capability', 'Capabilities'], ['walk', 'Lab film']]} />
      <Block id="built" num="01" title="Built for supplements">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <p className="leading-relaxed text-ink/75">Our unit has separate areas for research and development, raw and packing material storage, blending and sieving, and packing, with marked equipment zones and an easy-to-clean floor.</p>
          <Figure src={photo('hero')} caption="Ribbon blender · 3D cutaway" />
        </div>
      </Block>
      <Block id="equipment" num="02" title="Core equipment" tint>
        <Table caption="On the floor" head={['Equipment', 'What it does']} rows={[['Ribbon blender', 'Mixes powder blends uniformly'], ['Double cone blender', 'Gentle blending of free-flowing powders and granules'], ['Vibro sifter', 'Sieves material to a consistent particle size'], ['Humidity chamber', 'Holds samples under controlled conditions for stability studies'], ['Stainless steel work tables', 'Hygienic handling and packing']]} />
      </Block>
      <Block id="capability" num="03" title="Dosage forms we offer">
        <div className="flex flex-wrap gap-2">{['Powders & protein blends', 'Ready-to-drink beverages', 'Capsules', 'Pectin gummies', 'Effervescent tablets', 'Softgels', 'Tablets', 'Sachets', 'Custom private label & R&D'].map((x) => <Reveal key={x} className="rounded-full border border-line bg-mist px-4 py-2 text-sm font-semibold">{x}</Reveal>)}</div>
      </Block>
      <Block id="walk" num="04" title="Lab film and equipment" tint>
        <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr]">
          <figure className="mx-auto">
            <video src={video} poster={poster} controls muted playsInline preload="metadata" aria-label="Illustrative film of an R&D lab" className="mx-auto max-h-[34rem] max-w-full rounded-3xl bg-night shadow-xl" />
            <figcaption className="kicker mt-3 text-center text-ink/55">Illustrative visual</figcaption>
          </figure>
          <div className="grid gap-4 sm:grid-cols-2">{pick.map((g) => <Figure key={g.caption} src={g.src} caption={/packing|store/i.test(g.caption) ? g.caption : `${g.caption} · 3D illustration`} />)}</div>
        </div>
      </Block>
    </>
  );
}

const STEPS = [
  ['Product and formulation', 'Choose a catalogue formulation or brief us on a custom one.'],
  ['MOQ, pricing and packaging', 'We agree quantity, price, flavour, pack size and packaging.'],
  ['Agreement and KYC', 'The agreement is signed; GST, PAN and FSSAI documents are collected.'],
  ['Label and artwork approval', 'You review and approve the label.'],
  ['GMP manufacturing and QA testing', 'Your batch is produced with in-house quality control.'],
  ['Inspection and dispatch', 'Goods are inspected, packed and sent across India or for export.'],
];

export function Process() {
  return (
    <>
      <PageHero crumb="Manufacturing / Our Process" title="Our Process" intro="How a project moves from first conversation to dispatch." tabs={[['steps', 'Six steps'], ['roles', 'What each side brings']]} />
      <Block id="steps" num="01" title="How a project moves">
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map(([t, d], i) => <Reveal as="li" key={t} delay={(i % 3) * 100} className="card lift"><span className="font-display text-4xl font-extrabold text-leaf/60">0{i + 1}</span><h3 className="mt-3 font-bold">{t}</h3><p className="mt-1.5 text-sm text-ink/65">{d}</p></Reveal>)}
        </ol>
      </Block>
      <Block id="roles" num="02" title="What each side brings" tint>
        <Table caption="The partnership" head={['What you bring', 'What we manage']} rows={[['Brand name and identity', 'Manufacturing equipment and process'], ['Target customer and price point', 'Formulation support and sampling'], ['Artwork approval', 'Quality assurance and control'], ['Sales and marketing', 'Production, packing and dispatch']]} />
      </Block>
    </>
  );
}

export function RdLab() {
  return (
    <>
      <PageHero crumb="Manufacturing / R&D Lab" title="R&D Lab" intro="Where formulations, flavours and samples are worked out before production." tabs={[['inside', 'Inside the lab'], ['film', 'Lab film'], ['support', 'Formulation support']]} />
      <Block id="inside" num="01" title="Inside the lab">
        <div className="grid gap-5 md:grid-cols-2"><Figure src={photo('about')} caption="R&D · illustrative visual" /><Figure src={photo('factory-9-humidity-chamber')} caption="Humidity chamber · illustrative visual" /></div>
      </Block>
      <Block id="film" num="02" title="Lab film" tint>
        <figure className="mx-auto w-fit">
          <video src={video} poster={poster} controls muted playsInline preload="metadata" aria-label="Illustrative film of an R&D lab" className="max-h-[36rem] max-w-full rounded-3xl bg-night shadow-xl" />
          <figcaption className="kicker mt-3 text-center text-ink/55">Illustrative visual</figcaption>
        </figure>
      </Block>
      <Block id="support" num="03" title="What formulation support covers">
        <Ticks items={['Selecting ingredients and dosage form', 'Flavour and sweetener profiles', 'Sample preparation for your approval', 'Stability trials', 'Label content aligned with FSSAI requirements']} />
      </Block>
    </>
  );
}
