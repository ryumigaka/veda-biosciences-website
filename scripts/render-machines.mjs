// Re-creates the machine illustrations: `npm run render:machines` (needs Playwright + Chromium).
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const { chromium } = createRequire(import.meta.url)('playwright');
const server = await createServer({ server: { port: 4198 } });
await server.listen();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.error(e.message));
await page.goto('http://localhost:4198/scripts/machines.html');
await page.waitForFunction(() => window.renderMachine, null, { timeout: 120000 });
for (const name of ['hero', 'factory-2-ribbon-blender', 'factory-3-double-cone-blender', 'factory-4-vibro-sifter', 'factory-5-production-room']) {
  const url = await page.evaluate((n) => window.renderMachine(n), name);
  writeFileSync(`src/assets/photos/${name}.webp`, Buffer.from(url.split(',')[1], 'base64'));
  console.log(name);
}
await browser.close();
await server.close();
