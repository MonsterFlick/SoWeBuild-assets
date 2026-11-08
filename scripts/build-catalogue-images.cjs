const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const OUTPUT_DIR = path.resolve(__dirname, '../whatsapp-catalogue/images');
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const ITEMS = [
  {
    id: '01',
    code: 'SWB-CAT-SMM01',
    file: '01-standard-smm-meta-ads.png',
    category: 'GROWTH & SOCIAL MEDIA',
    titleLine1: 'Standard Social Media.',
    titleLine2: '& Meta Ads Management.',
    priceBadge: '₹14,999',
    priceSub: '/ month + ad spend',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    highlights: [
      { bold: '8 Designed Static Posts', sub: 'Custom branded visual creatives aligned to guidelines' },
      { bold: '4 Edited Reels & Scripting', sub: 'High-retention vertical video scripts & dynamic edits' },
      { bold: 'Full Meta Ads Management', sub: 'Audience targeting, pixel verification & bid optimization' },
      { bold: 'Content Calendar & Reports', sub: 'Festival campaigns, scheduled publishing & monthly ROI' }
    ],
    tags: ['100% IP Ownership', 'Direct Dev Access', 'Zero Markup', 'Monthly Retainer']
  },
  {
    id: '02',
    code: 'SWB-CAT-SMM02',
    file: '02-premium-smm-video-production.png',
    category: 'PREMIUM MEDIA & PRODUCTION',
    titleLine1: 'Premium SMM & Shoot.',
    titleLine2: '& On-Location Video Production.',
    priceBadge: '₹21,499',
    priceSub: '/ month + ad spend',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    highlights: [
      { bold: '3-Hour Camera Shoot & DOP', sub: 'Dedicated on-location shoot with professional 4K camera gear' },
      { bold: '6 Cinematic Edited Reels', sub: 'Storyboarding, sound design, color grading & motion titles' },
      { bold: '10 Premium Static Posts', sub: 'Grid planning, carousel design & high-converting copy' },
      { bold: 'Full Meta Ads & Analytics', sub: 'Targeted lead gen campaigns & executive growth reporting' }
    ],
    tags: ['On-Location Shoot', 'Cinematic 4K', 'Direct Ad Spend', 'Full Handover']
  },
  {
    id: '03',
    code: 'SWB-CAT-WEB01',
    file: '03-business-website-landing-page.png',
    category: 'WEB DESIGN & ENGINEERING',
    titleLine1: 'High-Converting Websites.',
    titleLine2: '& Digital Identity Engineering.',
    priceBadge: '₹25,000+',
    priceSub: 'starting scope',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    highlights: [
      { bold: 'Custom Modern Web Design', sub: '100% responsive, bespoke typography & conversion UX' },
      { bold: 'Sub-Second Page Performance', sub: '90+ Google PageSpeed score target & zero code bloat' },
      { bold: '5 SEO Blog Articles Included', sub: 'High-intent search keyword architecture & meta tags' },
      { bold: 'Domain, SSL & Hosting Setup', sub: 'First-year domain, SSL certificate & cloud hosting inc.' }
    ],
    tags: ['Sub-Second Speed', '100% Code Handover', 'WhatsApp CTA', 'SEO Optimized']
  },
  {
    id: '04',
    code: 'SWB-CAT-ECOM01',
    file: '04-ecommerce-online-store.png',
    category: 'DIGITAL COMMERCE',
    titleLine1: 'Modern E-Commerce Stores.',
    titleLine2: '& High-Conversion Checkout.',
    priceBadge: 'Custom Quote',
    priceSub: 'starting from ₹45,000',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    highlights: [
      { bold: 'Full Product Catalog & Filters', sub: 'Multi-variant taxonomy, instant search & inventory sync' },
      { bold: 'Payment Gateway Integration', sub: 'Seamless Razorpay, Stripe, UPI & automated refunds' },
      { bold: 'Frictionless Fast Checkout', sub: 'One-click checkout, promo coupons & abandoned cart recovery' },
      { bold: 'Automated WhatsApp & Email', sub: 'Instant order confirmation & dispatch tracking notifications' }
    ],
    tags: ['Zero Gateway Cut', 'Razorpay & Stripe', 'Auto Notifications', '100% IP']
  },
  {
    id: '05',
    code: 'SWB-CAT-DEV01',
    file: '05-custom-software-saas-mvp.png',
    category: 'CUSTOM SOFTWARE & SAAS',
    titleLine1: 'Scalable Full-Stack Software.',
    titleLine2: '& Production-Ready SaaS MVPs.',
    priceBadge: 'Custom Quote',
    priceSub: 'scope & milestone sprints',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    highlights: [
      { bold: 'Next.js & React Frontend UI', sub: 'Modern web architectures with TypeScript & Tailwind CSS' },
      { bold: 'Secure Database & User Auth', sub: 'PostgreSQL backend, Supabase/Auth0 & granular RBAC' },
      { bold: 'Bespoke Dashboards & APIs', sub: 'Custom workflows, third-party integrations & REST/GraphQL' },
      { bold: 'CI/CD & 30-Day Warranty', sub: 'Automated test pipelines, staging previews & post-launch support' }
    ],
    tags: ['100% IP Handover', 'Clean Codebase', 'Milestone Billing', '30-Day Warranty']
  },
  {
    id: '06',
    code: 'SWB-CAT-MOB01',
    file: '06-mobile-app-ios-android.png',
    category: 'CROSS-PLATFORM MOBILE',
    titleLine1: 'Native Mobile Applications.',
    titleLine2: '& Unified iOS & Android.',
    priceBadge: 'Custom Quote',
    priceSub: 'scope & milestone sprints',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    highlights: [
      { bold: 'Flutter / React Native Build', sub: 'Single codebase powering seamless native iOS and Android' },
      { bold: 'Native Device Capabilities', sub: 'Camera, biometric FaceID, GPS location & push notifications' },
      { bold: 'Offline Sync & Fast Storage', sub: 'Local SQLite persistence with background cloud synchronization' },
      { bold: 'App Store & Play Submission', sub: 'Full compliance review, asset packaging & release deployment' }
    ],
    tags: ['iOS & Android', 'One Codebase', 'Store Publishing', 'Push Engine']
  },
  {
    id: '07',
    code: 'SWB-CAT-AI01',
    file: '07-ai-agents-workflow-automation.png',
    category: 'INTELLIGENT AUTOMATION',
    titleLine1: 'Autonomous AI Workflows.',
    titleLine2: '& Intelligent WhatsApp Bots.',
    priceBadge: 'Custom Quote',
    priceSub: 'scope & integration sprints',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><rect x="4" y="8" width="16" height="12" rx="2"/><line x1="9" y1="13" x2="9" y2="13.01"/><line x1="15" y1="13" x2="15" y2="13.01"/></svg>`,
    highlights: [
      { bold: 'WhatsApp Cloud API Bots', sub: 'Instant 24/7 client response, booking & lead qualification' },
      { bold: 'Custom LLM Agents & RAG', sub: 'Private document knowledge search via OpenAI / Google Gemini' },
      { bold: 'Multi-Tool Data Pipelines', sub: 'Connect CRM, Google Sheets, email & ERP via automated n8n' },
      { bold: 'Zero Data Retention Risk', sub: 'Proprietary enterprise data isolation & strict security controls' }
    ],
    tags: ['WhatsApp Cloud API', 'RAG Vectors', '24/7 Autonomy', 'Zero Data Leak']
  },
  {
    id: '08',
    code: 'SWB-CAT-SRV01',
    file: '08-devops-cloud-server-monitoring.png',
    category: 'CLOUD & SERVER INFRASTRUCTURE',
    titleLine1: 'DevOps & Cloud Engineering.',
    titleLine2: '& 24/7 Server Monitoring.',
    priceBadge: 'Monthly Retainer',
    priceSub: 'or custom infrastructure sprint',
    iconSvg: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    highlights: [
      { bold: 'AWS, GCP & Cloudflare Setup', sub: 'Hardened cloud servers, VPC networking, auto-scaling & CDN' },
      { bold: '24/7/365 Server Monitoring', sub: 'Real-time uptime tracking, error alerting & incident response' },
      { bold: 'Docker, CI/CD & Deployments', sub: 'Zero-downtime release pipelines & automated health checks' },
      { bold: 'Automated Backups & Patches', sub: 'Daily encrypted database snapshots & kernel security updates' }
    ],
    tags: ['24/7 Server Uptime', 'Direct Cloud Cost', 'Automated Backups', 'Zero Lock-In']
  }
];

function generateHtml(item) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${item.titleLine1} ${item.titleLine2}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }

    body {
      width: 1080px;
      height: 1080px;
      overflow: hidden;
      background: #FAF8F5;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #161124;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    /* Ambient background glows */
    .ambient-glow-tr {
      position: absolute;
      top: -100px;
      right: -80px;
      width: 480px;
      height: 480px;
      background: radial-gradient(circle, rgba(147, 51, 234, 0.12) 0%, rgba(124, 58, 237, 0.04) 50%, transparent 75%);
      pointer-events: none;
    }
    .ambient-glow-bl {
      position: absolute;
      bottom: -120px;
      left: -80px;
      width: 450px;
      height: 450px;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.10) 0%, rgba(245, 237, 250, 0.05) 55%, transparent 75%);
      pointer-events: none;
    }

    /* Subtle grid pattern */
    .bg-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(to right, rgba(232, 223, 242, 0.35) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(232, 223, 242, 0.35) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
      opacity: 0.7;
    }

    /* Outer Wrapper Card */
    .card-container {
      width: 996px;
      height: 996px;
      background: #FFFFFF;
      border: 1.5px solid #E8DFF2;
      border-radius: 36px;
      box-shadow: 0 10px 30px rgba(22, 17, 36, 0.04), 0 30px 70px -15px rgba(124, 58, 237, 0.10);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 44px 48px;
      position: relative;
      z-index: 10;
    }

    /* Top Navigation / Brand Bar */
    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 24px;
      border-bottom: 1.5px solid #F0E8FA;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .brand-slash {
      width: 26px;
      height: 38px;
    }

    .brand-title {
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.03em;
      color: #161124;
      line-height: 1;
    }
    .brand-title .dot {
      color: #7C3AED;
    }
    .brand-sub {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 600;
      color: #8C8299;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-top: 3px;
    }

    .badge-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .cat-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11.5px;
      font-weight: 700;
      color: #7C3AED;
      background: #F5EDFA;
      border: 1px solid #E8DFF2;
      padding: 7px 16px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .code-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11.5px;
      font-weight: 600;
      color: #5A5068;
      background: #FAF8F5;
      border: 1px solid #E8DFF2;
      padding: 7px 14px;
      border-radius: 9999px;
    }

    /* Hero / Headline Section */
    .hero-block {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-top: 10px;
      gap: 20px;
    }

    .hero-text {
      flex: 1;
    }

    .headline-line1 {
      font-size: 38px;
      font-weight: 800;
      color: #161124;
      letter-spacing: -0.035em;
      line-height: 1.12;
    }

    .headline-line2 {
      font-family: 'Instrument Serif', Georgia, serif;
      font-style: italic;
      font-size: 44px;
      font-weight: 400;
      color: #7C3AED;
      line-height: 1.15;
      margin-top: 2px;
    }

    /* Hero Icon & Price Box */
    .hero-meta-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 12px;
    }

    .icon-badge {
      width: 64px;
      height: 64px;
      border-radius: 18px;
      background: #F5EDFA;
      border: 1.5px solid #E8DFF2;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 14px rgba(124, 58, 237, 0.08);
    }

    .price-card {
      background: #161124;
      border-radius: 16px;
      padding: 10px 18px;
      text-align: right;
      box-shadow: 0 4px 16px rgba(22, 17, 36, 0.12);
    }

    .price-value {
      font-family: 'JetBrains Mono', monospace;
      font-size: 22px;
      font-weight: 700;
      color: #FFFFFF;
      letter-spacing: -0.02em;
      line-height: 1;
    }

    .price-sub {
      font-family: 'Inter', sans-serif;
      font-size: 11px;
      color: #E8DFF2;
      margin-top: 3px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    /* Highlights / Features Box */
    .features-card {
      background: #FAF8F5;
      border: 1px solid #E8DFF2;
      border-radius: 22px;
      padding: 22px 24px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .features-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 10px;
      border-bottom: 1px solid #E8DFF2;
    }

    .features-label {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: #7C3AED;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .features-guarantee {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      color: #059669;
      background: #ECFDF5;
      border: 1px solid #A7F3D0;
      padding: 3px 10px;
      border-radius: 9999px;
      font-weight: 600;
    }

    .feature-row {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .check-circle {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #F5EDFA;
      border: 1px solid #E8DFF2;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .feature-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .feature-bold {
      font-size: 16px;
      font-weight: 700;
      color: #161124;
      line-height: 1.25;
    }

    .feature-desc {
      font-size: 13.5px;
      color: #5A5068;
      line-height: 1.35;
    }

    /* Pillars Strip */
    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }

    .pillar-pill {
      background: #FFFFFF;
      border: 1px solid #E8DFF2;
      border-radius: 12px;
      padding: 10px 8px;
      text-align: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: #161124;
      letter-spacing: 0.04em;
      box-shadow: 0 1px 3px rgba(22, 17, 36, 0.02);
    }

    /* Footer Bar */
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 18px;
      border-top: 1.5px solid #F0E8FA;
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 13.5px;
      font-weight: 600;
      color: #161124;
    }

    .wa-badge {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      background: #ECFDF5;
      border: 1px solid #A7F3D0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #059669;
    }

    .web-badge {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      background: #F5EDFA;
      border: 1px solid #E8DFF2;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7C3AED;
    }

    .footer-action-btn {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      background: #7C3AED;
      color: #FFFFFF;
      padding: 8px 18px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      display: flex;
      align-items: center;
      gap: 6px;
    }
  </style>
</head>
<body>

  <div class="ambient-glow-tr"></div>
  <div class="ambient-glow-bl"></div>
  <div class="bg-grid"></div>

  <div class="card-container">
    
    <!-- TOP BAR -->
    <div class="top-bar">
      <div class="brand-group">
        <svg class="brand-slash" viewBox="0 0 40 60" fill="none">
          <polygon points="26,2 38,2 14,58 2,58" fill="url(#brandGrad)" />
          <defs>
            <linearGradient id="brandGrad" x1="2" y1="2" x2="38" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#9333EA" />
              <stop offset="50%" stop-color="#7C3AED" />
              <stop offset="100%" stop-color="#6D28D9" />
            </linearGradient>
          </defs>
        </svg>
        <div>
          <div class="brand-title">SoWeBuild<span class="dot">.</span></div>
          <div class="brand-sub">Engineered to Production</div>
        </div>
      </div>

      <div class="badge-group">
        <span class="cat-pill">${item.category}</span>
        <span class="code-pill">${item.code}</span>
      </div>
    </div>

    <!-- HERO SECTION -->
    <div class="hero-block">
      <div class="hero-text">
        <div class="headline-line1">${item.titleLine1}</div>
        <div class="headline-line2">${item.titleLine2}</div>
      </div>

      <div class="hero-meta-right">
        <div class="icon-badge">
          ${item.iconSvg}
        </div>
        <div class="price-card">
          <div class="price-value">${item.priceBadge}</div>
          <div class="price-sub">${item.priceSub}</div>
        </div>
      </div>
    </div>

    <!-- FEATURES / KEY HIGHLIGHTS -->
    <div class="features-card">
      <div class="features-header">
        <div class="features-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          Core Service Deliverables
        </div>
        <div class="features-guarantee">Verified Production Quality</div>
      </div>

      ${item.highlights.map(h => `
        <div class="feature-row">
          <div class="check-circle">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div class="feature-content">
            <div class="feature-bold">${h.bold}</div>
            <div class="feature-desc">${h.sub}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- PILLARS STRIP -->
    <div class="pillars-grid">
      ${item.tags.map(t => `<div class="pillar-pill">${t}</div>`).join('')}
    </div>

    <!-- FOOTER -->
    <div class="card-footer">
      <div class="contact-item">
        <div class="wa-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        </div>
        <span>WhatsApp: +91 75886 66776</span>
      </div>

      <div class="contact-item">
        <div class="web-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        </div>
        <span>sowebuild.in</span>
      </div>

      <div class="footer-action-btn">
        <span>Tap To Message</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </div>
    </div>

  </div>

</body>
</html>`;
}

async function run() {
  console.log('[SoWeBuild] Launching browser to generate WhatsApp catalogue cards...');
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
    for (const item of ITEMS) {
      console.log(`[Rendering] ${item.code}: ${item.titleLine1} -> ${item.file}`);
      const page = await browser.newPage();
      await page.setViewport({ width: 1080, height: 1080, deviceScaleFactor: 2 });
      
      const htmlContent = generateHtml(item);
      await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
      // Extra font ready wait
      await page.evaluateHandle('document.fonts.ready');

      const outPath = path.join(OUTPUT_DIR, item.file);
      await page.screenshot({ path: outPath, type: 'png' });
      await page.close();
      console.log(`[OK] Saved to: ${outPath}`);
    }
  } catch (err) {
    console.error('[Error] Rendering failed:', err);
  } finally {
    await browser.close();
    console.log('[Done] All catalogue images generated successfully!');
  }
}

run();

