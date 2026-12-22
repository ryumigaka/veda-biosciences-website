import { useEffect, useState } from 'react';

// Hosted site uses real paths (/products); the single-file preview opens from disk, so it uses #/products.
const hashMode = import.meta.env.MODE === 'singlefile';
const read = () => (hashMode ? window.location.hash.slice(1) : window.location.pathname) || '/';

export const href = (path) => (hashMode ? `#${path}` : path);

export function go(path) {
  window.history.pushState(null, '', href(path));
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
