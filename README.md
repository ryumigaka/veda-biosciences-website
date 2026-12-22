# Veda Biosciences website

Website for Veda Biosciences, a third-party nutraceutical and functional beverage contract manufacturer in New Delhi, India. Built with React, Tailwind CSS and Vite.

## Features

- Catalogue of 54 products with search, category and dosage-format filters
- Product-to-quote form: "Inquire / Get MOQ" pre-fills the enquiry
- Six pages: Home, About, Products, Manufacturing, Quality & Certificates, Contact
- Certification details, catalogue download, process steps and FAQs
- Responsive layout with a mobile menu

## Run it

```bash
npm install
npm run dev            # local preview
npm run build          # hosted site -> dist/
npm run build:preview  # one self-contained HTML file -> dist-preview/index.html
```

Vercel and similar hosts detect it as a Vite project with no extra settings.

- Text and contact details: `src/data.js` and `src/components/`
- Certificate scans and catalogue PDF: `src/assets/`
- Photos and factory video: `src/assets/photos/` (see the README there)
- The enquiry form has no server: it prepares a WhatsApp or email message the visitor sends.

## Rights

The Veda Biosciences name, logo, catalogue and certificates belong to Veda Biosciences. They are not licensed for reuse.
