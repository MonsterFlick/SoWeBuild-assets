const fs = require('fs');
const path = require('path');

const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
if (!module.paths.includes(GLOBAL_NPM)) {
  module.paths.push(GLOBAL_NPM);
}

const ROOT_DIR = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(ROOT_DIR, 'social', 'posts');
const TEMPLATES_DIR = path.join(ROOT_DIR, 'social', 'templates');
const SCHEDULE_MD = path.join(ROOT_DIR, 'social', 'SCHEDULE.md');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function loadPuppeteer() {
  try {
    return require('puppeteer');
  } catch (e) {
    return require('puppeteer-core');
  }
}

function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const entries = fs.readdirSync(POSTS_DIR, { withFileTypes: true });
  const posts = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const jsonPath = path.join(POSTS_DIR, slug, 'post.json');
    if (!fs.existsSync(jsonPath)) continue;
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const renderDir = path.join(POSTS_DIR, slug, 'render');
    const renderedFiles = fs.existsSync(renderDir)
      ? fs.readdirSync(renderDir).filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f))
      : [];
    posts.push({ slug, dir: path.join(POSTS_DIR, slug), jsonPath, renderDir, renderedFiles, data });
  }
  posts.sort((a, b) => {
    const da = `${a.data.scheduledDate || '9999-99-99'} ${a.data.scheduledTime24h || '23:59'}`;
    const db = `${b.data.scheduledDate || '9999-99-99'} ${b.data.scheduledTime24h || '23:59'}`;
    return da.localeCompare(db);
  });
  return posts;
}

function daysBetween(isoDateStr) {
  if (!isoDateStr) return 0;
  const ms = Date.now() - new Date(isoDateStr).getTime();
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

function writeScheduleMd(posts) {
  const lines = [
    '# SoWeBuild — Social Posting Schedule & Lifecycle',
    '',
    '> Auto-generated from `social/posts/*/post.json` via `npm run social:schedule`.',
    '> Rendered images are stored in `social/posts/<slug>/render/` (gitignored) and automatically cleaned **10 days after posting** via `npm run social:cleanup`. Recreate any post anytime with `npm run social:render <slug>`.',
    '',
    '## Queue & History',
    '',
    '| Date | Day | Time (24h IST) | Platform | Format | Post Folder | Framework | Status | Rendered |',
    '| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
  ];

  for (const p of posts) {
    const d = p.data;
    const statusLabel = d.status === 'posted'
      ? `posted (${(d.postedAt || '').slice(0, 10)})`
      : d.status || 'scheduled';
    const renderedLabel = p.renderedFiles.length > 0 ? `${p.renderedFiles.length} file(s)` : 'cleaned / none';
    lines.push(
      `| ${d.scheduledDate || '-'} | ${d.scheduledDay || '-'} | \`${d.scheduledTime24h || '-'}\` | ${d.platforms.join(', ')} | ${d.format} | \`social/posts/${p.slug}/\` | ${d.framework || '-'} | **${statusLabel}** | ${renderedLabel} |`
    );
  }

  lines.push(
    '',
    '## Quick Commands',
    '',
    '- `npm run social:status` — Check what is due today, upcoming, or ready for 10-day cleanup',
    '- `npm run social:render [slug]` — Render PNGs for all scheduled posts or one specific post',
    '- `npm run social:mark-posted <slug> [postUrl]` — Mark a post as published and timestamp it',
    '- `npm run social:cleanup` — Delete `render/` PNGs for posts published >= 10 days ago (keeps `post.json` & `caption.md` to recreate anytime)',
    ''
  );

  fs.writeFileSync(SCHEDULE_MD, lines.join('\n'), 'utf8');
}

async function renderPosts(targetSlug) {
  const posts = getAllPosts().filter((p) => !targetSlug || p.slug === targetSlug);
  if (posts.length === 0) {
    console.error(targetSlug ? `Post "${targetSlug}" not found.` : 'No posts found.');
    process.exit(1);
  }

  const puppeteer = loadPuppeteer();
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: CHROME_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=max'],
  });

  for (const p of posts) {
    // By default, if no slug passed, skip already-cleaned posted items older than 10 days
    if (!targetSlug && p.data.status === 'posted' && daysBetween(p.data.postedAt) >= (p.data.cleanupAfterDays || 10)) {
      console.log(`[SKIP] ${p.slug} (posted >= 10 days ago; pass "${p.slug}" explicitly to recreate)`);
      continue;
    }

    fs.mkdirSync(p.renderDir, { recursive: true });

    if (p.data.type === 'carousel') {
      // Validate referenced assets exist before rendering
      const missingAssets = [];
      for (const slide of p.data.slides) {
        const html = slide.visualHtml || '';
        const matches = html.matchAll(/src="assets\/([^"]+)"/g);
        for (const m of matches) {
          const assetFile = path.join(p.dir, 'assets', m[1]);
          if (!fs.existsSync(assetFile)) {
            missingAssets.push(`social/posts/${p.slug}/assets/${m[1]}`);
          }
        }
      }
      if (missingAssets.length > 0) {
        console.error(`[MISSING ASSET] ${p.slug}: Please provide missing asset(s) before rendering:\n  - ${missingAssets.join('\n  - ')}`);
        process.exit(1);
      }

      const page = await browser.newPage();
      await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
      const tplUrl = 'file:///' + path.join(TEMPLATES_DIR, 'carousel.html').replace(/\\/g, '/');
      await page.goto(tplUrl, { waitUntil: 'networkidle0' });
      const assetBase = 'file:///' + path.join(p.dir, 'assets').replace(/\\/g, '/');

      for (let i = 0; i < p.data.slides.length; i++) {
        const slide = Object.assign({}, p.data.slides[i], { assetBase });
        await page.evaluate((s) => window.__renderSlide(s), slide);
        await page.evaluate(() => document.fonts.ready);
        const outName = `slide-${String(i + 1).padStart(2, '0')}.png`;
        await page.screenshot({ path: path.join(p.renderDir, outName), type: 'png', omitBackground: false });
        console.log(`[RENDERED] ${p.slug}/render/${outName}`);
      }
      await page.close();
    } else if (p.data.type === 'static-pack' && Array.isArray(p.data.variants)) {
      for (const v of p.data.variants) {
        const page = await browser.newPage();
        await page.setViewport({ width: v.width, height: v.height, deviceScaleFactor: 2 });
        const tplUrl = 'file:///' + path.join(TEMPLATES_DIR, v.template).replace(/\\/g, '/');
        await page.goto(tplUrl, { waitUntil: 'networkidle0' });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(p.renderDir, v.output), type: 'png', omitBackground: false });
        await page.close();
        console.log(`[RENDERED] ${p.slug}/render/${v.output}`);
      }
    }
  }

  await browser.close();
  writeScheduleMd(getAllPosts());
}

function showStatus() {
  const posts = getAllPosts();
  const today = new Date().toISOString().slice(0, 10);
  console.log(`\nSoWeBuild Social Queue (Today: ${today})\n`);
  for (const p of posts) {
    const d = p.data;
    const dueFlag = d.status !== 'posted' && d.scheduledDate === today ? ' [DUE TODAY]' : '';
    const cleanDays = d.status === 'posted' ? daysBetween(d.postedAt) : null;
    const cleanFlag = cleanDays !== null && cleanDays >= (d.cleanupAfterDays || 10) && p.renderedFiles.length > 0
      ? ' [READY FOR 10-DAY CLEANUP]'
      : '';
    console.log(
      `- ${d.scheduledDate} ${d.scheduledTime24h} | ${p.slug.padEnd(20)} | ${(d.status || 'scheduled').padEnd(9)} | files:${p.renderedFiles.length}${dueFlag}${cleanFlag}`
    );
  }
  console.log('');
}

function markPosted(slug, postUrl) {
  if (!slug) {
    console.error('Usage: node scripts/social-manager.cjs mark-posted <slug> [postUrl]');
    process.exit(1);
  }
  const jsonPath = path.join(POSTS_DIR, slug, 'post.json');
  if (!fs.existsSync(jsonPath)) {
    console.error(`Post "${slug}" not found.`);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  data.status = 'posted';
  data.postedAt = new Date().toISOString();
  if (postUrl) data.postUrl = postUrl;
  fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  writeScheduleMd(getAllPosts());
  console.log(`[POSTED] ${slug} marked as posted at ${data.postedAt}`);
}

function cleanupRenders(dryRun) {
  const posts = getAllPosts();
  let removedFiles = 0;
  let freedBytes = 0;

  for (const p of posts) {
    const d = p.data;
    const maxDays = d.cleanupAfterDays || 10;
    if (d.status !== 'posted' || !d.postedAt) continue;
    const ageDays = daysBetween(d.postedAt);
    if (ageDays < maxDays) continue;
    if (!fs.existsSync(p.renderDir)) continue;

    for (const file of fs.readdirSync(p.renderDir)) {
      const full = path.join(p.renderDir, file);
      const stat = fs.statSync(full);
      freedBytes += stat.size;
      removedFiles++;
      if (!dryRun) {
        fs.unlinkSync(full);
      }
      console.log(`[${dryRun ? 'DRY-RUN' : 'CLEANED'}] ${p.slug}/render/${file} (posted ${ageDays}d ago)`);
    }
    if (!dryRun && fs.readdirSync(p.renderDir).length === 0) {
      fs.rmdirSync(p.renderDir);
    }
  }

  writeScheduleMd(getAllPosts());
  console.log(`\n${dryRun ? 'Would remove' : 'Removed'} ${removedFiles} file(s), freeing ${(freedBytes / (1024 * 1024)).toFixed(2)} MB. Source post.json kept to recreate anytime.`);
}

async function main() {
  const [, , cmd, arg1, arg2] = process.argv;
  if (cmd === 'render') {
    await renderPosts(arg1);
  } else if (cmd === 'status') {
    showStatus();
  } else if (cmd === 'schedule') {
    writeScheduleMd(getAllPosts());
    console.log('Updated social/SCHEDULE.md');
  } else if (cmd === 'mark-posted') {
    markPosted(arg1, arg2);
  } else if (cmd === 'cleanup') {
    cleanupRenders(arg1 === '--dry-run');
  } else {
    console.log('Usage: node scripts/social-manager.cjs <render|status|schedule|mark-posted|cleanup> [args]');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
