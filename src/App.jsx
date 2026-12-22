import { useEffect, useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CtaBand from './components/CtaBand.jsx';
import Studio from './components/Studio.jsx';
import Contact from './components/Contact.jsx';
import { PageHero } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import { Products, Ingredients } from './pages/Products.jsx';
import { Services, ServiceDetail } from './pages/Services.jsx';
import { Facility, Process, RdLab } from './pages/Manufacturing.jsx';
import { Story, Vision, Team, Quality, Global, WhoWeServe, Faq } from './pages/Company.jsx';
import { Blog, Post, News, Legal, Sitemap, POSTS } from './pages/Articles.jsx';
import { CONTACT, PRODUCTS } from './data.js';
import { SERVICES } from './site.js';
import { go, usePath } from './router.js';

export default function App() {
  const path = usePath();
  const [filter, setFilter] = useState({ category: 'All', format: 'All', query: '' });
  const [product, setProduct] = useState('');
  const [notes, setNotes] = useState('');
  const [forms, setForms] = useState([]);
  const [choice, setChoice] = useState(PRODUCTS[0].name);

  const quote = (next) => { setProduct(next.product); if (next.notes !== undefined) setNotes(next.notes); go('/request-a-quote'); };
  const openProducts = () => go('/products');
  const contact = (title, crumb) => ({
    title,
    view: (
      <>
        <PageHero crumb={crumb} title={title} intro="Tell us what you want to make. We will come back to you on formulation, MOQ, pricing and packaging." />
        <Contact {...{ product, setProduct, forms, setForms, notes, setNotes }} />
      </>
    ),
    bare: true,
  });

  const routes = {
    '/': { title: '', view: <Home openCategory={(category) => { setFilter({ category, format: 'All', query: '' }); openProducts(); }} /> },
    '/products': { title: 'Product Categories', view: <Products {...{ filter, setFilter }} onInquire={(p) => quote({ product: p.name })} onDesign={(p) => { setChoice(p.name); document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }); }} /> },
    '/ingredients': { title: 'Ingredient Library', view: <Ingredients {...{ setFilter, openProducts }} /> },
    '/services': { title: 'Services', view: <Services /> },
    '/facility': { title: 'Facility', view: <Facility /> },
    '/process': { title: 'Our Process', view: <Process /> },
    '/rd-lab': { title: 'R&D Lab', view: <RdLab /> },
    '/our-story': { title: 'Our Story', view: <Story /> },
    '/vision-values': { title: 'Vision and Values', view: <Vision /> },
    '/team': { title: 'Our Teams', view: <Team /> },
    '/quality': { title: 'Quality and Certificates', view: <Quality /> },
    '/global-presence': { title: 'Global Presence', view: <Global /> },
    '/who-we-serve': { title: 'Who We Serve', view: <WhoWeServe /> },
    '/faq': { title: 'FAQ', view: <Faq /> },
    '/blog': { title: 'Blog', view: <Blog /> },
    '/news': { title: 'News', view: <News /> },
    '/privacy': { title: 'Privacy Policy', view: <Legal kind="privacy" />, bare: true },
    '/terms': { title: 'Terms and Conditions', view: <Legal kind="terms" />, bare: true },
    '/sitemap': { title: 'Sitemap', view: <Sitemap extra={[['All services', '/services'], ...SERVICES.map((s) => [s.name, `/services/${s.slug}`])]} />, bare: true },
    '/contact': contact('Contact Us', 'Contact'),
    '/request-a-quote': contact('Request a Quote', 'Request a Quote'),
    ...Object.fromEntries(SERVICES.map((s) => [`/services/${s.slug}`, { title: s.name, view: <ServiceDetail id={s.slug} /> }])),
    ...Object.fromEntries(POSTS.map((p) => [`/blog/${p.slug}`, { title: p.title, view: <Post post={p} /> }])),
  };
  const page = routes[path.replace(/(.)\/$/, '$1')] ?? { title: 'Page not found', view: <PageHero crumb="404" title="Page not found" intro="Use the menu above to find what you need." /> };

  useEffect(() => {
    document.title = page.title ? `${page.title} | Veda Biosciences` : 'Veda Biosciences | Third-Party Nutraceutical Manufacturer in India';
  }, [page.title]);

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:m-2 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1} key={path}>
        {page.view}
        {!page.bare && <><CtaBand /><Studio choice={choice} setChoice={setChoice} onQuote={quote} /></>}
      </main>
      <Footer />
      <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3">
        <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${CONTACT.phone}`} className="grid size-12 place-items-center rounded-full bg-[#128C4B] text-white shadow-lg transition hover:scale-110"><MessageCircle /></a>
        <a href={CONTACT.tel} aria-label={`Call ${CONTACT.phone}`} className="grid size-12 place-items-center rounded-full border border-line bg-white text-olive shadow-lg transition hover:scale-110"><Phone /></a>
      </div>
    </>
  );
}
