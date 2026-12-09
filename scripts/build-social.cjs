const fs = require('fs');
const path = require('path');

// Ensure global puppeteer or local puppeteer-core resolves cleanly
const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
if (!module.paths.includes(GLOBAL_NPM)) {
  module.paths.push(GLOBAL_NPM);
}
let puppeteer;
try {
  puppeteer = require('puppeteer');
} catch (e) {
  puppeteer = require('puppeteer-core');
}

const TARGETS = [
  {
    html: path.resolve(__dirname, '../social/instagram/diwali-post-portrait.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-diwali-1080x1350.png'),
    width: 1080,
    height: 1350,
    name: 'Diwali Portrait (4:5) [1080x1350]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/diwali-post-square.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-diwali-1080x1080.png'),
    width: 1080,
    height: 1080,
    name: 'Diwali Square (1:1) [1080x1080]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/brand-post-template.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-brand-post-1080x1350.png'),
    width: 1080,
    height: 1350,
    name: 'Brand Showcase Post (4:5) [1080x1350]',
  },
  {
    html: path.resolve(__dirname, '../social/instagram/story-template.html'),
    png: path.resolve(__dirname, '../social/instagram/sowebuild-story-1080x1920.png'),
    width: 1080,
    height: 1920,
    name: 'Story / Reel Cover (9:16) [1080x1920]',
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
  {
    html: path.resolve(__dirname, '../social/ads/business-website-ad-landscape.html'),
    png: path.resolve(__dirname, '../social/ads/sowebuild-business-website-ad-1200x627.png'),
    width: 1200,
    height: 627,
    name: 'Business Website Ad Landscape (LinkedIn/Reddit/X) [1200x627]',
  },
  {
    html: path.resolve(__dirname, '../social/ads/business-website-ad-square.html'),
    png: path.resolve(__dirname, '../social/ads/sowebuild-business-website-ad-1080x1080.png'),
    width: 1080,
    height: 1080,
    name: 'Business Website Ad Square (Reddit/LinkedIn/Feed) [1080x1080]',
  },
  {
    html: path.resolve(__dirname, '../social/ads/business-website-ad-portrait.html'),
    png: path.resolve(__dirname, '../social/ads/sowebuild-business-website-ad-1080x1350.png'),
    width: 1080,
    height: 1350,
    name: 'Business Website Ad Portrait (LinkedIn/Instagram 4:5) [1080x1350]',
  },
];

async function main() {
  console.log('Rendering Social Media Templates...\n');
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=max'],
  });

  for (const t of TARGETS) {
    if (!fs.existsSync(t.html)) {
      console.log(`[SKIP] Missing template: ${t.html}`);
      continue;
    }
    const page = await browser.newPage();
    await page.setViewport({ width: t.width, height: t.height, deviceScaleFactor: 2 });
    await page.goto('file:///' + t.html.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
    await page.screenshot({ path: t.png, type: 'png', omitBackground: false });
    await page.close();
    console.log(`[RENDERED] ${t.name} -> ${path.basename(t.png)}`);
  }

  await browser.close();
  console.log('\nAll social templates rendered successfully.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
