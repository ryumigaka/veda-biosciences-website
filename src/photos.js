// Any image added to assets/photos is picked up by its file name. See the README there.
const files = import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp,mp4}', { eager: true, query: '?url', import: 'default' });
const byName = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, '').toLowerCase(), url]));

export const photo = (name) => byName[name];
export const video = Object.entries(files).find(([p]) => p.endsWith('factory.mp4'))?.[1];
export const gallery = Object.keys(byName).filter((n) => /^factory-\d+$/.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((n) => byName[n]);
