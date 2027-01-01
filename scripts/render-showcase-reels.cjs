const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
let puppeteer;
try { puppeteer = require('puppeteer-core'); } catch {
  try { puppeteer = require('puppeteer'); } catch {
    puppeteer = require('C:/Users/Admin/AppData/Roaming/npm/node_modules/puppeteer');
  }
}

const LOGO_DATA_URI =
  'data:image/svg+xml;base64,' +
  fs.readFileSync(path.join(__dirname, '..', 'logos', 'sowebuild-logo-light.svg')).toString('base64');

async function renderPng(html, outPng, omitBackground = false) {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load', timeout: 60000 });
  await page.evaluateHandle('document.fonts.ready');
  await new Promise((r) => setTimeout(r, 250));
  await page.screenshot({ path: outPng, type: 'png', omitBackground });
  await browser.close();
}

const FONT_LINKS = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
`;

const FONT_CSS = `
  @font-face {
    font-family: 'Plus Jakarta Sans';
    src: url('file:///d:/om/swb-system/SoWeBuild-assets/reels/business-website-ad/assets/fonts/PlusJakartaSans-ExtraBold.ttf') format('truetype');
    font-weight: 800;
  }
  @font-face {
    font-family: 'Instrument Serif';
    src: url('file:///d:/om/swb-system/SoWeBuild-assets/reels/business-website-ad/assets/fonts/InstrumentSerif-Italic.ttf') format('truetype');
    font-weight: 400;
    font-style: italic;
  }
`;

// Phone Reel: 540x1168 video at x=270, y=450
function buildPhoneOverlayHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1920px; background: transparent; overflow: hidden; position: relative; }
    .bezel-mask {
      position: absolute;
      left: 254px;
      top: 434px;
      width: 572px;
      height: 1200px;
      border-radius: 46px;
      border: 18px solid #140E24;
      box-shadow: inset 0 0 0 4px #140E24;
      background: transparent;
    }
  </style></head><body><div class="bezel-mask"></div></body></html>`;
}

// PC Reel: 896x504 video at x=92, y=536 (inside browser frame at x=78, y=470)
function buildBrowserOverlayHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1920px; background: transparent; overflow: hidden; position: relative; }
    .browser-mask {
      position: absolute;
      left: 88px;
      top: 534px;
      width: 904px;
      height: 510px;
      border-radius: 0 0 24px 24px;
      border: 4px solid #FAF8F5;
      border-top: 2px solid #F0EAF9;
      box-shadow: inset 0 0 0 1.5px #E4D7FE;
      background: transparent;
    }
  </style></head><body><div class="browser-mask"></div></body></html>`;
}

function buildHtml({ mode, eyebrow, hook1, hook2, barLabel }) {
  const isPhone = mode === 'phone';
  const topTag = isPhone ? 'PHONE REEL' : 'DESKTOP REEL';

  const middleHtml = isPhone
    ? `<div class="phone-shadow"></div>`
    : `
      <div class="browser-shell">
        <div class="browser-top">
          <div class="dots"><span></span><span></span><span></span></div>
          <div class="url-box">${barLabel}</div>
        </div>
      </div>

      <div class="bento-grid">
        <div class="bento-card">
          <div class="bento-k">SPEED & CORE VITALS</div>
          <div class="bento-v">1-Second Load</div>
          <div class="bento-s">Engineered for 4G mobile & desktop</div>
        </div>
        <div class="bento-card">
          <div class="bento-k">SEARCH DOMINANCE</div>
          <div class="bento-v">SEO + AEO + GEO</div>
          <div class="bento-s">Built to rank on Google & AI search</div>
        </div>
        <div class="bento-card">
          <div class="bento-k">LEAD CONVERSION</div>
          <div class="bento-v">WhatsApp Ready</div>
          <div class="bento-s">Direct inquiries straight to your team</div>
        </div>
      </div>

      <div class="cta-strip">
        <div>
          <div class="cta-strip-k">NEED A WEBSITE LIKE THIS?</div>
          <div class="cta-strip-v">sowebuild.in · +91 75886 66776</div>
        </div>
        <div class="cta-pill">CUSTOM BUILD</div>
      </div>
    `;

  return `<!doctype html>
  <html><head><meta charset="utf-8"/>
  ${FONT_LINKS}
  <style>
    ${FONT_CSS}
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; }
    html, body {
      width: 1080px;
      height: 1920px;
      background: #FAF8F5;
      color: #140E24;
      font-family: 'Plus Jakarta Sans', sans-serif;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .grid-bg {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(to right, rgba(109, 40, 217, 0.04) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(109, 40, 217, 0.04) 1px, transparent 1px);
      background-size: 64px 64px;
    }
    .aura-tr {
      position: absolute; top: -150px; right: -130px;
      width: 760px; height: 760px; border-radius: 50%;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(147, 51, 234, 0.04) 48%, transparent 72%);
    }
    .aura-bl {
      position: absolute; bottom: -180px; left: -140px;
      width: 640px; height: 640px; border-radius: 50%;
      background: radial-gradient(circle, rgba(5, 150, 105, 0.07) 0%, transparent 70%);
    }
    .frame {
      position: relative; z-index: 5;
      width: 992px; height: 1824px;
      border: 1.5px solid #E6DDF5;
      border-radius: 34px;
      padding: 58px 56px;
      background: rgba(250, 248, 245, 0.72);
    }
    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      border-radius: 9999px;
      background: #F3EEFF;
      border: 1px solid #E4D7FE;
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.07em;
      color: #6D28D9;
      text-transform: uppercase;
    }
    .eyebrow-dot { width: 9px; height: 9px; border-radius: 50%; background: #7C3AED; }
    .slide-counter {
      font-family: 'JetBrains Mono', monospace;
      font-size: 17px;
      font-weight: 700;
      color: #8A7FA0;
      letter-spacing: 0.08em;
    }
    .headline { margin-top: 38px; }
    .h1 {
      font-size: 76px;
      font-weight: 800;
      line-height: 1.03;
      letter-spacing: -0.035em;
      color: #140E24;
    }
    .h2 {
      font-family: 'Instrument Serif', Georgia, serif;
      font-style: italic;
      font-weight: 400;
      font-size: 90px;
      line-height: 1.03;
      color: #7C3AED;
      margin-top: 2px;
    }
    .phone-shadow {
      position: absolute;
      left: 210px;
      top: 386px;
      width: 572px;
      height: 1200px;
      border-radius: 46px;
      background: #140E24;
      box-shadow: 0 34px 72px -14px rgba(20, 14, 36, 0.28);
    }
    .browser-shell {
      position: absolute;
      left: 48px;
      top: 422px;
      width: 896px;
      height: 568px;
      border-radius: 24px;
      background: #FFFFFF;
      border: 1.5px solid #E4D7FE;
      box-shadow: 0 30px 68px -16px rgba(20, 14, 36, 0.14);
      overflow: hidden;
    }
    .browser-top {
      height: 64px;
      background: #FAF8F5;
      border-bottom: 1px solid #F0EAF9;
      display: flex;
      align-items: center;
      padding: 0 22px;
      gap: 16px;
    }
    .dots { display: flex; gap: 9px; }
    .dots span { width: 13px; height: 13px; border-radius: 50%; background: #DDD5E8; }
    .url-box {
      flex: 1;
      height: 38px;
      border-radius: 10px;
      background: #FFFFFF;
      border: 1px solid #E6DDF5;
      display: flex;
      align-items: center;
      padding: 0 18px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      color: #140E24;
    }
    .bento-grid {
      position: absolute;
      left: 34px;
      right: 34px;
      top: 1068px;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    .bento-card {
      background: #FFFFFF;
      border: 1.5px solid #E4D7FE;
      border-radius: 22px;
      padding: 26px 22px;
      box-shadow: 0 10px 26px -8px rgba(20, 14, 36, 0.06);
    }
    .bento-k {
      font-family: 'JetBrains Mono', monospace;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #7C3AED;
      margin-bottom: 10px;
    }
    .bento-v {
      font-size: 25px;
      font-weight: 800;
      color: #140E24;
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }
    .bento-s {
      font-size: 17px;
      font-weight: 600;
      line-height: 1.35;
      color: #554B66;
    }
    .cta-strip {
      position: absolute;
      left: 34px;
      right: 34px;
      top: 1326px;
      background: #140E24;
      color: #FAF8F5;
      border-radius: 24px;
      padding: 30px 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 22px 48px -12px rgba(20, 14, 36, 0.25);
    }
    .cta-strip-k {
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #CEB5FD;
      margin-bottom: 6px;
    }
    .cta-strip-v {
      font-size: 28px;
      font-weight: 800;
      color: #FAF8F5;
    }
    .cta-pill {
      font-family: 'JetBrains Mono', monospace;
      background: #7C3AED;
      color: #FFFFFF;
      padding: 15px 24px;
      border-radius: 14px;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.06em;
    }
    .footer-row {
      position: absolute;
      left: 56px;
      right: 56px;
      bottom: 44px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 24px;
      border-top: 1.5px solid #E6DDF5;
    }
    .logo-img { height: 34px; width: auto; display: block; }
    .swipe-cue {
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      color: #6D28D9;
      letter-spacing: 0.05em;
    }
  </style></head><body>
    <div class="grid-bg"></div>
    <div class="aura-tr"></div>
    <div class="aura-bl"></div>
    <div class="frame">
      <div class="top-bar">
        <div class="eyebrow"><span class="eyebrow-dot"></span>${eyebrow}</div>
        <span class="slide-counter">${topTag}</span>
      </div>
      <div class="headline">
        <div class="h1">${hook1}</div>
        <div class="h2">${hook2}</div>
      </div>
      ${middleHtml}
      <div class="footer-row">
        <img class="logo-img" src="${LOGO_DATA_URI}" alt="SoWeBuild." />
        <span class="swipe-cue">sowebuild.in · +91 75886 66776</span>
      </div>
    </div>
  </body></html>`;
}

async function main() {
  const [eyebrow, hook1, hook2, barLabel, phoneMp4, pcMp4, outDir, slugPrefix] = process.argv.slice(2);
  if (!slugPrefix) {
    console.error('Usage: node scripts/render-showcase-reels.cjs "<eyebrow>" "<hook1>" "<hook2>" "<barLabel>" "<phoneMp4>" "<pcMp4>" "<outDir>" "<slugPrefix>"');
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const phoneBg = path.join(outDir, `_${slugPrefix}-phone-bg.png`);
  const phoneOverlay = path.join(outDir, `_${slugPrefix}-phone-overlay.png`);
  const pcBg = path.join(outDir, `_${slugPrefix}-pc-bg.png`);
  const pcOverlay = path.join(outDir, `_${slugPrefix}-pc-overlay.png`);

  await renderPng(buildHtml({ mode: 'phone', eyebrow, hook1, hook2, barLabel }), phoneBg);
  await renderPng(buildPhoneOverlayHtml(), phoneOverlay, true);
  await renderPng(buildHtml({ mode: 'pc', eyebrow, hook1, hook2, barLabel }), pcBg);
  await renderPng(buildBrowserOverlayHtml(), pcOverlay, true);

  const phoneOut = path.join(outDir, `${slugPrefix}-phone-reel.mp4`);
  const pcOut = path.join(outDir, `${slugPrefix}-pc-reel.mp4`);

  const phoneCmd = `ffmpeg -y -framerate 60 -loop 1 -i "${phoneBg}" -i "${phoneMp4}" -framerate 60 -loop 1 -i "${phoneOverlay}" -filter_complex "[1:v]fps=60,scale=540:1168:flags=lanczos[fg];[0:v][fg]overlay=270:450:shortest=1[step1];[step1][2:v]overlay=0:0:shortest=1[out]" -map "[out]" -r 60 -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -movflags +faststart "${phoneOut}"`;
  console.log('Rendering crisp 60fps Phone Reel...');
  execSync(phoneCmd, { stdio: 'inherit' });

  const pcCmd = `ffmpeg -y -framerate 60 -loop 1 -i "${pcBg}" -i "${pcMp4}" -framerate 60 -loop 1 -i "${pcOverlay}" -filter_complex "[1:v]fps=60,scale=896:504:flags=lanczos[fg];[0:v][fg]overlay=92:536:shortest=1[step1];[step1][2:v]overlay=0:0:shortest=1[out]" -map "[out]" -r 60 -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -movflags +faststart "${pcOut}"`;
  console.log('Rendering crisp 60fps PC Reel...');
  execSync(pcCmd, { stdio: 'inherit' });

  fs.unlinkSync(phoneBg);
  fs.unlinkSync(phoneOverlay);
  fs.unlinkSync(pcBg);
  fs.unlinkSync(pcOverlay);
  console.log('REELS DONE:', phoneOut, pcOut);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
