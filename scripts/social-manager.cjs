const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
if (!module.paths.includes(GLOBAL_NPM)) {
  module.paths.push(GLOBAL_NPM);
}

const ROOT_DIR = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(ROOT_DIR, 'social', 'posts');
const TEMPLATES_DIR = path.join(ROOT_DIR, 'social', 'templates');
const DB_PATH = path.join(ROOT_DIR, 'social', 'social.db');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// India + Global 24h IST Master Schedule for NEW posts (from RULES.md)
const MASTER_SLOTS = {
  1: { day: 'Monday',    time: '19:00', defaultFormat: 'carousel' },
  2: { day: 'Tuesday',   time: '19:30', defaultFormat: 'reel' },
  3: { day: 'Wednesday', time: '12:30', defaultFormat: 'reel' },
  4: { day: 'Thursday',  time: '20:00', defaultFormat: 'reel' },
  5: { day: 'Friday',    time: '18:30', defaultFormat: 'offer' },
  0: { day: 'Sunday',    time: '20:30', defaultFormat: 'carousel' },
};

function openDb() {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS posts (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      format TEXT NOT NULL,
      framework TEXT,
      platforms TEXT NOT NULL,
      scheduled_date TEXT,
      scheduled_day TEXT,
      scheduled_time TEXT,
      status TEXT NOT NULL DEFAULT 'scheduled',
      posted_at TEXT,
      post_url TEXT,
      cleanup_after_days INTEGER NOT NULL DEFAULT 10,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS post_metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL REFERENCES posts(slug) ON DELETE CASCADE,
      reach INTEGER DEFAULT 0,
      likes INTEGER DEFAULT 0,
      sends INTEGER DEFAULT 0,
      saves INTEGER DEFAULT 0,
      comments INTEGER DEFAULT 0,
      avg_watch_sec REAL DEFAULT 0,
      recorded_at TEXT NOT NULL
    );
  `);
  return db;
}

function loadPuppeteer() {
  try {
    return require('puppeteer');
  } catch (e) {
    return require('puppeteer-core');
  }
}

function scanPostFolders() {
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
  return posts;
}

function syncDb(db) {
  const folderPosts = scanPostFolders();
  const now = new Date().toISOString();
  const upsert = db.prepare(`
    INSERT INTO posts (
      slug, title, type, format, framework, platforms,
      scheduled_date, scheduled_day, scheduled_time,
      status, posted_at, post_url, cleanup_after_days, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET
      title = excluded.title,
      type = excluded.type,
      format = excluded.format,
      framework = excluded.framework,
      platforms = excluded.platforms,
      scheduled_date = excluded.scheduled_date,
      scheduled_day = excluded.scheduled_day,
      scheduled_time = excluded.scheduled_time,
      cleanup_after_days = excluded.cleanup_after_days,
      updated_at = excluded.updated_at
  `);

  const slugsInRepo = new Set();
  for (const p of folderPosts) {
    slugsInRepo.add(p.slug);
    const d = p.data;
    upsert.run(
      p.slug,
      d.title || p.slug,
      d.type || 'carousel',
      d.format || 'carousel-4x5',
      d.framework || null,
      JSON.stringify(d.platforms || ['instagram']),
      d.scheduledDate || null,
      d.scheduledDay || null,
      d.scheduledTime24h || null,
      d.status || 'scheduled',
      d.postedAt || null,
      d.postUrl || null,
      d.cleanupAfterDays || 10,
      now
    );
  }

  // Remove stale rows for deleted folders
  const existingRows = db.prepare('SELECT slug FROM posts').all();
  const delStmt = db.prepare('DELETE FROM posts WHERE slug = ?');
  for (const row of existingRows) {
    if (!slugsInRepo.has(row.slug)) {
      delStmt.run(row.slug);
    }
  }
  return folderPosts;
}

function daysBetween(isoDateStr) {
  if (!isoDateStr) return 0;
  return Math.floor((Date.now() - new Date(isoDateStr).getTime()) / (1000 * 60 * 60 * 24));
}

function countRenderedFiles(slug) {
  const renderDir = path.join(POSTS_DIR, slug, 'render');
  if (!fs.existsSync(renderDir)) return 0;
  return fs.readdirSync(renderDir).filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f)).length;
}

function showStatus(db, onlyDue = false) {
  syncDb(db);
  const today = new Date().toISOString().slice(0, 10);
  const sql = onlyDue
    ? `SELECT * FROM posts WHERE status = 'scheduled' AND scheduled_date <= ? ORDER BY scheduled_date ASC, scheduled_time ASC`
    : `SELECT * FROM posts ORDER BY scheduled_date ASC, scheduled_time ASC`;
  const rows = onlyDue ? db.prepare(sql).all(today) : db.prepare(sql).all();

  console.log(`\nSoWeBuild Social DB (social/social.db · Today: ${today})\n`);
  if (rows.length === 0) {
    console.log('No matching posts.');
    return;
  }
  for (const r of rows) {
    const files = countRenderedFiles(r.slug);
    const dueFlag = r.status === 'scheduled' && r.scheduled_date === today ? ' [DUE TODAY]'
      : (r.status === 'scheduled' && r.scheduled_date && r.scheduled_date < today ? ' [OVERDUE]' : '');
    const age = r.status === 'posted' && r.posted_at ? daysBetween(r.posted_at) : null;
    const cleanFlag = age !== null && age >= r.cleanup_after_days && files > 0 ? ' [READY FOR 10-DAY CLEANUP]' : '';
    console.log(
      `- ${r.scheduled_date || 'unscheduled'} ${r.scheduled_time || '--:--'} | ${r.slug.padEnd(25)} | ${r.status.padEnd(9)} | files:${files}${dueFlag}${cleanFlag}`
    );
  }
  console.log('');
}

function findNextSlot(db, kind = 'any') {
  syncDb(db);
  const booked = new Set(
    db.prepare(`SELECT scheduled_date FROM posts WHERE scheduled_date IS NOT NULL`).all().map((r) => r.scheduled_date)
  );
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  for (let i = 0; i < 60; i++) {
    const iso = cursor.toISOString().slice(0, 10);
    const dow = cursor.getDay();
    const slot = MASTER_SLOTS[dow];
    if (slot && !booked.has(iso)) {
      if (kind === 'any' || slot.defaultFormat === kind || (kind === 'carousel' && (dow === 1 || dow === 0 || dow === 3))) {
        console.log(`\nNext Open Slot (${kind}): ${iso} (${slot.day}) at ${slot.time} IST [recommended: ${slot.defaultFormat}]\n`);
        return;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  console.log('No open slot found in the next 60 days.');
}

function markPosted(db, slug, postUrl) {
  if (!slug) {
    console.error('Usage: npm run social:mark-posted <slug> [postUrl]');
    process.exit(1);
  }
  syncDb(db);
  const row = db.prepare('SELECT * FROM posts WHERE slug = ?').get(slug);
  if (!row) {
    console.error(`Post "${slug}" not found in social.db.`);
    process.exit(1);
  }
  const now = new Date().toISOString();
  db.prepare(`UPDATE posts SET status = 'posted', posted_at = ?, post_url = COALESCE(?, post_url), updated_at = ? WHERE slug = ?`)
    .run(now, postUrl || null, now, slug);

  const jsonPath = path.join(POSTS_DIR, slug, 'post.json');
  if (fs.existsSync(jsonPath)) {
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    data.status = 'posted';
    data.postedAt = now;
    if (postUrl) data.postUrl = postUrl;
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  }
  console.log(`[POSTED] ${slug} saved in social.db at ${now}`);
}

function logMetrics(db, slug, kvArgs) {
  if (!slug) {
    console.error('Usage: npm run social:log-metrics <slug> reach=1200 likes=60 sends=18 saves=24 comments=5');
    process.exit(1);
  }
  syncDb(db);
  const row = db.prepare('SELECT slug FROM posts WHERE slug = ?').get(slug);
  if (!row) {
    console.error(`Post "${slug}" not found in social.db.`);
    process.exit(1);
  }
  const m = { reach: 0, likes: 0, sends: 0, saves: 0, comments: 0, avg_watch_sec: 0 };
  for (const arg of kvArgs) {
    const [k, v] = arg.split('=');
    if (k && v !== undefined && k in m) m[k] = Number(v) || 0;
  }
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO post_metrics (slug, reach, likes, sends, saves, comments, avg_watch_sec, recorded_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(slug, m.reach, m.likes, m.sends, m.saves, m.comments, m.avg_watch_sec, now);

  const sendsRate = m.reach ? ((m.sends / m.reach) * 100).toFixed(2) : '0.00';
  const saveRate = m.reach ? ((m.saves / m.reach) * 100).toFixed(2) : '0.00';
  console.log(`[METRICS] ${slug} logged: reach=${m.reach}, sends/reach=${sendsRate}%, saves/reach=${saveRate}%`);
}

function showTop(db) {
  syncDb(db);
  const rows = db.prepare(`
    SELECT p.slug, p.framework, m.reach, m.sends, m.saves, m.likes,
      ROUND(CASE WHEN m.reach > 0 THEN (m.sends * 100.0 / m.reach) ELSE 0 END, 2) AS sends_pct,
      ROUND(CASE WHEN m.reach > 0 THEN (m.saves * 100.0 / m.reach) ELSE 0 END, 2) AS saves_pct
    FROM post_metrics m
    JOIN posts p ON p.slug = m.slug
    ORDER BY sends_pct DESC, saves_pct DESC
    LIMIT 10
  `).all();
  console.log('\nTop Performing Posts (by Sends/Reach & Saves/Reach):\n');
  if (rows.length === 0) {
    console.log('No metrics logged yet. Use: npm run social:log-metrics <slug> reach=... sends=... saves=...');
    return;
  }
  for (const r of rows) {
    console.log(`- ${r.slug.padEnd(25)} | ${String(r.framework || '-').padEnd(15)} | reach:${r.reach} | sends:${r.sends_pct}% | saves:${r.saves_pct}%`);
  }
  console.log('');
}

async function renderPosts(db, targetSlug) {
  const folderPosts = syncDb(db);
  const posts = folderPosts.filter((p) => !targetSlug || p.slug === targetSlug);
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
    const dbRow = db.prepare('SELECT status, posted_at, cleanup_after_days FROM posts WHERE slug = ?').get(p.slug);
    if (!targetSlug && dbRow && dbRow.status === 'posted' && daysBetween(dbRow.posted_at) >= (dbRow.cleanup_after_days || 10)) {
      console.log(`[SKIP] ${p.slug} (posted >= 10 days ago; pass "${p.slug}" explicitly to recreate)`);
      continue;
    }

    if (p.data.type === 'carousel') {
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

      fs.mkdirSync(p.renderDir, { recursive: true });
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
      fs.mkdirSync(p.renderDir, { recursive: true });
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
}

function cleanupRenders(db, dryRun) {
  syncDb(db);
  const rows = db.prepare(`
    SELECT slug, posted_at, cleanup_after_days FROM posts
    WHERE status = 'posted' AND posted_at IS NOT NULL
  `).all();

  let removedFiles = 0;
  let freedBytes = 0;

  for (const r of rows) {
    const ageDays = daysBetween(r.posted_at);
    if (ageDays < (r.cleanup_after_days || 10)) continue;
    const renderDir = path.join(POSTS_DIR, r.slug, 'render');
    if (!fs.existsSync(renderDir)) continue;

    for (const file of fs.readdirSync(renderDir)) {
      const full = path.join(renderDir, file);
      freedBytes += fs.statSync(full).size;
      removedFiles++;
      if (!dryRun) fs.unlinkSync(full);
      console.log(`[${dryRun ? 'DRY-RUN' : 'CLEANED'}] ${r.slug}/render/${file} (posted ${ageDays}d ago)`);
    }
    if (!dryRun && fs.readdirSync(renderDir).length === 0) {
      fs.rmdirSync(renderDir);
    }
  }

  console.log(`\n${dryRun ? 'Would remove' : 'Removed'} ${removedFiles} file(s), freeing ${(freedBytes / (1024 * 1024)).toFixed(2)} MB. Source post.json + social.db kept.`);
}

async function main() {
  const db = openDb();
  const [, , cmd, arg1, ...rest] = process.argv;
  if (cmd === 'sync') {
    syncDb(db);
    console.log(`Synced social/posts/*/post.json -> social/social.db`);
  } else if (cmd === 'render') {
    await renderPosts(db, arg1);
  } else if (cmd === 'status') {
    showStatus(db, false);
  } else if (cmd === 'due') {
    showStatus(db, true);
  } else if (cmd === 'next-slot') {
    findNextSlot(db, arg1 || 'any');
  } else if (cmd === 'mark-posted') {
    markPosted(db, arg1, rest[0]);
  } else if (cmd === 'log-metrics') {
    logMetrics(db, arg1, rest);
  } else if (cmd === 'top') {
    showTop(db);
  } else if (cmd === 'cleanup') {
    cleanupRenders(db, arg1 === '--dry-run');
  } else {
    console.log('Usage: node --no-warnings scripts/social-manager.cjs <sync|status|due|next-slot|render|mark-posted|log-metrics|top|cleanup>');
  }
  db.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
