import { Check } from 'lucide-react';
import { PageTitle, Section, Heading } from '../components/ui.jsx';
import Certifications from '../components/Certifications.jsx';

const PILLARS = [
  'Maintaining the highest standards of Quality Assurance (QA) and Quality Control (QC) across all operations.',
  'Complying with all applicable regulatory, statutory and food safety requirements, including FSSAI and GMP guidelines.',
  'Continuously upgrading our manufacturing systems, technologies and processes to achieve operational excellence.',
  'Building long-term trust with clients through transparency, reliability and product integrity.',
  'Encouraging a quality-driven culture among employees through regular training, skill enhancement and accountability.',
  'Promoting research, innovation and continuous improvement to develop advanced wellness and nutraceutical solutions.',
  'Ensuring hygiene, safety and sustainability in our manufacturing environment and business practices.',
];

export default function Quality() {
  return (
    <>
      <PageTitle title="Quality & certificates" text="Quality is not just a process. It is our responsibility." />
      <Section tint>
        <Heading title="Our Quality Policy" intro="Veda Biosciences is committed to delivering high-quality nutraceutical, functional beverage and wellness products that consistently meet customer expectations, regulatory requirements and international quality standards. We are committed to:" />
        <ul className="max-w-3xl space-y-4">
          {PILLARS.map((p) => <li key={p} className="flex gap-3"><Check size={20} className="mt-1 shrink-0 text-olive" />{p}</li>)}
        </ul>
      </Section>
      <Certifications />
    </>
  );
}
