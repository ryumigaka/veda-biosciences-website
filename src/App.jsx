import { useState } from 'react';
import { Phone, MessageCircle, Download, FileText } from 'lucide-react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import { About, Dosage, Why, Process, Quality, Faqs } from './components/Sections.jsx';
import Catalog from './components/Catalog.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { Modal, scrollToId } from './components/ui.jsx';
import { CATEGORIES, CONTACT } from './data.js';
import catalogue from './assets/veda-catalogue.pdf';

export default function App() {
  const [format, setFormat] = useState('All');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState('');
  const [forms, setForms] = useState([]);
  const [catalogueOpen, setCatalogueOpen] = useState(false);

  const inquire = (p) => {
    setProduct(p.name);
    scrollToId('contact');
  };

  const pickDosage = (d) => {
    if (d.filter) {
      setFormat(d.filter); setCategory('All'); setQuery('');
      scrollToId('catalog');
    } else {
      // No stock formulations for this format yet: go straight to the enquiry form.
      setForms((f) => (f.includes(d.form) ? f : [...f, d.form]));
      scrollToId('contact');
    }
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Nav onCatalogue={() => setCatalogueOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Dosage onPick={pickDosage} />
        <Catalog {...{ format, setFormat, category, setCategory, query, setQuery }} onInquire={inquire} />
        <Certifications />
        <Quality />
        <Why />
        <Process />
        <Faqs />
        <Contact {...{ product, setProduct, forms, setForms }} />
      </main>
      <Footer />

      <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3">
        <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${CONTACT.phone}`} className="grid size-13 place-items-center rounded-full bg-[#128C4B] text-white shadow-xl transition hover:scale-105"><MessageCircle /></a>
        <a href={CONTACT.tel} aria-label={`Call ${CONTACT.phone}`} className="grid size-13 place-items-center rounded-full border border-line bg-white text-olive shadow-xl transition hover:scale-105"><Phone /></a>
      </div>

      <Modal open={catalogueOpen} onClose={() => setCatalogueOpen(false)} title="Product Catalogue">
        <p className="text-sm text-ink/70">The Veda Biosciences catalogue (PDF, 12 pages) covers our company profile and these product ranges:</p>
        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CATEGORIES.map((c) => <li key={c} className="flex items-center gap-2 text-sm"><FileText size={15} className="shrink-0 text-olive" />{c}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={catalogue} download="Veda-Biosciences-Catalogue.pdf" className="btn-primary"><Download size={16} />Download PDF</a>
          <a href={`${CONTACT.whatsapp}?text=${encodeURIComponent('Hello Veda Biosciences, please share your latest product catalogue.')}`} target="_blank" rel="noreferrer" className="btn-outline">Request on WhatsApp</a>
        </div>
      </Modal>
    </>
  );
}
