// Pack colour and flavour tint per catalogue category.
export const CATEGORY_STYLE = {
  'Muscle Care & Sports': { color: '#1d3b2a', liquid: '#c9a36a' },
  'Functional Beverages (RTD)': { color: '#2f6b3f', liquid: '#b9d77a' },
  "Women's Care": { color: '#8e3a63', liquid: '#e58aa6' },
  'Weight Management': { color: '#2c6e63', liquid: '#9bcf8f' },
  'General Health & Wellness': { color: '#33557d', liquid: '#e7b04b' },
  'Natural Origin (Herbal)': { color: '#4F6D1F', liquid: '#7FA62E' },
  Superfoods: { color: '#7a2f45', liquid: '#8d1f43' },
  'Effervescent Tablets': { color: '#c46a12', liquid: '#f4a63b' },
  'Gummies (Pectin-Based)': { color: '#5b2a6e', liquid: '#b8324f' },
  Softgels: { color: '#8a5a12', liquid: '#f0b429' },
  'Kids & Joint Care': { color: '#1f6f8b', liquid: '#e9a15c' },
};
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
