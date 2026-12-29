// Renders one page to HTML at build time, so search engines get real content.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { SEO, SITE, NOT_FOUND } from './seo.js';
export { FAQ } from './pages/Company.jsx';
export { POSTS } from './pages/Articles.jsx';

export function render(path) {
  globalThis.__PATH__ = path;
  return renderToString(<App />);
}
