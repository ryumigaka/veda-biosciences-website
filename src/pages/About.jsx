import { PageTitle, Section, Heading, Picture } from '../components/ui.jsx';

const VALUES = [
  ['Quality First', 'We prioritise uncompromised quality in every product we manufacture.'],
  ['Integrity & Transparency', 'We believe in honest partnerships and clear processes.'],
  ['Innovation', 'We continuously evolve through research, modern technology and improved formulations.'],
  ['Customer Commitment', 'We work closely with our clients to support their growth and success.'],
  ['Compliance & Responsibility', 'We follow industry standards and responsible manufacturing practices.'],
];

export default function About() {
  return (
    <>
      <PageTitle title="About us" text="A third-party nutraceutical manufacturer in Bawana Industrial Area, New Delhi." />
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-4 leading-relaxed">
            <p>Veda Biosciences is a trusted third-party nutraceutical manufacturing company committed to delivering high-quality, science-backed wellness solutions.</p>
            <p>We partner with brands to manufacture nutraceutical, herbal, sports nutrition and functional health products with a strong focus on quality, compliance and consistency.</p>
            <p>Whether you are a startup or an established company, we support your growth with scalable manufacturing solutions.</p>
          </div>
          <Picture name="about" kind="range" alt="Research and development lab at Veda Biosciences" className="aspect-[4/3] rounded-lg" />
        </div>
      </Section>
      <Section tint>
        <div className="grid gap-5 md:grid-cols-2">
          {[['Our Mission', 'To empower wellness brands by delivering safe, effective, and high-quality nutraceutical manufacturing solutions through innovation, integrity, and excellence.'],
            ['Our Vision', 'To become a preferred and trusted manufacturing partner in the nutraceutical industry by setting new benchmarks in quality, reliability, and customer satisfaction.']].map(([t, d]) => (
            <article key={t} className="card md:p-8"><h2 className="text-2xl font-semibold">{t}</h2><p className="mt-3 leading-relaxed">{d}</p></article>
          ))}
        </div>
      </Section>
      <Section>
        <Heading title="Our values" />
        <dl className="divide-y divide-line border-y border-line">
          {VALUES.map(([t, d]) => <div key={t} className="grid gap-1 py-5 md:grid-cols-[16rem_1fr]"><dt className="font-serif text-lg font-semibold text-olive">{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </Section>
    </>
  );
}
