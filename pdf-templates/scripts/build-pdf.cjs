/**
 * SoWeBuild Standard PDF Generator
 * Renders HTML templates into high-fidelity A4 vector PDFs and PNG previews.
 * Automatically synchronizes all PDFs into the centralized /PDFs directory.
 */

const fs = require('fs');
const path = require('path');

// Ensure global node modules (Puppeteer) are always accessible
if (!module.paths.includes('C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules')) {
  module.paths.push('C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules');
}
const puppeteer = require('puppeteer');

const CENTRAL_PDF_DIR = path.resolve(__dirname, '../../PDFs');

const SUITE_DOCUMENTS = [
  // 1. Service Packages
  {
    html: path.resolve(__dirname, '../packages/social-media-meta-ads/package.html'),
    pdf: path.resolve(__dirname, '../packages/social-media-meta-ads/social-media-meta-ads-package.pdf'),
    centralName: 'Standard_Social_Media_Management.pdf',
  },
  {
    html: path.resolve(__dirname, '../packages/premium-social-media-meta-ads/package.html'),
    pdf: path.resolve(__dirname, '../packages/premium-social-media-meta-ads/premium-social-media-meta-ads-package.pdf'),
    centralName: 'Premium_Social_Media_Management.pdf',
  },
  {
    html: path.resolve(__dirname, '../packages/website-design-development/package.html'),
    pdf: path.resolve(__dirname, '../packages/website-design-development/website-design-development-package.pdf'),
    centralName: 'Website_Design_Development.pdf',
  },
  {
    html: path.resolve(__dirname, '../packages/software-development/package.html'),
    pdf: path.resolve(__dirname, '../packages/software-development/Software_Development.pdf'),
    centralName: 'Software_Development.pdf',
  },
  {
    html: path.resolve(__dirname, '../packages/ai-automation/package.html'),
    pdf: path.resolve(__dirname, '../packages/ai-automation/AI_Automation.pdf'),
    centralName: 'AI_Automation.pdf',
  },

  // 2. Service Catalogue
  {
    html: path.resolve(__dirname, '../../Service_Catalogue/Complete_Service_Pricing.html'),
    pdf: path.resolve(__dirname, '../../Service_Catalogue/Complete_Service_Pricing.pdf'),
    centralName: 'Complete_Service_Pricing.pdf',
  },

  // 3. Sales Documents
  {
    html: path.resolve(__dirname, '../../Sales_Documents/Proposal_Template.html'),
    pdf: path.resolve(__dirname, '../../Sales_Documents/Proposal_Template.pdf'),
    centralName: 'Proposal_Template.pdf',
  },
  {
    html: path.resolve(__dirname, '../../Sales_Documents/Quotation_Template.html'),
    pdf: path.resolve(__dirname, '../../Sales_Documents/Quotation_Template.pdf'),
    centralName: 'Quotation_Template.pdf',
  },

  // 4. Client Documents
  {
    html: path.resolve(__dirname, '../../Client_Documents/Terms_Conditions.html'),
    pdf: path.resolve(__dirname, '../../Client_Documents/Terms_Conditions.pdf'),
    centralName: 'Terms_Conditions.pdf',
  },
  {
    html: path.resolve(__dirname, '../../Client_Documents/Client_Onboarding.html'),
    pdf: path.resolve(__dirname, '../../Client_Documents/Client_Onboarding.pdf'),
    centralName: 'Client_Onboarding.pdf',
  },
  {
    html: path.resolve(__dirname, '../../Client_Documents/Project_Brief.html'),
    pdf: path.resolve(__dirname, '../../Client_Documents/Project_Brief.pdf'),
    centralName: 'Project_Brief.pdf',
  },
];

async function renderDocument(browser, inputHtmlPath, outputPdfPath, centralName = null, generatePreview = false) {
  const resolvedInput = path.resolve(inputHtmlPath);
  const resolvedOutput = path.resolve(outputPdfPath);
  const outputDir = path.dirname(resolvedOutput);
  const docStem = path.basename(resolvedOutput, '.pdf');

  if (!fs.existsSync(resolvedInput)) {
    console.warn(`[Skip] Input file not found: ${resolvedInput}`);
    return false;
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  if (!fs.existsSync(CENTRAL_PDF_DIR)) {
    fs.mkdirSync(CENTRAL_PDF_DIR, { recursive: true });
  }

  const page = await browser.newPage();
  try {
    await page.setViewport({
      width: 1240,
      height: 1754,
      deviceScaleFactor: 2,
    });

    const docName = path.basename(resolvedOutput);
    console.log(`[SoWeBuild PDF] Rendering: ${docName}`);
    const fileUrl = 'file:///' + resolvedInput.replace(/\\/g, '/');
    await page.goto(fileUrl, { waitUntil: ['load', 'networkidle0'] });

    await page.evaluateHandle('document.fonts.ready');
    await new Promise(r => setTimeout(r, 600));

    await page.pdf({
      path: resolvedOutput,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });

    console.log(`  [✓] PDF created: ${docName}`);

    // Synchronize to central /PDFs directory
    if (centralName) {
      const centralPath = path.join(CENTRAL_PDF_DIR, centralName);
      fs.copyFileSync(resolvedOutput, centralPath);
      console.log(`  [✓] Centralized copy: PDFs/${centralName}`);
    }

    // Optional preview screenshots (only if requested via --preview)
    if (generatePreview) {
      const pages = await page.$$('.page');
      for (let i = 0; i < pages.length; i++) {
        const previewFileNamed = path.join(outputDir, `${docStem}-preview-page-${i + 1}.png`);
        await pages[i].screenshot({ path: previewFileNamed, type: 'png' });
        console.log(`  [✓] Preview: ${path.basename(previewFileNamed)}`);
      }
    }
    return true;
  } finally {
    await page.close();
  }
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const generatePreview = rawArgs.includes('--preview');
  const positionalArgs = rawArgs.filter(a => a !== '--preview');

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
    if (positionalArgs.length >= 2) {
      await renderDocument(browser, positionalArgs[0], positionalArgs[1], positionalArgs[2] || null, generatePreview);
    } else {
      console.log(`[SoWeBuild PDF] Launching automated build for all ${SUITE_DOCUMENTS.length} agency documents...`);
      for (const doc of SUITE_DOCUMENTS) {
        await renderDocument(browser, doc.html, doc.pdf, doc.centralName, generatePreview);
      }
    }
  } catch (err) {
    console.error(`[Error] Build failed:`, err);
    process.exit(1);
  } finally {
    await browser.close();
    console.log(`[SoWeBuild PDF] All PDF tasks successfully completed. Central folder updated: ${CENTRAL_PDF_DIR}`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { renderDocument };
