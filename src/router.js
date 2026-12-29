import { useEffect, useState } from 'react';

// Hosted site uses real paths (/products); the single-file preview opens from disk, so it uses #/products.
const hashMode = import.meta.env.MODE === 'singlefile';
// At build time there is no window; the prerenderer names the page in globalThis.__PATH__.
const read = () => (typeof window === 'undefined' ? globalThis.__PATH__ : hashMode ? window.location.hash.slice(1) : window.location.pathname) || '/';

export const href = (path) => (hashMode ? `#${path}` : path);

export function go(path) {
  if (read() !== path) window.history.pushState(null, '', href(path));
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

export function usePath() {
  const [path, setPath] = useState(read);
  useEffect(() => {
    const update = () => setPath(read());
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  return path;
}
