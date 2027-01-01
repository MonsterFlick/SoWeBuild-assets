const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let puppeteer;
try { puppeteer = require('puppeteer-core'); } catch {
  try { puppeteer = require('puppeteer'); } catch {
    puppeteer = require('C:/Users/Admin/AppData/Roaming/npm/node_modules/puppeteer');
  }
}

const REPO_ROOT = path.resolve(__dirname, '..');

const SITES = {
  'kuro-ceramics': {
    name: 'Kuro Ceramics',
    prefix: 'kuro',
    url: 'https://monsterflick.github.io/kuro-ceramics/auto/',
    warmUrl: 'https://monsterflick.github.io/kuro-ceramics/',
  },
  'verda-botanicals': {
    name: 'Verda Botanicals',
    prefix: 'verda',
    url: 'https://monsterflick.github.io/verda-botanicals/auto/',
    warmUrl: 'https://monsterflick.github.io/verda-botanicals/',
  },
  'halcyon-press': {
    name: 'Halcyon Press',
    prefix: 'halcyon',
    url: 'https://monsterflick.github.io/halcyon-press/auto/',
    warmUrl: 'https://monsterflick.github.io/halcyon-press/',
  },
  'vesper-optics': {
    name: 'Vesper Optics',
    prefix: 'vesper',
    url: 'https://monsterflick.github.io/vesper-optics/auto/',
    warmUrl: 'https://monsterflick.github.io/vesper-optics/',
  },
  'sorell-perfumery': {
    name: 'Sorell Perfumery',
    prefix: 'sorell',
    url: 'https://monsterflick.github.io/sorell-perfumery/auto/',
    warmUrl: 'https://monsterflick.github.io/sorell-perfumery/',
  },
  'meridian-observatory': {
    name: 'Meridian Observatory',
    prefix: 'meridian',
    url: 'https://monsterflick.github.io/meridian-observatory/auto/',
    warmUrl: 'https://monsterflick.github.io/meridian-observatory/',
  },
  'cadence-acoustics': {
    name: 'Cadence Acoustics',
    prefix: 'cadence',
    url: 'https://monsterflick.github.io/cadence-acoustics/auto/',
    warmUrl: 'https://monsterflick.github.io/cadence-acoustics/',
  },
  'forma-index': {
    name: 'Forma Index',
    prefix: 'forma',
    url: 'https://monsterflick.github.io/forma-index/auto/',
    warmUrl: 'https://monsterflick.github.io/forma-index/',
  },
  'aeris-retreat': {
    name: 'Aeris Retreat',
    prefix: 'aeris',
    url: 'https://monsterflick.github.io/aeris-retreat/auto/',
    warmUrl: 'https://monsterflick.github.io/aeris-retreat/',
  },
};

const VIRTUAL_CLOCK_SCRIPT = () => {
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
      y: Math.round(window.scrollY || window.pageYOffset || 0),
      maxY: Math.max(0, Math.round(document.documentElement.scrollHeight - window.innerHeight)),
    };
  };
};

async function recordDevice(browser, slug, cfg, deviceName, viewport, outFile, heroOutPath) {
  const frameDir = path.join(
    'C:/Users/Admin/.gemini/antigravity/brain/29d2af67-e486-4576-916f-4ccc14745aea/scratch',
    `gh-frames-${cfg.prefix}-${deviceName}`
  );
  const outDir = path.join(REPO_ROOT, 'recordings', slug);
  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(path.dirname(heroOutPath), { recursive: true });

  // Pre-warm cache
  const warmPage = await browser.newPage();
  await warmPage.setViewport(viewport);
  await warmPage.goto(cfg.warmUrl, { waitUntil: 'networkidle0', timeout: 60000 });
  await warmPage.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 900));
  // Save crisp scrollY=0 hero image straight from the warmed main site
  await warmPage.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 350));
  await warmPage.screenshot({ path: heroOutPath, type: 'jpeg', quality: 92 });
  await warmPage.close();

  // Record /auto with deterministic 60fps virtual clock
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.evaluateOnNewDocument(VIRTUAL_CLOCK_SCRIPT);

  await page.goto(cfg.url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);

  const fps = 60;
  const dtMs = 1000 / fps;
  const maxFrames = fps * 38; // cap at 38s to keep Reels punchy
  let maxSeenScroll = 0;
  let bottomStableFrames = 0;
  let outIdx = 0;

  // Step 12 warmup ticks (~0.2s) for initial mount
  for (let w = 0; w < 12; w++) {
    await page.evaluate((dt) => window.__stepFrame(dt), dtMs);
  }

  for (let f = 0; f < maxFrames; f++) {
    const state = await page.evaluate((dt) => window.__stepFrame(dt), dtMs);
    await page.screenshot({
      path: path.join(frameDir, `frame_${String(outIdx++).padStart(5, '0')}.jpg`),
      type: 'jpeg',
      quality: 90,
    });

    if (state.y > maxSeenScroll) maxSeenScroll = state.y;
    if (state.maxY > 300 && state.y >= state.maxY - 12 && maxSeenScroll > 300) {
      bottomStableFrames++;
      if (bottomStableFrames >= 75) {
        console.log(`[${slug}:${deviceName}] Reached bottom (${state.y}/${state.maxY}) at ${outIdx} frames (${(outIdx / fps).toFixed(1)}s)`);
        break;
      }
    } else {
      bottomStableFrames = 0;
    }
  }

  if (maxSeenScroll < 200) {
    console.warn(`[WARN] ${slug}:${deviceName} maxSeenScroll=${maxSeenScroll} — check /auto scroll!`);
  }

  await page.close();

  const outPath = path.join(outDir, outFile);
  execSync(
    `ffmpeg -y -framerate 60 -i "${frameDir}/frame_%05d.jpg" -c:v libx264 -pix_fmt yuv420p -crf 14 -preset fast -movflags +faststart "${outPath}"`,
    { stdio: 'pipe' }
  );
  fs.rmSync(frameDir, { recursive: true, force: true });
  console.log(`[DONE] ${outPath} (${outIdx} frames, ${(outIdx / 60).toFixed(1)}s, maxScroll=${maxSeenScroll})`);
}

async function main() {
  const args = process.argv.slice(2);
  const targets = args.length === 0 || args[0] === 'all' ? Object.keys(SITES) : args;

  for (const t of targets) {
    if (!SITES[t]) {
      console.error('Unknown site:', t);
      process.exit(1);
    }
  }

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
    for (const slug of targets) {
      const cfg = SITES[slug];
      const assetsDir = path.join(REPO_ROOT, 'social', 'posts', `${slug}-showcase`, 'assets');
      console.log(`\n=== Recording ${cfg.name} (${slug}) ===`);
      await recordDevice(
        browser,
        slug,
        cfg,
        'desktop',
        { width: 1920, height: 1080, deviceScaleFactor: 1 },
        `${cfg.prefix}-desktop-1080p-60fps.mp4`,
        path.join(assetsDir, 'desktop-hero.jpg')
      );
      await recordDevice(
        browser,
        slug,
        cfg,
        'mobile',
        { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
        `${cfg.prefix}-mobile-60fps.mp4`,
        path.join(assetsDir, 'mobile-hero.jpg')
      );
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
