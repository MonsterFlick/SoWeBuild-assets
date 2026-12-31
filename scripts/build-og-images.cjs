const path = require('path');
const puppeteer = require('d:/sowebuild/SoWeBuild-assets/node_modules/puppeteer-core');

const TARGETS = [
  {
    html: path.resolve(__dirname, '../banners/og-website-development.html'),
    png: path.resolve(__dirname, '../banners/og-website-development-1200x630.png'),
    width: 1200,
    height: 630,
    label: 'WhatsApp / OG Image - Website Development (1200x630)',
  },
];

async function main() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=max'],
  });
  try {
    for (const t of TARGETS) {
      const page = await browser.newPage();
      await page.setViewport({ width: t.width, height: t.height, deviceScaleFactor: 1 });
      await page.goto('file:///' + t.html.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
      await page.evaluateHandle('document.fonts.ready');
      await new Promise(r => setTimeout(r, 400));
      await page.screenshot({ path: t.png, type: 'png' });
      const jpgPath = t.png.replace(/\.png$/i, '.jpg');
      await page.screenshot({ path: jpgPath, type: 'jpeg', quality: 92 });
      await page.close();
      console.log(`[RENDERED] ${t.label} -> ${t.png} & ${jpgPath}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
