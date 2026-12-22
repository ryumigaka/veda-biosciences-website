import { PageHero, Block, Reveal, Link, ArrowLink } from '../components/ui.jsx';
import { imageOf } from '../products.js';
import { NAV } from '../site.js';

export const POSTS = [
  { slug: 'starting-a-supplement-brand', title: 'Starting a supplement brand with a third-party manufacturer', image: 'Whey Protein Isolate (82.35% Protein)', intro: 'What to settle before your first order.', body: [['Choose one clear product', 'Start with a single product for a defined customer. One well-made item is easier to launch, stock and explain than a wide range.'], ['Get your paperwork ready', 'Manufacturers will ask for business documents such as GST and PAN, and food businesses need the appropriate FSSAI registration or licence.'], ['Plan the label early', 'Label content is regulated. Agree ingredients, claims and artwork well before production is scheduled.']] },
  { slug: 'choosing-a-dosage-form', title: 'Powder, capsule, gummy or drink: choosing a dosage form', image: 'Sleep Gummies', intro: 'The format shapes cost, taste and how people use a product.', body: [['Powders', 'Suit larger servings such as protein and amino acids, where flavour matters.'], ['Capsules and softgels', 'Capsules suit dry ingredients and herbal powders; softgels suit oils such as fish oil.'], ['Gummies, effervescents and drinks', 'Easy and pleasant to take, with less room for high doses. Stability and sugar content need attention.']] },
  { slug: 'checking-a-manufacturer', title: 'How to check a nutraceutical manufacturer before you sign', image: 'Multivitamin & Mineral + Ginseng', intro: 'A short due-diligence list.', body: [['Verify licences', 'Ask for the FSSAI licence number and check it on the FoSCoS portal. Check certificate numbers with the issuing body.'], ['See the facility', 'Visit, or ask for a walkthrough of storage, production and quality areas.'], ['Put it in writing', 'Agree quality specifications, ownership of formulations, timelines and what happens if a batch fails.']] },
];
const NEWS = [
  ['12 November 2026', 'Halal certification received', 'Registered by EU Certification Limited for nutraceuticals, dietary supplements and beverage premixes.'],
  ['17 February 2026', 'ISO 22000:2018 and ISO 9001:2015 certified', 'Food safety and quality management systems certified by Toris Management.'],
  ['19 January 2026', 'Udyam MSME registration', 'Registered as a manufacturing enterprise with the Ministry of MSME.'],
  ['21 November 2025', 'FSSAI Central License issued', 'Licensed to manufacture food, health supplements and nutraceuticals.'],
];

export function Blog() {
  return (
    <>
      <PageHero crumb="More / Blog" title="Blog" intro="Practical notes for people building a supplement brand." />
      <Block><div className="grid gap-5 md:grid-cols-3">{POSTS.map((p, i) => <Reveal key={p.slug} delay={i * 90}><Link to={`/blog/${p.slug}`} className="lift block h-full overflow-hidden rounded-3xl border border-line"><img src={imageOf(p.image)} alt="" className="aspect-[4/3] w-full bg-mist object-contain" /><span className="block p-5"><span className="block font-display font-bold">{p.title}</span><span className="mt-2 block text-sm text-ink/65">{p.intro}</span></span></Link></Reveal>)}</div></Block>
    </>
  );
}

export function Post({ post }) {
  return (
    <>
      <PageHero crumb={<><Link to="/blog">Blog</Link></>} title={post.title} intro={post.intro} />
      <Block><article className="max-w-2xl space-y-8">{post.body.map(([h, t]) => <Reveal key={h}><h2 className="text-xl font-bold">{h}</h2><p className="mt-2 leading-relaxed text-ink/75">{t}</p></Reveal>)}<ArrowLink to="/blog">All articles</ArrowLink></article></Block>
    </>
  );
}

export function News() {
  return (
    <>
      <PageHero crumb="More / News" title="News" intro="Company milestones." />
      <Block><ol className="max-w-3xl border-l-2 border-line">{NEWS.map(([d, t, x]) => <Reveal as="li" key={t} className="relative pb-8 pl-6 before:absolute before:top-1.5 before:-left-[7px] before:size-3 before:rounded-full before:bg-olive"><p className="kicker text-olive">{d}</p><h2 className="mt-1 text-lg font-bold">{t}</h2><p className="text-sm text-ink/65">{x}</p></Reveal>)}</ol></Block>
    </>
  );
}

const LEGAL = {
  privacy: ['Privacy Policy', [['What we collect', 'This website has no server-side forms. The enquiry form only prepares a message in your browser, which you choose to send by WhatsApp or email.'], ['Information you send us', 'Details you send are used to reply to your enquiry and discuss your project. We do not sell them.'], ['Third parties', 'WhatsApp, your email provider, Google Maps and our website host have their own privacy policies.'], ['Your requests', 'Email info@vedabiosciences.com to ask what we hold about you, or to have it corrected or deleted.']]],
  terms: ['Terms and Conditions', [['Website content', 'Information here is general and may change. It is not an offer; terms of any order are set out in a written agreement.'], ['Product information', 'Products are health supplements and foods, not medicines. Images and pack designs are illustrative.'], ['Design tool', 'The design preview does not reserve a brand name or check trademark rights. You are responsible for the right to use any name or artwork you give us.'], ['Ownership', 'The Veda Biosciences name, logo, catalogue and certificates belong to Veda Biosciences.']]],
};

export function Legal({ kind }) {
  const [title, parts] = LEGAL[kind];
  return (
    <>
      <PageHero crumb={title} title={title} intro="How this website works and what to expect." />
      <Block><div className="max-w-2xl space-y-6">{parts.map(([h, t]) => <div key={h}><h2 className="text-lg font-bold">{h}</h2><p className="mt-1 text-ink/75">{t}</p></div>)}</div></Block>
    </>
  );
}

export function Sitemap({ extra }) {
  const groups = [...NAV.filter((n) => n.items).map((n) => [n.label, n.items]), ['Services', extra], ['Articles', POSTS.map((p) => [p.title, `/blog/${p.slug}`])], ['Other', [['Home', '/'], ['Contact', '/contact'], ['Request a Quote', '/request-a-quote'], ['Privacy Policy', '/privacy'], ['Terms and Conditions', '/terms']]]];
  return (
    <>
      <PageHero crumb="Sitemap" title="Sitemap" intro="Every page on this site." />
      <Block><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{groups.map(([g, links]) => <div key={g}><h2 className="mb-3 font-bold">{g}</h2><ul className="space-y-2 text-sm">{links.map(([l, to]) => <li key={to}><Link to={to} className="hover:text-olive">{l}</Link></li>)}</ul></div>)}</div></Block>
    </>
  );
}
