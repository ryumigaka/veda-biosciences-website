// Any image added to assets/photos is picked up by its file name. See the README there.
const files = import.meta.glob('./assets/photos/*.{jpg,jpeg,png,webp,mp4}', { eager: true, query: '?url', import: 'default' });
const byName = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, '').toLowerCase(), url]));

export const photo = (name) => byName[name];
export const video = Object.entries(files).find(([p]) => p.endsWith('factory.mp4'))?.[1];
export const poster = byName['factory-poster'];

// factory-2-ribbon-blender.jpg -> second in the gallery, captioned "Ribbon blender".
export const gallery = Object.keys(byName)
  .map((n) => n.match(/^factory-(\d+)(?:-(.+))?$/))
  .filter(Boolean)
  .sort((a, b) => a[1] - b[1])
  .map(([name, number, words]) => {
    const text = words?.replaceAll('-', ' ').replace(' and ', ' & ');
    return { src: byName[name], caption: text ? text[0].toUpperCase() + text.slice(1) : `Facility photo ${number}` };
  });

// R&D lab clip and its stills are illustrative visuals, not photographs.
export const rdVideo = Object.entries(files).find(([p]) => p.endsWith('/rd.mp4'))?.[1];
export const rdPoster = byName['rd-poster'];
