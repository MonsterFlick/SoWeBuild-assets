const fs = require('fs');
const path = require('path');
const puppeteer = require('d:/sowebuild/SoWeBuild-assets/node_modules/puppeteer-core');

const OUT_DIR = path.resolve(__dirname, '../google-ads');

const SHARED_HEAD = `
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #0F0E17;
      color: #FFFFFF;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }
    .serif-accent {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
      font-weight: 400;
      color: #C084FC;
    }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .glow-tr {
      position: absolute;
      top: -120px; right: -120px;
      width: 520px; height: 520px;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.38) 0%, rgba(124, 58, 237, 0) 70%);
      pointer-events: none;
    }
    .glow-bl {
      position: absolute;
      bottom: -140px; left: -120px;
      width: 460px; height: 460px;
      background: radial-gradient(circle, rgba(147, 51, 234, 0.28) 0%, rgba(147, 51, 234, 0) 70%);
      pointer-events: none;
    }
    .brand-row {
      display: flex; align-items: center; gap: 14px;
    }
    .brand-box {
      width: 46px; height: 46px;
      border-radius: 12px;
      background: rgba(124, 58, 237, 0.16);
      border: 1px solid rgba(192, 132, 252, 0.35);
      display: flex; align-items: center; justify-content: center;
    }
    .brand-name { font-size: 26px; font-weight: 800; letter-spacing: -0.02em; }
    .brand-name .dot { color: #A855F7; }
    .pill {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 8px 16px;
      border-radius: 9999px;
      background: rgba(124, 58, 237, 0.18);
      border: 1px solid rgba(192, 132, 252, 0.38);
      color: #E9D5FF;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .cta-btn {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 16px 28px;
      border-radius: 12px;
      background: linear-gradient(135deg, #9333EA 0%, #7C3AED 100%);
      color: #FFFFFF;
      font-weight: 700;
      font-size: 20px;
      box-shadow: 0 12px 30px rgba(124, 58, 237, 0.4);
    }
    .check-list {
      display: flex; flex-direction: column; gap: 12px;
    }
    .check-item {
      display: flex; align-items: center; gap: 12px;
      font-size: 20px; font-weight: 500; color: #E2E8F0;
    }
    .check-dot {
      width: 24px; height: 24px; border-radius: 50%;
      background: rgba(124, 58, 237, 0.25);
      border: 1px solid #A855F7;
      display: flex; align-items: center; justify-content: center;
      color: #C084FC; font-size: 14px; font-weight: 800;
      flex-shrink: 0;
    }
  </style>
`;

const SLASH_SVG = (w = 24, h = 34) => `
  <svg viewBox="0 0 40 60" width="${w}" height="${h}" fill="none">
    <polygon points="26,2 38,2 14,58 2,58" fill="url(#swbSlashAd)" />
    <defs>
      <linearGradient id="swbSlashAd" x1="2" y1="2" x2="38" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#C084FC" />
        <stop offset="50%" stop-color="#9333EA" />
        <stop offset="100%" stop-color="#7C3AED" />
      </linearGradient>
    </defs>
  </svg>
`;

const TARGETS = [
  {
    name: 'ad-landscape-1200x628.png',
    width: 1200,
    height: 628,
    html: `<!DOCTYPE html><html><head>${SHARED_HEAD}</head><body>
      <div style="position:relative; width:1200px; height:628px; padding:54px 64px; display:flex; flex-direction:column; justify-content:space-between; background: linear-gradient(135deg, #0F0E17 0%, #171429 100%);">
        <div class="glow-tr"></div><div class="glow-bl"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; z-index:2;">
          <div class="brand-row">
            <div class="brand-box">${SLASH_SVG(22, 32)}</div>
            <div class="brand-name">SoWeBuild<span class="dot">.in</span></div>
          </div>
          <div class="pill">Custom Business Websites</div>
        </div>
        <div style="display:grid; grid-template-columns: 1.35fr 0.85fr; gap: 40px; align-items:center; z-index:2;">
          <div>
            <h1 style="font-size: 56px; font-weight: 800; line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 18px;">
              Need a Website<br/>for Your <span class="serif-accent" style="font-size:64px;">Business?</span>
            </h1>
            <p style="font-size: 21px; color: #CBD5E1; line-height: 1.45; margin-bottom: 26px;">
              High-speed, SEO-ready websites engineered with Next.js &amp; React—built to convert visitors into customers.
            </p>
            <div style="display:flex; align-items:center; gap: 22px;">
              <div class="cta-btn">Get Free Quote &rarr;</div>
              <div class="mono" style="font-size:17px; color:#C084FC; font-weight:700;">Starting ₹25,000</div>
            </div>
          </div>
          <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 28px 30px;">
            <div class="mono" style="font-size:12px; color:#A855F7; font-weight:700; letter-spacing:0.08em; margin-bottom:16px;">WHY SOWEBUILD.IN</div>
            <div class="check-list">
              <div class="check-item"><span class="check-dot">&#10003;</span> Mobile-First &amp; Fast</div>
              <div class="check-item"><span class="check-dot">&#10003;</span> SEO &amp; Lead Optimized</div>
              <div class="check-item"><span class="check-dot">&#10003;</span> 100% Code Ownership</div>
              <div class="check-item"><span class="check-dot">&#10003;</span> 30-Day Launch Support</div>
            </div>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; z-index:2;">
          <div class="mono" style="font-size:14px; color:#94A3B8;">sowebuild.in &middot; +91 77568 98550</div>
          <div class="mono" style="font-size:14px; color:#94A3B8;">Mumbai &middot; Pan-India Delivery</div>
        </div>
      </div>
    </body></html>`
  },
  {
    name: 'ad-square-1200x1200.png',
    width: 1200,
    height: 1200,
    html: `<!DOCTYPE html><html><head>${SHARED_HEAD}</head><body>
      <div style="position:relative; width:1200px; height:1200px; padding:76px; display:flex; flex-direction:column; justify-content:space-between; background: linear-gradient(145deg, #0F0E17 0%, #19152E 100%);">
        <div class="glow-tr"></div><div class="glow-bl"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; z-index:2;">
          <div class="brand-row">
            <div class="brand-box" style="width:58px; height:58px;">${SLASH_SVG(28, 40)}</div>
            <div class="brand-name" style="font-size:34px;">SoWeBuild<span class="dot">.in</span></div>
          </div>
          <div class="pill" style="font-size:16px; padding:10px 20px;">Web Design &amp; Dev</div>
        </div>
        <div style="z-index:2;">
          <h1 style="font-size: 86px; font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 28px;">
            Need a Website<br/>for Your<br/><span class="serif-accent" style="font-size:96px;">Business?</span>
          </h1>
          <p style="font-size: 30px; color: #CBD5E1; line-height: 1.45; margin-bottom: 42px; max-width: 920px;">
            Launch a fast, modern, SEO-ready website engineered to grow your brand and capture leads.
          </p>
          <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 22px; padding: 34px 38px; display:grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-bottom: 44px;">
            <div class="check-item" style="font-size:24px;"><span class="check-dot">&#10003;</span> Starting ₹25,000</div>
            <div class="check-item" style="font-size:24px;"><span class="check-dot">&#10003;</span> 100% IP Ownership</div>
            <div class="check-item" style="font-size:24px;"><span class="check-dot">&#10003;</span> Mobile &amp; SEO Ready</div>
            <div class="check-item" style="font-size:24px;"><span class="check-dot">&#10003;</span> 30-Day Support</div>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div class="cta-btn" style="font-size:26px; padding:22px 40px;">Get Your Free Quote &rarr;</div>
            <div class="mono" style="font-size:22px; color:#C084FC; font-weight:700;">sowebuild.in</div>
          </div>
        </div>
        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 22px; display:flex; justify-content:space-between; z-index:2;">
          <div class="mono" style="font-size:18px; color:#94A3B8;">+91 77568 98550</div>
          <div class="mono" style="font-size:18px; color:#94A3B8;">Engineered from zero to production</div>
        </div>
      </div>
    </body></html>`
  },
  {
    name: 'ad-portrait-960x1200.png',
    width: 960,
    height: 1200,
    html: `<!DOCTYPE html><html><head>${SHARED_HEAD}</head><body>
      <div style="position:relative; width:960px; height:1200px; padding:68px; display:flex; flex-direction:column; justify-content:space-between; background: linear-gradient(155deg, #0F0E17 0%, #19152E 100%);">
        <div class="glow-tr"></div><div class="glow-bl"></div>
        <div style="display:flex; justify-content:space-between; align-items:center; z-index:2;">
          <div class="brand-row">
            <div class="brand-box" style="width:52px; height:52px;">${SLASH_SVG(25, 36)}</div>
            <div class="brand-name" style="font-size:30px;">SoWeBuild<span class="dot">.in</span></div>
          </div>
          <div class="pill">Business Websites</div>
        </div>
        <div style="z-index:2;">
          <h1 style="font-size: 74px; font-weight: 800; line-height: 1.06; letter-spacing: -0.03em; margin-bottom: 24px;">
            Need a Website<br/>for Your<br/><span class="serif-accent" style="font-size:84px;">Business?</span>
          </h1>
          <p style="font-size: 26px; color: #CBD5E1; line-height: 1.45; margin-bottom: 36px;">
            Custom Next.js &amp; React websites built for speed, SEO, and conversions.
          </p>
          <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 30px 34px; margin-bottom: 40px;">
            <div class="check-list" style="gap: 18px;">
              <div class="check-item" style="font-size:23px;"><span class="check-dot">&#10003;</span> Custom Design — Starting ₹25,000</div>
              <div class="check-item" style="font-size:23px;"><span class="check-dot">&#10003;</span> Mobile-First &amp; SEO-Optimized</div>
              <div class="check-item" style="font-size:23px;"><span class="check-dot">&#10003;</span> 100% Source Code Ownership</div>
              <div class="check-item" style="font-size:23px;"><span class="check-dot">&#10003;</span> 30-Day Post-Launch Warranty</div>
            </div>
          </div>
          <div class="cta-btn" style="font-size:24px; padding:20px 36px; width:100%; justify-content:center;">Book Free Consultation &rarr;</div>
        </div>
        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; display:flex; justify-content:space-between; z-index:2;">
          <div class="mono" style="font-size:17px; color:#C084FC; font-weight:700;">sowebuild.in</div>
          <div class="mono" style="font-size:17px; color:#94A3B8;">+91 77568 98550</div>
        </div>
      </div>
    </body></html>`
  },
  {
    name: 'logo-square-1200x1200.png',
    width: 1200,
    height: 1200,
    html: `<!DOCTYPE html><html><head>${SHARED_HEAD}</head><body>
      <div style="width:1200px; height:1200px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:36px; background:#0F0E17;">
        <div style="width:360px; height:360px; border-radius:80px; background:rgba(124,58,237,0.16); border:3px solid rgba(192,132,252,0.4); display:flex; align-items:center; justify-content:center;">
          ${SLASH_SVG(180, 250)}
        </div>
        <div style="font-size:92px; font-weight:800; letter-spacing:-0.03em; color:#FFFFFF;">SoWeBuild<span style="color:#A855F7;">.in</span></div>
      </div>
    </body></html>`
  },
  {
    name: 'logo-landscape-1200x300.png',
    width: 1200,
    height: 300,
    html: `<!DOCTYPE html><html><head>${SHARED_HEAD}</head><body>
      <div style="width:1200px; height:300px; display:flex; align-items:center; justify-content:center; gap:36px; background:#0F0E17;">
        <div style="width:140px; height:140px; border-radius:32px; background:rgba(124,58,237,0.16); border:2px solid rgba(192,132,252,0.4); display:flex; align-items:center; justify-content:center;">
          ${SLASH_SVG(70, 98)}
        </div>
        <div style="font-size:96px; font-weight:800; letter-spacing:-0.03em; color:#FFFFFF;">SoWeBuild<span style="color:#A855F7;">.in</span></div>
      </div>
    </body></html>`
  }
];

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=max'],
  });
  try {
    for (const t of TARGETS) {
      const page = await browser.newPage();
      await page.setViewport({ width: t.width, height: t.height, deviceScaleFactor: 1 });
      await page.setContent(t.html, { waitUntil: 'networkidle0' });
      await page.evaluateHandle('document.fonts.ready');
      await new Promise(r => setTimeout(r, 400));
      const outPath = path.join(OUT_DIR, t.name);
      await page.screenshot({ path: outPath, type: 'png' });
      await page.close();
      console.log('Rendered:', outPath);
    }
  } finally {
    await browser.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
