// Page map used by the header, footer, breadcrumbs and sitemap.
export const SERVICES = [
  { slug: 'contract-manufacturing', name: 'Contract Manufacturing', short: 'Your recipe, our production.' },
  { slug: 'private-label', name: 'Private Label', short: 'A ready formulation, under your brand.' },
  { slug: 'custom-formulation', name: 'Custom Formulation (OEM / ODM)', short: 'A product developed around your brief.' },
  { slug: 'export', name: 'Export-Ready Production', short: 'Planned with your destination market in mind.' },
];

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Products', items: [['Product Categories', '/products'], ['Ingredient Library', '/ingredients']] },
  { label: 'Services', to: '/services' },
  { label: 'Manufacturing', items: [['Facility', '/facility'], ['Our Process', '/process'], ['R&D Lab', '/rd-lab']] },
  { label: 'About', items: [['Our Story', '/our-story'], ['Vision and Values', '/vision-values'], ['Our Teams', '/team']] },
  { label: 'More', items: [['Quality and Certificates', '/quality'], ['Global Presence', '/global-presence'], ['Who We Serve', '/who-we-serve'], ['FAQ', '/faq'], ['Blog', '/blog'], ['News', '/news']] },
];

export const FOOTER = [
  ['Company', [['Our Story', '/our-story'], ['Vision and Values', '/vision-values'], ['Our Teams', '/team'], ['Who We Serve', '/who-we-serve'], ['News', '/news'], ['Blog', '/blog']]],
  ['Manufacturing', [['Facility', '/facility'], ['Our Process', '/process'], ['R&D Lab', '/rd-lab'], ['Quality and Certificates', '/quality'], ['Global Presence', '/global-presence']]],
  ['Products', [['Product Categories', '/products'], ['Ingredient Library', '/ingredients'], ['Services', '/services']]],
  ['Support', [['FAQ', '/faq'], ['Contact', '/contact'], ['Request a Quote', '/request-a-quote'], ['Sitemap', '/sitemap']]],
];

export const sectionOf = (path) => NAV.find((n) => n.to === path || n.items?.some(([, to]) => to === path))?.label;
