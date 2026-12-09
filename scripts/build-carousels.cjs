const fs = require('fs');
const path = require('path');

const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
if (!module.paths.includes(GLOBAL_NPM)) {
  module.paths.push(GLOBAL_NPM);
}
let puppeteer;
try {
  puppeteer = require('puppeteer');
} catch (e) {
  puppeteer = require('puppeteer-core');
}

function ctaSlide(eyebrow, hMain, hAccent, body) {
  return {
    theme: 'dark',
    eyebrow,
    counter: '06 / 06',
    hMain,
    hAccent,
    body,
    isSwipe: false,
    footerRight: '@sowebuild.in · Engineered from zero to production',
    visualHtml: `
      <div class="cta-offer-box">
        <div class="cta-badges">
          <span class="cta-badge">SEO OPTIMIZED</span>
          <span class="cta-badge">AEO READY</span>
          <span class="cta-badge">GEO READY</span>
          <span class="cta-badge">MOBILE FIRST</span>
        </div>
        <div class="cta-action-title">Get a website for your business now.</div>
        <div class="cta-contact-grid">
          <div class="cta-contact-item">
            <span class="cta-contact-k">WEBSITE</span>
            <span class="cta-contact-v">sowebuild.in</span>
          </div>
          <div class="cta-contact-item">
            <span class="cta-contact-k">WHATSAPP / CALL</span>
            <span class="cta-contact-v">+91 75886 66776</span>
          </div>
        </div>
      </div>
    `,
  };
}

const CAROUSELS = [
  {
    slug: 'why-website',
    slides: [
      {
        isCover: true,
        eyebrow: 'BUSINESS GROWTH',
        counter: '01 / 06',
        hMain: 'Why your business needs',
        hAccent: 'a real website.',
        body: 'Even if Instagram brings you leads today.',
        isSwipe: true,
        footerRight: 'SWIPE TO SEE WHY ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">yourbusiness.in</span>
              <span class="status-pill status-green">LIVE 24/7</span>
            </div>
            <div class="ui-body">
              <div class="row-item">
                <span>Google Search Visibility</span>
                <span class="row-tag">SEO + AEO + GEO</span>
              </div>
              <div class="row-item">
                <span>Direct WhatsApp Leads</span>
                <span class="row-tag">NO MIDDLEMEN</span>
              </div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '01 · GOOGLE SEARCH',
        counter: '02 / 06',
        hMain: 'People search Google',
        hAccent: 'before they buy.',
        body: 'Instagram is for scrolling. Google is where ready buyers search your name, check reviews, and decide who to call.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="compare-grid">
            <div class="compare-card compare-bad">
              <span class="compare-label">WITHOUT A WEBSITE</span>
              <div class="compare-title">0 Results Found</div>
              <p class="compare-desc">Customers cannot verify your business and call your competitor instead.</p>
            </div>
            <div class="compare-card compare-good">
              <span class="compare-label">WITH A WEBSITE</span>
              <div class="compare-title">yourbusiness.in</div>
              <p class="compare-desc">Shows up clearly with services, reviews, and instant contact details.</p>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '02 · TRUST & PROOF',
        counter: '03 / 06',
        hMain: 'An Instagram page is',
        hAccent: 'not a storefront.',
        body: 'A dedicated website shows your services, real prices, past work, and location in one clean link, so serious clients trust you faster.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">What Buyers Check First</span>
              <span class="status-pill status-violet">TRUST SIGNALS</span>
            </div>
            <div class="ui-body">
              <div class="row-item"><span>Clear Services &amp; Scope</span><span class="row-tag">NO GUESSWORK</span></div>
              <div class="row-item"><span>Verified Client Reviews</span><span class="row-tag">4.9 RATING</span></div>
              <div class="row-item"><span>Location, Hours &amp; Contact</span><span class="row-tag">1-TAP ACCESS</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '03 · ALWAYS WORKING',
        counter: '04 / 06',
        hMain: 'Your website works',
        hAccent: '24/7 for your business.',
        body: 'Social posts disappear from feeds in 24 hours. Your website stays live around the clock, answering questions and bringing inquiries while you focus on work.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="compare-grid">
            <div class="compare-card compare-bad">
              <span class="compare-label">SOCIAL FEED POST</span>
              <div class="compare-title">Fades in 24 Hours</div>
              <p class="compare-desc">Hard to search later and buried under new content every day.</p>
            </div>
            <div class="compare-card compare-purple">
              <span class="compare-label">BUSINESS WEBSITE</span>
              <div class="compare-title">Always Discoverable</div>
              <p class="compare-desc">Works every hour on Google and AI search without daily posting.</p>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '04 · BETTER LEADS',
        counter: '05 / 06',
        hMain: 'Answer questions',
        hAccent: 'before they message.',
        body: 'Stop replying "Price please?" 30 times a day. Let your website explain your offer and send ready buyers straight to your WhatsApp.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="wa-ping">
            <div>
              <span class="wa-ping-label">HIGH-INTENT WHATSAPP LEAD</span>
              <span class="wa-ping-msg">"Hi, saw your services and pricing on your website. Can we book an appointment?"</span>
            </div>
            <span class="wa-ping-time">READY TO BUY</span>
          </div>
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>Fewer time-wasters in DMs</span><span class="row-tag">QUALIFIED LEADS</span></div>
            </div>
          </div>
        `,
      },
      ctaSlide(
        'BUILD WITH SOWEBUILD',
        'We build websites optimized for',
        'SEO, AEO & GEO.',
        'Fast, mobile-first business websites designed to show up on Google, AI search, and turn visitors into WhatsApp leads.'
      ),
    ],
  },
  {
    slug: 'what-is-seo',
    slides: [
      {
        isCover: true,
        eyebrow: 'SEARCH BASICS',
        counter: '01 / 06',
        hMain: 'What is SEO?',
        hAccent: '(Explained simply.)',
        body: 'How your business shows up when customers search on Google.',
        isSwipe: true,
        footerRight: 'SWIPE TO LEARN ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">google.com/search</span>
              <span class="status-pill status-violet">ORGANIC RANKING</span>
            </div>
            <div class="ui-body">
              <div class="row-item"><span>"best dental clinic near me"</span><span class="row-tag">#1 RESULT</span></div>
              <div class="row-item"><span>Free traffic without paying per click</span><span class="row-tag">24/7 LEADS</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '01 · ORGANIC REACH',
        counter: '02 / 06',
        hMain: 'Ranking on page 1',
        hAccent: 'without paying per click.',
        body: 'SEO stands for Search Engine Optimization. It helps Google understand your services so your business ranks first when buyers search.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="compare-grid">
            <div class="compare-card compare-bad">
              <span class="compare-label">PAID ADS ONLY</span>
              <div class="compare-title">Stops When You Pause</div>
              <p class="compare-desc">The moment ad budget stops, your business disappears from top results.</p>
            </div>
            <div class="compare-card compare-good">
              <span class="compare-label">STRONG SEO</span>
              <div class="compare-title">Compounds Over Time</div>
              <p class="compare-desc">Keeps bringing free, high-intent local searches month after month.</p>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '02 · WHAT GOOGLE CHECKS',
        counter: '03 / 06',
        hMain: 'Three things Google',
        hAccent: 'looks for first.',
        body: 'You do not need tricks to rank well. Google rewards websites that load fast, explain each service clearly, and prove real local trust.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>1. Fast Mobile Page Speed</span><span class="row-tag">UNDER 1 SEC</span></div>
              <div class="row-item"><span>2. Clear Service &amp; City Pages</span><span class="row-tag">EXACT MATCH</span></div>
              <div class="row-item"><span>3. Clean Code &amp; Google Reviews</span><span class="row-tag">HIGH TRUST</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '03 · WHY WEBSITE MATTERS',
        counter: '04 / 06',
        hMain: 'No website means',
        hAccent: 'no Google visibility.',
        body: 'Social media reels disappear quickly and rarely rank for local buyer searches. A structured website captures people actively looking to hire.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">Buyer Intent Comparison</span>
              <span class="status-pill status-green">HIGH INTENT</span>
            </div>
            <div class="ui-body">
              <div class="row-item"><span>Instagram User</span><span class="row-tag">BROWSING</span></div>
              <div class="row-item"><span>Google Searcher</span><span class="row-tag">READY TO BUY</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '04 · REAL OUTCOME',
        counter: '05 / 06',
        hMain: 'Better visibility',
        hAccent: 'means better clients.',
        body: 'When your site ranks for the exact services you offer, leads arrive already knowing what you do and ready to message on WhatsApp.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="wa-ping">
            <div>
              <span class="wa-ping-label">ORGANIC GOOGLE LEAD</span>
              <span class="wa-ping-msg">"Found you on Google Search. Are you available for a project this week?"</span>
            </div>
            <span class="wa-ping-time">0 AD SPEND</span>
          </div>
        `,
      },
      ctaSlide(
        'SEO-READY WEBSITES',
        'We build websites optimized for',
        'SEO, AEO & GEO.',
        'Need a fast, Google-friendly website that brings steady inquiries? Get a website for your business with SoWeBuild.'
      ),
    ],
  },
  {
    slug: 'what-is-aeo',
    slides: [
      {
        isCover: true,
        eyebrow: 'AI & VOICE SEARCH',
        counter: '01 / 06',
        hMain: 'What is AEO?',
        hAccent: '(And why it matters now.)',
        body: 'How your business becomes the direct answer on AI and voice search.',
        isSwipe: true,
        footerRight: 'SWIPE TO LEARN ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">Answer Engine Result</span>
              <span class="status-pill status-violet">DIRECT ANSWER</span>
            </div>
            <div class="ui-body">
              <div class="row-item"><span>"Who builds fast business websites near me?"</span><span class="row-tag">ASKED</span></div>
              <div class="row-item"><span>Your Business Quoted Directly</span><span class="row-tag">FEATURED #1</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '01 · HOW SEARCH CHANGED',
        counter: '02 / 06',
        hMain: 'People do not just search.',
        hAccent: 'They ask full questions.',
        body: 'Instead of typing 2 keywords, buyers ask ChatGPT, Siri, and Google AI Overviews full questions and expect one clear answer.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="compare-grid">
            <div class="compare-card compare-purple">
              <span class="compare-label">OLD SEARCH</span>
              <div class="compare-title">"web agency mumbai"</div>
              <p class="compare-desc">User clicks 6 blue links and compares tabs manually.</p>
            </div>
            <div class="compare-card compare-good">
              <span class="compare-label">ANSWER ENGINE</span>
              <div class="compare-title">"Who is best for..."</div>
              <p class="compare-desc">AI reads sites and gives one direct recommendation immediately.</p>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '02 · SEO VS AEO',
        counter: '03 / 06',
        hMain: 'SEO gets you links.',
        hAccent: 'AEO gets you the answer.',
        body: 'AEO stands for Answer Engine Optimization. It structures your pages so search engines and voice assistants quote your business directly.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>SEO</span><span class="row-tag">RANKS YOUR LINK</span></div>
              <div class="row-item"><span>AEO</span><span class="row-tag">QUOTES YOUR ANSWER</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '03 · HOW IT WORKS',
        counter: '04 / 06',
        hMain: 'How to make your site',
        hAccent: 'AEO-ready today.',
        body: 'Answer engines pick websites with plain-English FAQs, structured schema data, clear pricing or service scope, and fast clean HTML.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>Clear Q&amp;A / FAQ Sections</span><span class="row-tag">PLAIN ENGLISH</span></div>
              <div class="row-item"><span>Structured Schema Markup</span><span class="row-tag">AI READABLE</span></div>
              <div class="row-item"><span>Verified Services &amp; Location</span><span class="row-tag">LOCAL PROOF</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '04 · FIRST MOVER EDGE',
        counter: '05 / 06',
        hMain: 'One clear answer',
        hAccent: 'beats 10 vague pages.',
        body: 'Most local businesses still have messy websites that AI cannot read cleanly. Being AEO-ready puts you ahead before competitors catch up.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="wa-ping">
            <div>
              <span class="wa-ping-label">DIRECT ANSWER ADVANTAGE</span>
              <span class="wa-ping-msg">"Google AI recommended your site when I searched for a trusted studio."</span>
            </div>
            <span class="wa-ping-time">TOP POSITION</span>
          </div>
        `,
      },
      ctaSlide(
        'AEO-READY WEBSITES',
        'We build websites optimized for',
        'SEO, AEO & GEO.',
        'Make your business the first answer customers see on Google and AI search. Get a website for your business now.'
      ),
    ],
  },
  {
    slug: 'what-is-geo',
    slides: [
      {
        isCover: true,
        eyebrow: 'FUTURE OF SEARCH',
        counter: '01 / 06',
        hMain: 'What is GEO?',
        hAccent: '(The new era of search.)',
        body: 'How to get recommended inside ChatGPT, Perplexity, and Google AI.',
        isSwipe: true,
        footerRight: 'SWIPE TO LEARN ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-nav">
              <span class="ui-nav-title">AI Recommendation Box</span>
              <span class="status-pill status-green">CITED BY AI</span>
            </div>
            <div class="ui-body">
              <div class="row-item"><span>ChatGPT / Perplexity / Gemini</span><span class="row-tag">RECOMMENDED</span></div>
              <div class="row-item"><span>Your business cited as a trusted source</span><span class="row-tag">GEO READY</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '01 · NEW WORD OF MOUTH',
        counter: '02 / 06',
        hMain: 'AI assistants are the',
        hAccent: 'new word-of-mouth.',
        body: 'GEO stands for Generative Engine Optimization. Millions of buyers now ask AI to compare options and recommend businesses before clicking any website.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>Buyer asks AI: "Compare top providers"</span><span class="row-tag">STEP 1</span></div>
              <div class="row-item"><span>AI summarizes 2-3 trusted brands</span><span class="row-tag">STEP 2</span></div>
              <div class="row-item"><span>Buyer visits the cited website to book</span><span class="row-tag">STEP 3</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '02 · THE REAL PROBLEM',
        counter: '03 / 06',
        hMain: 'Why most businesses',
        hAccent: 'are invisible to AI.',
        body: 'If your site has vague marketing buzzwords, hidden pricing, or heavy unindexed code, AI skips your business and cites your competitor.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="compare-grid">
            <div class="compare-card compare-bad">
              <span class="compare-label">SKIPPED BY AI</span>
              <div class="compare-title">Vague Buzzwords</div>
              <p class="compare-desc">No clear deliverables, slow templates, and missing structured facts.</p>
            </div>
            <div class="compare-card compare-good">
              <span class="compare-label">CITED BY AI</span>
              <div class="compare-title">Clear Facts &amp; Proof</div>
              <p class="compare-desc">Specific services, real reviews, clean structure, and authoritative copy.</p>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '03 · ALL THREE TOGETHER',
        counter: '04 / 06',
        hMain: 'SEO vs AEO vs GEO',
        hAccent: 'in one quick view.',
        body: 'Modern business websites need all three working together so you never miss a buyer on Google, voice search, or AI chat.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>SEO · Search Engine</span><span class="row-tag">RANK IN GOOGLE</span></div>
              <div class="row-item"><span>AEO · Answer Engine</span><span class="row-tag">WIN DIRECT ANSWERS</span></div>
              <div class="row-item"><span>GEO · Generative Engine</span><span class="row-tag">GET CITED BY AI</span></div>
            </div>
          </div>
        `,
      },
      {
        eyebrow: '04 · WHAT AI CHECKS',
        counter: '05 / 06',
        hMain: 'What AI models look',
        hAccent: 'for on your website.',
        body: 'Clear service descriptions, real client outcomes, fast semantic pages, and consistent brand details across the web.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="wa-ping">
            <div>
              <span class="wa-ping-label">AI-DRIVEN INQUIRY</span>
              <span class="wa-ping-msg">"Asked ChatGPT for a reliable web studio and your website came up."</span>
            </div>
            <span class="wa-ping-time">HIGH TRUST</span>
          </div>
        `,
      },
      ctaSlide(
        'GEO-READY WEBSITES',
        'We build websites optimized for',
        'SEO, AEO & GEO.',
        'Future-proof your business online. Get a website engineered to rank on Google and get recommended by AI.'
      ),
    ],
  },
  {
    slug: 'google-review-qr',
    slides: [
      {
        isCover: true,
        eyebrow: 'FREE TOOL · SOWEBUILD',
        counter: '01 / 04',
        hMain: 'Create a Google Review QR',
        hAccent: 'for free in 30 seconds.',
        body: 'Print-ready cards for your counter, receipts, and packaging.',
        isSwipe: true,
        footerRight: 'SWIPE FOR STEPS ->',
        visualHtml: `
          <div class="shot-card">
            <img class="shot-img-square" src="google-review-qr/assets/qr-card.jpg" alt="Google Review QR Card" />
          </div>
        `,
      },
      {
        eyebrow: 'STEP 01 · OPEN TOOL',
        counter: '02 / 04',
        hMain: 'Pick Google Review',
        hAccent: 'in our free QR Maker.',
        body: 'Runs 100% locally in your browser. Zero sign-up, zero watermarks.',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="url-pill">sowebuild.in/tools/qr-maker</div>
          <div class="shot-card">
            <img class="shot-img" src="google-review-qr/assets/qr-tool-ui.jpg" alt="SoWeBuild QR Maker UI" />
          </div>
        `,
      },
      {
        eyebrow: 'STEP 02 · EXPORT',
        counter: '03 / 04',
        hMain: 'Paste your link',
        hAccent: '& download 3x PNG or SVG.',
        body: 'Three quick steps from link to print-ready counter card:',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `
          <div class="ui-card">
            <div class="ui-body">
              <div class="row-item"><span>1. Paste your Google Review link</span><span class="row-tag">INSTANT QR</span></div>
              <div class="row-item"><span>2. Customize text, icon &amp; colors</span><span class="row-tag">BRAND MATCH</span></div>
              <div class="row-item"><span>3. Download 3x PNG or Vector SVG</span><span class="row-tag">FREE FOREVER</span></div>
            </div>
          </div>
        `,
      },
      {
        theme: 'dark',
        eyebrow: 'TRY IT FREE NOW',
        counter: '04 / 04',
        hMain: 'Create yours free.',
        hAccent: 'Zero login required.',
        body: 'Need a full website optimized for SEO, AEO & GEO? Get a website for your business now.',
        isSwipe: false,
        footerRight: '@sowebuild.in · Engineered from zero to production',
        visualHtml: `
          <div class="cta-offer-box">
            <div class="cta-badges">
              <span class="cta-badge">100% FREE QR MAKER</span>
              <span class="cta-badge">NO WATERMARKS</span>
              <span class="cta-badge">3X PNG &amp; SVG</span>
            </div>
            <div class="cta-action-title">Get a website for your business now.</div>
            <div class="cta-contact-item">
              <span class="cta-contact-k">FREE GOOGLE REVIEW QR TOOL</span>
              <span class="cta-contact-v">sowebuild.in/tools/qr-maker</span>
            </div>
            <div class="cta-contact-grid">
              <div class="cta-contact-item">
                <span class="cta-contact-k">WEBSITE</span>
                <span class="cta-contact-v">sowebuild.in</span>
              </div>
              <div class="cta-contact-item">
                <span class="cta-contact-k">WHATSAPP / CALL</span>
                <span class="cta-contact-v">+91 75886 66776</span>
              </div>
            </div>
          </div>
        `,
      },
    ],
  },
];

async function main() {
  const templatePath = path.resolve(__dirname, '../social/instagram/carousels/carousel-template.html');
  const templateUrl = 'file:///' + templatePath.replace(/\\/g, '/');

  console.log('Rendering 4 Instagram Carousels (24 slides @ 1080x1350, 2x)...\n');

  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=max'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
  await page.goto(templateUrl, { waitUntil: 'networkidle0' });

  for (const carousel of CAROUSELS) {
    const outDir = path.resolve(__dirname, '../social/instagram/carousels', carousel.slug);
    fs.mkdirSync(outDir, { recursive: true });

    for (let i = 0; i < carousel.slides.length; i++) {
      const slide = carousel.slides[i];
      await page.evaluate((data) => window.__renderSlide(data), slide);
      await page.evaluate(() => document.fonts.ready);
      const fileName = `slide-${String(i + 1).padStart(2, '0')}.png`;
      const outPath = path.join(outDir, fileName);
      await page.screenshot({ path: outPath, type: 'png', omitBackground: false });
      console.log(`[RENDERED] ${carousel.slug}/${fileName}`);
    }
  }

  await browser.close();
  console.log('\nAll 24 carousel slides rendered successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
