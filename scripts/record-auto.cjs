const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let puppeteer;
try { puppeteer = require('puppeteer-core'); } catch {
  try { puppeteer = require('puppeteer'); } catch {
    puppeteer = require('C:/Users/Admin/AppData/Roaming/npm/node_modules/puppeteer');
  }
}

const SITES = {
  kanso: {
    url: 'https://real-estate-eta-wine-39.vercel.app/auto',
    warmUrl: 'https://real-estate-eta-wine-39.vercel.app/',
    outDir: 'd:/om/swb-system/SoWeBuild-assets/recordings/kanso-real-estate',
    prefix: 'kanso',
  },
  nonudes: {
    url: 'https://nonudes.vercel.app/auto',
    warmUrl: 'https://nonudes.vercel.app/',
    outDir: 'd:/om/swb-system/SoWeBuild-assets/recordings/nonudes',
    prefix: 'nonudes',
  },
};

const VIRTUAL_CLOCK_SCRIPT = () => {
  const realPerfNow = performance.now.bind(performance);
  const realDateNow = Date.now.bind(Date);
  const baseDate = realDateNow();
  let virtualMs = 0;
  let nextRafId = 1;
  let rafQueue = [];

  performance.now = () => virtualMs;
  Date.now = () => baseDate + virtualMs;

  window.requestAnimationFrame = (cb) => {
    const id = nextRafId++;
    rafQueue.push({ id, cb });
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    rafQueue = rafQueue.filter((item) => item.id !== id);
  };

  window.__stepFrame = (dtMs = 1000 / 60) => {
    virtualMs += dtMs;
    const batch = rafQueue;
    rafQueue = [];
    for (const item of batch) {
      try {
        item.cb(virtualMs);
      } catch {}
    }
    return {
      y: window.scrollY || window.pageYOffset || 0,
      maxY: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    };
  };
};

async function recordDeterministic(siteKey, deviceName, viewport, outFile) {
  const cfg = SITES[siteKey];
  const frameDir = `C:/Users/Admin/.gemini/antigravity/brain/29d2af67-e486-4576-916f-4ccc14745aea/scratch/det-frames-${siteKey}-${deviceName}`;
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });
  fs.mkdirSync(cfg.outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    protocolTimeout: 300000,
    args: [
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--force-color-profile=srgb',
      '--enable-gpu',
      '--use-gl=angle',
      '--use-angle=d3d11',
      '--ignore-gpu-blocklist',
      '--enable-webgl',
    ],
  });

  try {
    // 1. Pre-warm HTTP cache in a clean tab without virtual clock
    const warmPage = await browser.newPage();
    await warmPage.setViewport(viewport);
    await warmPage.goto(cfg.warmUrl, { waitUntil: 'networkidle0', timeout: 60000 });
    await warmPage.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await warmPage.close();

    // 2. Open target /auto page with deterministic 60fps virtual clock
    const page = await browser.newPage();
    await page.setViewport(viewport);
    await page.evaluateOnNewDocument(VIRTUAL_CLOCK_SCRIPT);

    await page.goto(cfg.url, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);

    const fps = 60;
    const dtMs = 1000 / fps;
    const maxFrames = fps * 60; // max 60s
    let maxSeenScroll = 0;
    let bottomStableFrames = 0;
    let outIdx = 0;

    // Step 15 warmup ticks (~0.25s virtual) so React/pre-gate settles before frame 0
    for (let w = 0; w < 15; w++) {
      await page.evaluate((dt) => window.__stepFrame(dt), dtMs);
    }

    for (let f = 0; f < maxFrames; f++) {
      const state = await page.evaluate((dt) => window.__stepFrame(dt), dtMs);
      await page.screenshot({
        path: path.join(frameDir, `frame_${String(outIdx++).padStart(5, '0')}.jpg`),
        type: 'jpeg',
        quality: 92,
      });

      if (state.y > maxSeenScroll) maxSeenScroll = state.y;
      if (state.maxY > 400 && state.y >= state.maxY - 12 && maxSeenScroll > 400) {
        bottomStableFrames++;
        if (bottomStableFrames >= 75) {
          console.log(`[${siteKey}:${deviceName}] Reached bottom (${state.y}/${state.maxY}) at ${outIdx} frames (${(outIdx / fps).toFixed(1)}s)`);
          break;
        }
      } else {
        bottomStableFrames = 0;
      }
    }

    const outPath = path.join(cfg.outDir, outFile);
    execSync(
      `ffmpeg -y -framerate 60 -i "${frameDir}/frame_%05d.jpg" -c:v libx264 -pix_fmt yuv420p -crf 14 -preset medium -movflags +faststart "${outPath}"`,
      { stdio: 'inherit' }
    );
    console.log(`[DONE] ${outPath} (${outIdx} deterministic 60fps frames, ${(outIdx / 60).toFixed(1)}s)`);
  } finally {
    await browser.close();
    fs.rmSync(frameDir, { recursive: true, force: true });
  }
}

(async () => {
  const siteKey = process.argv[2];
  if (!SITES[siteKey]) {
    console.error('Usage: node scripts/record-auto.cjs <kanso|nonudes>');
    process.exit(1);
  }
  const prefix = SITES[siteKey].prefix;
  await recordDeterministic(siteKey, 'desktop', { width: 1920, height: 1080, deviceScaleFactor: 1 }, `${prefix}-desktop-1080p-60fps.mp4`);
  await recordDeterministic(siteKey, 'mobile', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, `${prefix}-mobile-60fps.mp4`);
})();
