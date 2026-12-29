# Veda Biosciences website

Website for Veda Biosciences, a third-party nutraceutical manufacturer in New Delhi.
React, Vite, Tailwind CSS and three.js.

```bash
npm install
npm run dev              # local development
npm run build            # hosted build in dist/: one HTML file per page, sitemap.xml and robots.txt
npm run build:preview    # single HTML file in dist-preview/ that opens offline
npm run render:products  # re-create the product images (needs Playwright + Chromium)
npm run render:machines  # re-create the machine illustrations
```

## Where to change things

| What | File |
| --- | --- |
| Phone, email, address, products | `src/data.js` |
| Page titles and search descriptions | `src/seo.js` |
| Menu and footer links | `src/site.js` |
| Page text | `src/pages/` |
| Factory photos and video | `src/assets/photos/` |
| Certificates | `src/assets/certs/`, `src/components/Certificates.jsx` |
| 3D packs and labels | `src/three/pack.js`, colours in `src/theme.js` |

Product and machine images are illustrative 3D renders, not photographs.
The enquiry form has no server: it prepares a WhatsApp or email message that the visitor sends.
