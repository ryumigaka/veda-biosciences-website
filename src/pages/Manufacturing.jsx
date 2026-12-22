import { ChevronDown } from 'lucide-react';
import { PageTitle, Section, Heading, Gallery } from '../components/ui.jsx';
import { DOSAGE, MORE_FORMATS, STEPS } from '../content.js';
import { gallery, video, poster } from '../photos.js';

const FAQS = [
  ['Can you develop a custom formulation?', 'Yes. We offer customised formulations and private labelling, including flavour profiles and stability trials.'],
  ['What is the minimum order quantity?', 'It depends on the product, format and packaging. Batch sizes are flexible; send an enquiry for a specific figure.'],
  ['Do you help with packaging and artwork?', 'Yes. Pack sizes and packaging are finalised with you, and you approve the label artwork before production.'],
  ['Can you manufacture for export?', 'Our EU Halal certificate covers contract manufacturing and export of nutraceuticals, dietary supplements and beverage premixes. Tell us your destination market early.'],
  ['What documents are needed to start?', 'GST, PAN and FSSAI details, followed by a signed manufacturing agreement.'],
];

export default function Manufacturing({ pickFormat, pickDosage }) {
  return (
    <>
      <PageTitle title="Manufacturing" text="Nine dosage forms, private labelling and a clear process from idea to dispatch." />
      <Section>
        <Heading title="Dosage forms" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DOSAGE.map((d) => (
            <article key={d.title} className="card flex flex-col">
              <h3 className="text-xl font-semibold">{d.title}</h3>
              <p className="mt-2 mb-5 text-[15px] text-ink/70">{d.text}</p>
              <button onClick={() => pickFormat(d.filter)} aria-label={`View products: ${d.title}`} className="btn-outline mt-auto self-start">View products</button>
            </article>
          ))}
          {MORE_FORMATS.map(([t, form, text]) => (
            <article key={t} className="card flex flex-col">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2 mb-5 text-[15px] text-ink/70">{text}</p>
              <button onClick={() => pickDosage(form)} aria-label={`Enquire: ${t}`} className="btn-outline mt-auto self-start">Enquire</button>
            </article>
          ))}
        </div>
      </Section>

      {(gallery.length > 0 || video) && (
        <Section>
          <Heading title="Inside our facility" intro="Our blending, sieving, packing, storage and R&D areas in Bawana, New Delhi." />
          {video && (
            <figure className="mb-10 flex flex-col items-center">
              <video src={video} poster={poster} controls muted playsInline preload="metadata" aria-label="Walkthrough of the Veda Biosciences facility" className="max-h-[36rem] max-w-full rounded-lg bg-black" />
              <figcaption className="mt-2 text-[15px] text-ink/70">Facility walkthrough (no sound)</figcaption>
            </figure>
          )}
          <Gallery items={gallery} />
        </Section>
      )}

      <Section tint>
        <Heading title="How we work with you" />
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-olive font-semibold text-white">{i + 1}</span>
              <span><span className="block font-serif text-lg font-semibold text-deep">{t}</span><span className="text-ink/70">{d}</span></span>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <Heading title="Common questions" />
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {FAQS.map(([q, a]) => (
            <details key={q} name="faq" className="group">
              <summary className="flex list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown size={18} className="shrink-0 text-olive group-open:rotate-180" /></summary>
              <p className="pb-4 text-ink/75">{a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
