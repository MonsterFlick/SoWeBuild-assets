const fs = require('fs');
const path = require('path');

const puppeteer = require('puppeteer-core');

const TARGETS = [
  {
    html: path.resolve(__dirname, '../social/instagram/diwali-post-portrait.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-diwali-1080x1350.png'),
    width: 1080,
    height: 1350,
    name: 'Instagram Portrait (4:5) [1080x1350]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/diwali-post-square.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-diwali-1080x1080.png'),
    width: 1080,
    height: 1080,
    name: 'Instagram Square (1:1) [1080x1080]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/frame-template-portrait.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-frame-template-1080x1350.png'),
    width: 1080,
    height: 1350,
    name: 'Frame Template Portrait (4:5) [1080x1350]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/frame-template-square.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-frame-template-1080x1080.png'),
    width: 1080,
    height: 1080,
    name: 'Frame Template Square (1:1) [1080x1080]',
  },
];

async function main() {
  console.log('[SoWeBuild Social] Rendering Instagram Diwali posts...');

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none',
      '--force-color-profile=srgb',
    ]
  });

  try {
    for (const target of TARGETS) {
      if (!fs.existsSync(target.html)) {
        console.warn(`[Skip] HTML not found: ${target.html}`);
        continue;
      }

      const page = await browser.newPage();
      await page.setViewport({
        width: target.width,
        height: target.height,
        deviceScaleFactor: 1,
      });

      const fileUrl = 'file:///' + target.html.replace(/\\/g, '/');
      await page.goto(fileUrl, { waitUntil: ['load', 'networkidle0'] });
      await page.evaluateHandle('document.fonts.ready');
      await new Promise(r => setTimeout(r, 1200));

      await page.screenshot({
        path: target.png,
        type: 'png',
      });

      console.log(`  [✓] Exported: ${target.name} -> ${path.basename(target.png)}`);
      await page.close();
    }
  } catch (err) {
    console.error('[Error] Rendering failed:', err);
    process.exit(1);
  } finally {
    await browser.close();
    console.log('[SoWeBuild Social] Completed successfully.');
  }
}

main();

