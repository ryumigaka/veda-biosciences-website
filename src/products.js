import { PRODUCTS } from './data.js';
import { CATEGORY_STYLE, slug } from './theme.js';

const images = import.meta.glob('./assets/products/*.webp', { eager: true, query: '?url', import: 'default' });
export const imageOf = (name) => images[`./assets/products/${slug(name)}.webp`];
export const byName = (name) => PRODUCTS.find((p) => p.name === name);
export const styleOf = (p) => CATEGORY_STYLE[p.category];

// "200 · 250 · 300 ml" -> ["200 ml", "250 ml", "300 ml"]
export function packSizes(p) {
  const parts = p.packs.split(' · ');
  const unit = parts.at(-1).match(/\s([a-z]+)$/i)?.[1];
  return parts.map((x) => (/[a-z]/i.test(x) || !unit ? x : `${x} ${unit}`));
}
