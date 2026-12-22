import { useEffect, useState } from 'react';
import { Phone, MessageCircle, Download } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Catalog from './components/Catalog.jsx';
import Contact from './components/Contact.jsx';
import { PageTitle } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Manufacturing from './pages/Manufacturing.jsx';
import Quality from './pages/Quality.jsx';
import { CONTACT, NAV } from './data.js';
import { go, usePath } from './router.js';
import catalogue from './assets/veda-catalogue.pdf';

export default function App() {
  const path = usePath();
  const [format, setFormat] = useState('All');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState('');
  const [forms, setForms] = useState([]);

  useEffect(() => {
    const label = NAV.find(([, to]) => to === path)?.[0];
    document.title = label && path !== '/' ? `${label} | Veda Biosciences` : 'Veda Biosciences | Third-Party Nutraceutical Manufacturer in India';
  }, [path]);

  const show = (f, c) => { setFormat(f); setCategory(c); setQuery(''); go('/products'); };
  const actions = {
    pickFormat: (f) => show(f, 'All'),
    pickCategory: (c) => show('All', c),
    pickDosage: (form) => { setForms((list) => (list.includes(form) ? list : [...list, form])); go('/contact'); },
  };

  const pages = {
    '/about': <About />,
    '/manufacturing': <Manufacturing {...actions} />,
    '/quality': <Quality />,
    '/products': (
      <>
        <PageTitle title="Our products" text="Every formulation can be made under your brand. Search by product or ingredient." />
        <div className="wrap pt-6">
          <a href={catalogue} download="Veda-Biosciences-Catalogue.pdf" className="btn-primary"><Download size={16} />Download catalogue (PDF)</a>
        </div>
        <Catalog {...{ format, setFormat, category, setCategory, query, setQuery }} onInquire={(p) => { setProduct(p.name); go('/contact'); }} />
      </>
    ),
    '/contact': (
      <>
        <PageTitle title="Contact us" text="Tell us what you want to make. We will come back to you on formulation, MOQ, pricing and packaging." />
        <Contact {...{ product, setProduct, forms, setForms }} />
      </>
    ),
  };

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1}>{pages[path] ?? <Home {...actions} />}</main>
      <Footer />
      <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3">
        <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${CONTACT.phone}`} className="grid size-13 place-items-center rounded-full bg-[#128C4B] text-white shadow-lg"><MessageCircle /></a>
        <a href={CONTACT.tel} aria-label={`Call ${CONTACT.phone}`} className="grid size-13 place-items-center rounded-full border border-line bg-white text-olive shadow-lg"><Phone /></a>
      </div>
    </>
  );
}
