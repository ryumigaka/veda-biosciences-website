import { photo } from '../photos.js';
import { PageHero, Block, Reveal, Ticks, Figure, Table, Link, ArrowLink } from '../components/ui.jsx';
import Certificates, { CERTS } from '../components/Certificates.jsx';
import { CONTACT } from '../data.js';
import FlagMarquee from '../components/FlagMarquee.jsx';

const Cards = ({ items, cols = 'md:grid-cols-2' }) => (
  <div className={`grid gap-4 ${cols}`}>{items.map(([t, d], i) => <Reveal key={t} delay={(i % 3) * 80} className="card lift"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p></Reveal>)}</div>
);

export function Story() {
  return (
    <>
      <PageHero crumb="About / Our Story" title="Our Story" intro="A nutraceutical manufacturer in New Delhi, built to help other brands grow." tabs={[['company', 'The company'], ['operate', 'How we operate'], ['today', 'Where we stand']]} />
      <Block id="company" num="01" title="The company">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <p className="leading-relaxed text-ink/75">Veda Biosciences began business in July 2025 in Bawana Industrial Area. We partner with brands to manufacture nutraceutical, herbal, sports nutrition and functional health products. Whether you are a startup or an established company, we support your growth with scalable manufacturing.</p>
          <Figure src={photo('factory-1-research-and-development-lab')} caption="R&D lab · illustrative visual" />
        </div>
      </Block>
      <Block id="operate" num="02" title="How we operate" tint>
        <Cards cols="md:grid-cols-4" items={[['Intake', 'Raw and packing materials are received into a dedicated store.'], ['Development', 'Formulations and samples are prepared in the R&D lab.'], ['Production', 'Blending, sieving and filling under GMP practices.'], ['Release', 'Quality checks and final inspection before dispatch.']]} />
      </Block>
      <Block id="today" num="03" title="Where we stand today">
        <Ticks items={['FSSAI Central License', 'ISO 22000:2018 and ISO 9001:2015', 'EU Halal certification', 'Udyam MSME registration']} />
        <div className="mt-6"><ArrowLink to="/quality">See the certificates</ArrowLink></div>
      </Block>
    </>
  );
}

export function Vision() {
  return (
    <>
      <PageHero crumb="About / Vision and Values" title="Vision and Values" intro="Your Vision. Our Expertise. Better Health. Together." tabs={[['mission', 'Mission and vision'], ['values', 'Our values']]} />
      <Block id="mission" num="01" title="Mission and vision">
        <Cards items={[['Our Mission', 'To empower wellness brands by delivering safe, effective, and high-quality nutraceutical manufacturing solutions through innovation, integrity, and excellence.'], ['Our Vision', 'To become a preferred and trusted manufacturing partner in the nutraceutical industry by setting new benchmarks in quality, reliability, and customer satisfaction.']]} />
      </Block>
      <Block id="values" num="02" title="Our values" tint>
        <Cards cols="md:grid-cols-3" items={[['Quality First', 'We prioritise uncompromised quality in every product we manufacture.'], ['Integrity & Transparency', 'We believe in honest partnerships and clear processes.'], ['Innovation', 'We continuously evolve through research, modern technology and improved formulations.'], ['Customer Commitment', 'We work closely with our clients to support their growth and success.'], ['Compliance & Responsibility', 'We follow industry standards and responsible manufacturing practices.']]} />
      </Block>
    </>
  );
}

export function Team() {
  return (
    <>
      <PageHero crumb="About / Our Teams" title="Our Teams" intro="The functions behind every batch." />
      <Block><Cards cols="md:grid-cols-2" items={[['Research & Development', 'Formulation, flavour, sampling and stability.'], ['Quality Assurance & Control', 'Checks on materials, process and finished goods.'], ['Production & Packing', 'Blending, sieving, filling and packing under GMP practices.'], ['Stores & Dispatch', 'Raw and packing materials, inspection and shipment.']]} />
        <Link to="/contact" className="btn-primary mt-8">Talk to our team</Link></Block>
    </>
  );
}

export function Quality() {
  return (
    <>
      <PageHero crumb="More / Quality and Certificates" title="Quality and Certificates" intro="Quality is not just a process. It is our responsibility." tabs={[['approach', 'Our approach'], ['held', 'Certifications held'], ['frames', 'Certificates'], ['testing', 'Quality checks']]} />
      <Block id="approach" num="01" title="Our Quality Policy">
        <div className="max-w-3xl"><Ticks items={['Maintaining the highest standards of Quality Assurance (QA) and Quality Control (QC) across all operations.', 'Complying with all applicable regulatory, statutory and food safety requirements, including FSSAI and GMP guidelines.', 'Continuously upgrading our manufacturing systems, technologies and processes to achieve operational excellence.', 'Building long-term trust with clients through transparency, reliability and product integrity.', 'Encouraging a quality-driven culture among employees through regular training, skill enhancement and accountability.', 'Promoting research, innovation and continuous improvement to develop advanced wellness and nutraceutical solutions.', 'Ensuring hygiene, safety and sustainability in our manufacturing environment and business practices.']} /></div>
      </Block>
      <Block id="held" num="02" title="Certifications held" tint>
        <Table caption="Licences and certificates" head={['Credential', 'Number', 'Valid up to']} rows={CERTS.filter((c) => c.no).map((c) => [c.name, c.no, c.valid ?? '—'])} />
      </Block>
      <Block id="frames" num="03" title="The certificates" intro="Open any frame to read the full document and check it with the issuer."><Certificates /></Block>
      <Block id="testing" num="04" title="Quality checks" tint>
        <Ticks items={['Incoming raw and packing material checks', 'In-process checks during blending and filling', 'Finished-product inspection before dispatch', 'Stability trials for new formulations']} />
      </Block>
    </>
  );
}

export function Global() {
  return (
    <>
      <PageHero crumb="More / Global Presence" title="Global Presence" intro="Manufacturing in India for brands at home and abroad." tabs={[['reach', 'Global reach'], ['india', 'Manufacturing from India'], ['why', 'For export brands']]} />
      <section id="reach" className="scroll-mt-28 bg-mist py-14 md:py-20">
        <Reveal className="wrap text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">Our reach is <span className="accent">global.</span></h2>
          <p className="mx-auto mt-3 mb-10 max-w-2xl text-ink/70">Grow your brand beyond India. Markets we can manufacture for include:</p>
          <FlagMarquee />
          <p className="mx-auto mt-10 max-w-2xl text-sm text-ink/70">Tell us your destination market early, so documentation, compliance and labelling can be planned.</p>
        </Reveal>
      </section>
      <Block id="india" num="02" title="Manufacturing from India">
        <div className="grid items-center gap-8 md:grid-cols-2"><p className="leading-relaxed text-ink/75">Our EU Halal certificate covers contract manufacturing, formulation, supply and export of nutraceuticals, dietary supplements and beverage premixes. Import rules differ by country, so tell us your destination market early.</p><Figure src={photo('factory-6-packing-area')} caption="Packing area" /></div>
      </Block>
      <Block id="why" num="03" title="What we bring to an export project" tint>
        <Ticks items={['FSSAI Central License', 'ISO 22000:2018 food safety management', 'Halal certification', 'Private labelling with your market’s artwork']} />
      </Block>
    </>
  );
}

export function WhoWeServe() {
  return (
    <>
      <PageHero crumb="More / Who We Serve" title="Who We Serve" intro="From a first product to an established range." />
      <Block><Cards items={[['Supplement startups', 'Launch with a catalogue formulation and flexible batch sizes.'], ['Established brands', 'Add formats such as gummies, effervescents or beverages to your range.'], ['Herbal and Ayurvedic brands', 'Capsules and powders built around botanicals like ashwagandha, moringa and spirulina.'], ['Exporters and distributors', 'Halal-certified production planned around your destination market.'], ['Gyms and fitness chains', 'Your own protein, amino and pre-workout line.'], ['Clinics and wellness retailers', 'Private label nutrition products for your customers.']]} />
        <Link to="/request-a-quote" className="btn-primary mt-8">Tell us who you are</Link></Block>
    </>
  );
}

export const FAQ = [
  ['Ordering and production', [['What is the minimum order quantity?', 'It depends on the product, format and packaging. Send us a brief for a specific figure.'], ['Which dosage forms do you offer?', 'Powders, ready-to-drink liquids, capsules, pectin gummies, effervescent tablets, softgels, tablets and sachets.'], ['How long does a first order take?', 'It depends on the formulation, packaging and artwork. We confirm a timeline with your quotation.']]],
  ['Formulation and labels', [['Can you develop a custom formulation?', 'Yes, including flavour profiles and stability trials.'], ['Do you help with packaging and artwork?', 'Yes. Pack sizes and packaging are agreed with you and you approve the artwork before production.'], ['What documents do you need?', 'GST, PAN and FSSAI details, followed by a signed manufacturing agreement.']]],
  ['Compliance and export', [['Which certifications do you hold?', 'FSSAI Central License, ISO 22000:2018, ISO 9001:2015, EU Halal and Udyam MSME registration.'], ['Can you manufacture for export?', 'Yes. Tell us your destination market early so documentation and labelling can be planned.']]],
];

export function Faq() {
  return (
    <>
      <PageHero crumb="More / FAQ" title="FAQ" intro="Questions brands ask before they start." />
      {FAQ.map(([group, list], i) => (
        <Block key={group} num={`0${i + 1}`} title={group} tint={i % 2}>
          <div className="max-w-3xl space-y-3">{list.map(([q, a]) => <details key={q} name="faq" className="rounded-2xl border border-line bg-white px-5"><summary className="py-4 font-semibold">{q}</summary><p className="pb-4 text-sm text-ink/70">{a}</p></details>)}</div>
        </Block>
      ))}
      <p className="wrap pb-10 text-sm">Still have a question? <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-olive underline">Ask us on WhatsApp</a>.</p>
    </>
  );
}
