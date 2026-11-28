/**
 * SoWeBuild Book & eBook PDF Renderer (v2.0)
 * Usage:
 *   node scripts/build-book.cjs                              (builds starter-book.html -> books/SoWeBuild_Playbook_Starter.pdf)
 *   node scripts/build-book.cjs <inputHtml> <outputPdf> [--preview]
 */

const fs = require('fs');
const path = require('path');

const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
if (!module.paths.includes(GLOBAL_NPM)) {
  module.paths.push(GLOBAL_NPM);
}
const puppeteer = require('puppeteer');

async function main() {
  const rawArgs = process.argv.slice(2);
  const generatePreview = rawArgs.includes('--preview');
  const pos = rawArgs.filter((a) => a !== '--preview');

  const inputHtml = path.resolve(pos[0] || path.join(__dirname, '../books/templates/starter-book.html'));
  const outputPdf = path.resolve(pos[1] || path.join(__dirname, '../books/SoWeBuild_Playbook_Starter.pdf'));
  const outDir = path.dirname(outputPdf);
  const stem = path.basename(outputPdf, '.pdf');

  if (!fs.existsSync(inputHtml)) {
    console.error(`[Error] Book template not found: ${inputHtml}`);
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none',
      '--force-color-profile=srgb',
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1800, deviceScaleFactor: 2 });
    const fileUrl = 'file:///' + inputHtml.replace(/\\/g, '/');
    await page.goto(fileUrl, { waitUntil: ['load', 'networkidle0'] });
    await page.evaluateHandle('document.fonts.ready');
    await new Promise((r) => setTimeout(r, 500));

    await page.pdf({
      path: outputPdf,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });
    console.log(`[SoWeBuild Book] Exported: ${path.relative(process.cwd(), outputPdf)}`);

    if (generatePreview) {
      const pages = await page.$$('.book-page');
      for (let i = 0; i < pages.length; i++) {
        const previewPath = path.join(outDir, `${stem}-preview-page-${i + 1}.png`);
        await pages[i].screenshot({ path: previewPath, type: 'png' });
        console.log(`  [✓] Preview: ${path.basename(previewPath)}`);
      }
    }
    await page.close();
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('[Error] Book render failed:', err);
  process.exit(1);
});
