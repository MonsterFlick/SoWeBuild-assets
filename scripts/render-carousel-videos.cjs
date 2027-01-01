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
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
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

// Top-layer mask for Browser video on Slide 02: video is 896x504 at x=92, y=490
function buildBrowserOverlayHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1350px; background: transparent; overflow: hidden; position: relative; }
    .browser-mask {
      position: absolute;
      left: 88px;
      top: 488px;
      width: 904px;
      height: 510px;
      border-radius: 0 0 22px 22px;
      border: 4px solid #FAF8F5;
      border-top: 2px solid #F0EAF9;
      box-shadow: inset 0 0 0 1.5px #E4D7FE;
      background: transparent;
    }
  </style></head><body><div class="browser-mask"></div></body></html>`;
}

// Top-layer mask for Phone video on Slide 03: video is 336x728 at x=372, y=418
function buildPhoneOverlayHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"/><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1080px; height: 1350px; background: transparent; overflow: hidden; position: relative; }
    .bezel-mask {
      position: absolute;
      left: 358px;
      top: 404px;
      width: 364px;
      height: 756px;
      border-radius: 38px;
      border: 14px solid #140E24;
      box-shadow: inset 0 0 0 3px #140E24;
      background: transparent;
    }
  </style></head><body><div class="bezel-mask"></div></body></html>`;
}

function buildHtml({ mode, barLabel, hook1, hook2, slideNum }) {
  const isPhone = mode === 'phone';
  const eyebrowText = isPhone ? 'PHONE EXPERIENCE' : 'DESKTOP EXPERIENCE';

  const middleHtml = isPhone
    ? `<div class="phone-shadow"></div>`
    : `
      <div class="browser-shell">
        <div class="browser-top">
          <div class="dots"><span></span><span></span><span></span></div>
          <div class="url-box">${barLabel}</div>
        </div>
      </div>
      <div class="chips">
        <span class="chip">Fast 1s Load</span>
        <span class="chip">SEO + AEO + GEO</span>
        <span class="chip">WhatsApp Leads</span>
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
      height: 1350px;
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
      width: 720px; height: 720px; border-radius: 50%;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(147, 51, 234, 0.04) 48%, transparent 72%);
    }
    .aura-bl {
      position: absolute; bottom: -180px; left: -140px;
      width: 600px; height: 600px; border-radius: 50%;
      background: radial-gradient(circle, rgba(5, 150, 105, 0.07) 0%, transparent 70%);
    }
    .frame {
      position: relative; z-index: 5;
      width: 992px; height: 1262px;
      border: 1.5px solid #E6DDF5;
      border-radius: 32px;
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
    .headline { margin-top: 30px; }
    .h1 {
      font-size: 68px;
      font-weight: 800;
      line-height: 1.03;
      letter-spacing: -0.035em;
      color: #140E24;
    }
    .h2 {
      font-family: 'Instrument Serif', Georgia, serif;
      font-style: italic;
      font-weight: 400;
      font-size: 82px;
      line-height: 1.03;
      color: #7C3AED;
      margin-top: 2px;
    }
    .browser-shell {
      position: absolute;
      left: 48px;
      top: 384px;
      width: 896px;
      height: 564px;
      border-radius: 22px;
      background: #FFFFFF;
      border: 1.5px solid #E4D7FE;
      box-shadow: 0 28px 60px -20px rgba(20, 14, 36, 0.13);
      overflow: hidden;
    }
    .browser-top {
      height: 60px;
      background: #FAF8F5;
      border-bottom: 1px solid #F0EAF9;
      display: flex;
      align-items: center;
      padding: 0 22px;
      gap: 16px;
    }
    .dots { display: flex; gap: 8px; }
    .dots span { width: 12px; height: 12px; border-radius: 50%; background: #DDD5E8; }
    .url-box {
      flex: 1;
      height: 36px;
      border-radius: 10px;
      background: #FFFFFF;
      border: 1px solid #E6DDF5;
      display: flex;
      align-items: center;
      padding: 0 16px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 16px;
      font-weight: 700;
      color: #140E24;
    }
    .chips {
      position: absolute;
      left: 44px;
      right: 44px;
      top: 1010px;
      display: flex;
      justify-content: center;
      gap: 16px;
    }
    .chip {
      padding: 13px 22px;
      border-radius: 9999px;
      background: #FFFFFF;
      border: 1.5px solid #E4D7FE;
      font-size: 19px;
      font-weight: 700;
      color: #140E24;
      box-shadow: 0 6px 16px rgba(20, 14, 36, 0.05);
    }
    .phone-shadow {
      position: absolute;
      left: 314px;
      top: 360px;
      width: 364px;
      height: 756px;
      border-radius: 38px;
      background: #140E24;
      box-shadow: 0 28px 64px -14px rgba(20, 14, 36, 0.28);
    }
    .footer-row {
      position: absolute;
      left: 56px;
      right: 56px;
      bottom: 42px;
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
        <div class="eyebrow"><span class="eyebrow-dot"></span>${eyebrowText}</div>
        <span class="slide-counter">${slideNum} / 04</span>
      </div>
      <div class="headline">
        <div class="h1">${hook1}</div>
        <div class="h2">${hook2}</div>
      </div>
      ${middleHtml}
      <div class="footer-row">
        <img class="logo-img" src="${LOGO_DATA_URI}" alt="SoWeBuild." />
        <span class="swipe-cue">SWIPE -></span>
      </div>
    </div>
  </body></html>`;
}

async function main() {
  const [barLabel, pcHook1, pcHook2, phoneHook1, phoneHook2, pcMp4, phoneMp4, outDir] = process.argv.slice(2);
  if (!outDir) {
    console.error('Usage: node scripts/render-carousel-videos.cjs "<barLabel>" "<pcHook1>" "<pcHook2>" "<phoneHook1>" "<phoneHook2>" "<pcMp4>" "<phoneMp4>" "<outDir>"');
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });

  const pcBg = path.join(outDir, '_slide-02-bg.png');
  const pcOverlay = path.join(outDir, '_slide-02-overlay.png');
  const phoneBg = path.join(outDir, '_slide-03-bg.png');
  const phoneOverlay = path.join(outDir, '_slide-03-overlay.png');

  await renderPng(buildHtml({ mode: 'pc', barLabel, hook1: pcHook1, hook2: pcHook2, slideNum: '02' }), pcBg);
  await renderPng(buildBrowserOverlayHtml(), pcOverlay, true);
  await renderPng(buildHtml({ mode: 'phone', barLabel, hook1: phoneHook1, hook2: phoneHook2, slideNum: '03' }), phoneBg);
  await renderPng(buildPhoneOverlayHtml(), phoneOverlay, true);

  const slide02Out = path.join(outDir, 'slide-02.mp4');
  const slide03Out = path.join(outDir, 'slide-03.mp4');

  const pcCmd = `ffmpeg -y -framerate 60 -loop 1 -i "${pcBg}" -i "${pcMp4}" -framerate 60 -loop 1 -i "${pcOverlay}" -filter_complex "[1:v]fps=60,scale=896:504:flags=lanczos[fg];[0:v][fg]overlay=92:490:shortest=1[step1];[step1][2:v]overlay=0:0:shortest=1[out]" -map "[out]" -r 60 -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -movflags +faststart "${slide02Out}"`;
  console.log('Rendering crisp 60fps 4:5 Slide 02 (PC)...');
  execSync(pcCmd, { stdio: 'inherit' });

  const phoneCmd = `ffmpeg -y -framerate 60 -loop 1 -i "${phoneBg}" -i "${phoneMp4}" -framerate 60 -loop 1 -i "${phoneOverlay}" -filter_complex "[1:v]fps=60,scale=336:728:flags=lanczos[fg];[0:v][fg]overlay=372:418:shortest=1[step1];[step1][2:v]overlay=0:0:shortest=1[out]" -map "[out]" -r 60 -c:v libx264 -preset medium -crf 13 -pix_fmt yuv420p -movflags +faststart "${slide03Out}"`;
  console.log('Rendering crisp 60fps 4:5 Slide 03 (Phone)...');
  execSync(phoneCmd, { stdio: 'inherit' });

  fs.unlinkSync(pcBg);
  fs.unlinkSync(pcOverlay);
  fs.unlinkSync(phoneBg);
  fs.unlinkSync(phoneOverlay);
  console.log('[DONE]', slide02Out, slide03Out);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
