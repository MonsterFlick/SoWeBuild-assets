const path = require('path');
const puppeteer = require('d:/sowebuild/SoWeBuild-assets/node_modules/puppeteer-core');

const TARGETS = [
  {
    html: path.resolve(__dirname, '../wallpapers/sowebuild-pc-live.html'),
    png: path.resolve(__dirname, '../wallpapers/sowebuild-pc-static-4k.png'),
    width: 1920,
    height: 1080,
    scale: 2, // 3840x2160 (4K UHD)
    label: 'PC Static 4K (3840x2160)',
  },
  {
    html: path.resolve(__dirname, '../wallpapers/sowebuild-android-live.html'),
    png: path.resolve(__dirname, '../wallpapers/sowebuild-android-static-1440x3200.png'),
    width: 720,
    height: 1600,
    scale: 2, // 1440x3200 (QHD+ Android)
    label: 'Android Static QHD+ (1440x3200)',
  },
  {
    html: path.resolve(__dirname, '../wallpapers/sowebuild-minimal-pc.html'),
    png: path.resolve(__dirname, '../wallpapers/sowebuild-minimal-pc-4k.png'),
    width: 1920,
    height: 1080,
    scale: 2, // 3840x2160 (4K UHD)
    label: 'PC Minimal 4K (3840x2160)',
  },
  {
    html: path.resolve(__dirname, '../wallpapers/sowebuild-minimal-android.html'),
    png: path.resolve(__dirname, '../wallpapers/sowebuild-minimal-android-1440x3200.png'),
    width: 720,
    height: 1600,
    scale: 2, // 1440x3200 (QHD+ Android)
    label: 'Android Minimal QHD+ (1440x3200)',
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
      await page.evaluateOnNewDocument(() => {
        window.__STATIC_CAPTURE__ = true;
      });
      await page.setViewport({
        width: t.width,
        height: t.height,
        deviceScaleFactor: t.scale,
      });
      await page.goto('file:///' + t.html.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
      await page.evaluateHandle('document.fonts.ready');
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: t.png, type: 'png' });
      await page.close();
      console.log(`[RENDERED] ${t.label} -> ${t.png}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
