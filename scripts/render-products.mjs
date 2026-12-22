// Re-creates the product images from the 3D models: `npm run render:products`.
// Needs Playwright with Chromium installed (not a dependency of the site).
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createServer } from 'vite';

const { chromium } = createRequire(import.meta.url)('playwright');
const server = await createServer({ server: { port: 4199 } });
await server.listen();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.error(e.message));
await page.goto('http://localhost:4199/scripts/render.html');
await page.waitForFunction(() => window.renderAll);
mkdirSync('src/assets/products', { recursive: true });
const images = await page.evaluate(() => window.renderAll());
for (const [name, url] of images) writeFileSync(`src/assets/products/${name}.webp`, Buffer.from(url.split(',')[1], 'base64'));
console.log(`${images.length} product images written`);
await browser.close();
await server.close();
