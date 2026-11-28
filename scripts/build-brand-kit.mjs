/**
 * SoWeBuild Brand System v2.0 — Master Logo, Avatar & Banner Generator
 * Theme: Electric Royal Violet on Warm Alabaster
 *
 * Uses:
 *  - opentype.js + PlusJakartaSans-ExtraBold.ttf -> 100% pure outlined SVG <path> wordmarks (zero <text> tags)
 *  - Puppeteer (Chrome) -> 4K lossless PNG renders for logos, avatars, social banners, and multi-size .ico
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);
const GLOBAL_NPM = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules';
const puppeteer = require(path.join(GLOBAL_NPM, 'puppeteer'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const LOGOS_DIR = path.join(ROOT, 'logos');
const AVATARS_DIR = path.join(ROOT, 'avatars');
const BANNERS_DIR = path.join(ROOT, 'banners');
const FONT_PATH = path.join(__dirname, 'fonts', 'PlusJakartaSans-ExtraBold.ttf');
const TOKENS_CSS_PATH = path.join(ROOT, 'tokens', 'brand.tokens.css');

[LOGOS_DIR, AVATARS_DIR, BANNERS_DIR].forEach((d) => fs.mkdirSync(d, { recursive: true }));

const font = opentype.loadSync(FONT_PATH);

/* ============================================================================
   1. GEOMETRIC HELPERS — ELEVATED PRECISION EMBLEM (64x64 Optical Grid)
   ============================================================================ */

/**
 * Converts polygon vertices into an SVG path string with precision quadratic corner rounding.
 */
function roundedPolygonPath(points, radius = 2.0) {
  const n = points.length;
  const cmds = [];
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y);

    const r = Math.min(radius, len1 * 0.35, len2 * 0.35);
    const p1x = curr[0] + (v1x / len1) * r;
    const p1y = curr[1] + (v1y / len1) * r;
    const p2x = curr[0] + (v2x / len2) * r;
    const p2y = curr[1] + (v2y / len2) * r;

    if (i === 0) {
      cmds.push(`M ${p1x.toFixed(2)} ${p1y.toFixed(2)}`);
    } else {
      cmds.push(`L ${p1x.toFixed(2)} ${p1y.toFixed(2)}`);
    }
    cmds.push(`Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`);
  }
  cmds.push('Z');
  return cmds.join(' ');
}

// Primary Structural Blade (full height, y: 6 -> 58, slope dx/dy = 23/52)
const BLADE_1_PATH = roundedPolygonPath(
  [
    [33.35, 6],
    [46.35, 6],
    [23.35, 58],
    [10.35, 58],
  ],
  2.2
);

// Precision Specular Bevel Edge inside Blade 1 (subtle light-catching left facet)
const BLADE_1_BEVEL = roundedPolygonPath(
  [
    [33.8, 7.2],
    [36.5, 7.2],
    [14.4, 56.8],
    [11.7, 56.8],
  ],
  0.8
);

// Secondary Ascending Architectural Facet (parallel slope 23/52, 4px crisp channel)
const BLADE_2_PATH = roundedPolygonPath(
  [
    [40.62, 28],
    [53.62, 28],
    [40.35, 58],
    [27.35, 58],
  ],
  2.2
);

/**
 * Generates the inner <g> & <defs> for the Elevated Precision Emblem on a 64x64 grid.
 * @param {'light'|'dark'|'mono-ink'|'mono-white'} mode
 * @param {string} idPrefix
 */
function emblemParts(mode = 'light', idPrefix = 'swb') {
  if (mode === 'mono-ink' || mode === 'mono-white') {
    const fill = mode === 'mono-ink' ? '#140E24' : '#FAF8F5';
    return {
      defs: '',
      body: `
        <path d="${BLADE_1_PATH}" fill="${fill}" />
        <path d="${BLADE_2_PATH}" fill="${fill}" opacity="0.68" />
      `,
    };
  }

  const isDark = mode === 'dark';
  const defs = isDark
    ? `
      <linearGradient id="${idPrefix}-b1" x1="10" y1="6" x2="46" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#E9D5FF" />
        <stop offset="42%" stop-color="#A78BFA" />
        <stop offset="100%" stop-color="#7C3AED" />
      </linearGradient>
      <linearGradient id="${idPrefix}-b2" x1="27" y1="28" x2="54" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#C4B5FD" />
        <stop offset="100%" stop-color="#6D28D9" />
      </linearGradient>
      <linearGradient id="${idPrefix}-bevel" x1="34" y1="7" x2="12" y2="57" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.06" />
      </linearGradient>
    `
    : `
      <linearGradient id="${idPrefix}-b1" x1="10" y1="6" x2="46" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#9333EA" />
        <stop offset="52%" stop-color="#7C3AED" />
        <stop offset="100%" stop-color="#5B21B6" />
      </linearGradient>
      <linearGradient id="${idPrefix}-b2" x1="27" y1="28" x2="54" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#A78BFA" />
        <stop offset="55%" stop-color="#7C3AED" />
        <stop offset="100%" stop-color="#4C1D95" />
      </linearGradient>
      <linearGradient id="${idPrefix}-bevel" x1="34" y1="7" x2="12" y2="57" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.04" />
      </linearGradient>
    `;

  const body = `
    <path d="${BLADE_1_PATH}" fill="url(#${idPrefix}-b1)" />
    <path d="${BLADE_1_BEVEL}" fill="url(#${idPrefix}-bevel)" />
    <path d="${BLADE_2_PATH}" fill="url(#${idPrefix}-b2)" />
  `;

  return { defs, body };
}

/* ============================================================================
   2. TRUE OUTLINED VECTOR WORDMARK GENERATOR (Zero <text> tags)
   ============================================================================ */

/**
 * Converts a string into crisp outlined SVG path data using Plus Jakarta Sans ExtraBold.
 */
function textToPathData(text, fontSize, trackingEm = -0.032) {
  const scale = fontSize / font.unitsPerEm;
  const trackingPx = fontSize * trackingEm;
  const glyphs = font.stringToGlyphs(text);

  let cursorX = 0;
  const combinedPath = new opentype.Path();

  for (let i = 0; i < glyphs.length; i++) {
    const glyph = glyphs[i];
    const glyphPath = glyph.getPath(cursorX, 0, fontSize);
    combinedPath.extend(glyphPath);

    let advance = glyph.advanceWidth * scale;
    if (i < glyphs.length - 1) {
      const kerning = font.getKerningValue(glyph, glyphs[i + 1]) * scale;
      advance += kerning + trackingPx;
    }
    cursorX += advance;
  }

  const bb = combinedPath.getBoundingBox();
  return {
    d: combinedPath.toPathData(2),
    width: cursorX,
    bbox: bb,
  };
}

/**
 * Builds the outlined "SoWeBuild." wordmark with Royal Violet period.
 */
function buildWordmarkSvgGroup({
  fontSize = 42,
  x = 0,
  y = 0,
  inkColor = '#140E24',
  dotColor = '#7C3AED',
  centered = false,
}) {
  const main = textToPathData('SoWeBuild', fontSize, -0.035);
  const dot = textToPathData('.', fontSize, 0);
  const dotGap = -fontSize * 0.085;
  const totalWidth = main.width + dotGap + dot.width;

  const offsetX = centered ? x - totalWidth / 2 : x;
  const dotX = offsetX + main.width + dotGap;

  return {
    totalWidth,
    height: main.bbox.y2 - main.bbox.y1,
    svg: `
      <g transform="translate(${offsetX.toFixed(2)}, ${y.toFixed(2)})">
        <path d="${main.d}" fill="${inkColor}" />
      </g>
      <g transform="translate(${dotX.toFixed(2)}, ${y.toFixed(2)})">
        <path d="${dot.d}" fill="${dotColor}" />
      </g>
    `,
  };
}

/* ============================================================================
   3. GENERATE MASTER VECTOR SVGs IN /logos
   ============================================================================ */

function generateAllLogoSVGs() {
  console.log('\n[1/4] Generating Elevated Precision Emblem & Outlined Vector SVGs...');

  // 1. Standalone Symbol (Light)
  {
    const { defs, body } = emblemParts('light', 'sym');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>${defs}</defs>
  ${body}
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol.svg'), svg);
  }

  // 2. Standalone Symbol (Dark)
  {
    const { defs, body } = emblemParts('dark', 'symd');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>${defs}</defs>
  ${body}
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol-dark.svg'), svg);
  }

  // 3. Monochrome Ink & White Symbols
  for (const [mode, file] of [
    ['mono-ink', 'sowebuild-symbol-mono-ink.svg'],
    ['mono-white', 'sowebuild-symbol-mono-white.svg'],
  ]) {
    const { body } = emblemParts(mode, 'mono');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  ${body}
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, file), svg);
  }

  // 4. Elevated App Badge / Glow Symbol (sowebuild-symbol-badge.svg & sowebuild-symbol-glow.svg)
  {
    const { defs, body } = emblemParts('light', 'bdg');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <defs>
    ${defs}
    <radialGradient id="bdg-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.18" />
      <stop offset="65%" stop-color="#9333EA" stop-opacity="0.06" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
    <filter id="bdg-shadow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#6D28D9" flood-opacity="0.22" />
    </filter>
  </defs>
  <rect x="2" y="2" width="124" height="124" rx="30" fill="#FFFFFF" stroke="#E6DDF5" stroke-width="2" />
  <circle cx="64" cy="64" r="46" fill="url(#bdg-aura)" />
  <g transform="translate(24, 24) scale(1.25)" filter="url(#bdg-shadow)">
    ${body}
  </g>
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol-badge.svg'), svg);
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol-glow.svg'), svg);
  }

  // 5. Optical Favicon Master (sowebuild-icon.svg)
  {
    const { defs, body } = emblemParts('light', 'ico');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>${defs}</defs>
  <rect x="1.5" y="1.5" width="61" height="61" rx="15" fill="#FAF8F5" stroke="#E6DDF5" stroke-width="2" />
  <g transform="translate(8, 8) scale(0.75)">
    ${body}
  </g>
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-icon.svg'), svg);
  }

  // 6. Primary Horizontal Lockups (Light & Dark — Outlined SoWeBuild.)
  for (const variant of ['light', 'dark']) {
    const isDark = variant === 'dark';
    const { defs, body } = emblemParts(isDark ? 'dark' : 'light', `hl-${variant}`);
    const wm = buildWordmarkSvgGroup({
      fontSize: 44,
      x: 84,
      y: 59.5,
      inkColor: isDark ? '#FAF8F5' : '#140E24',
      dotColor: isDark ? '#A78BFA' : '#7C3AED',
    });
    const totalW = Math.ceil(84 + wm.totalWidth + 24);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} 88" fill="none">
  <defs>
    ${defs}
    <filter id="hl-glow-${variant}" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="${isDark ? '#8B5CF6' : '#6D28D9'}" flood-opacity="${isDark ? '0.35' : '0.18'}" />
    </filter>
  </defs>
  <g transform="translate(14, 14) scale(0.94)" filter="url(#hl-glow-${variant})">
    ${body}
  </g>
  ${wm.svg}
</svg>\n`;
    fs.writeFileSync(path.join(LOGOS_DIR, `sowebuild-logo-${variant}.svg`), svg);
  }

  // 7. Stacked Lockups (Light & Dark — Outlined SoWeBuild.)
  for (const variant of ['light', 'dark']) {
    const isDark = variant === 'dark';
    const { defs, body } = emblemParts(isDark ? 'dark' : 'light', `st-${variant}`);
    const wm = buildWordmarkSvgGroup({
      fontSize: 28,
      x: 110,
      y: 162,
      inkColor: isDark ? '#FAF8F5' : '#140E24',
      dotColor: isDark ? '#A78BFA' : '#7C3AED',
      centered: true,
    });
    const bgFill = isDark ? '#140E24' : '#FAF8F5';
    const stroke = isDark ? '#2F244D' : '#E6DDF5';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" fill="none">
  <defs>
    ${defs}
    <radialGradient id="st-aura-${variant}" cx="50%" cy="40%" r="45%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="${isDark ? '0.26' : '0.12'}" />
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect x="1.5" y="1.5" width="217" height="217" rx="40" fill="${bgFill}" stroke="${stroke}" stroke-width="2" />
  <circle cx="110" cy="86" r="70" fill="url(#st-aura-${variant})" />
  <g transform="translate(70, 42) scale(1.25)">
    ${body}
  </g>
  ${wm.svg}
</svg>\n`;
    const fname = isDark ? 'sowebuild-logo-stacked-dark.svg' : 'sowebuild-logo-stacked.svg';
    fs.writeFileSync(path.join(LOGOS_DIR, fname), svg);
  }

  // 8. Vector Avatar Master (avatars/sowebuild-avatar-glow.svg)
  {
    const { defs, body } = emblemParts('light', 'avg');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" fill="none">
  <defs>
    ${defs}
    <radialGradient id="avg-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.16" />
      <stop offset="55%" stop-color="#9333EA" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0" />
    </radialGradient>
    <filter id="avg-shadow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow dx="0" dy="20" stdDeviation="24" flood-color="#6D28D9" flood-opacity="0.22" />
    </filter>
  </defs>
  <rect width="1080" height="1080" fill="#FAF8F5" />
  <circle cx="540" cy="540" r="460" fill="url(#avg-aura)" />
  <circle cx="540" cy="540" r="484" stroke="#E6DDF5" stroke-width="3" />
  <g transform="translate(240, 240) scale(9.375)" filter="url(#avg-shadow)">
    ${body}
  </g>
</svg>\n`;
    fs.writeFileSync(path.join(AVATARS_DIR, 'sowebuild-avatar-glow.svg'), svg);
  }

  console.log('  [✓] 11 pure outlined vector SVGs generated (zero <text> nodes).');
}

/* ============================================================================
   4. PURE-NODE MULTI-SIZE ICO BUILDER (PNG-in-ICO: 16, 32, 48)
   ============================================================================ */

function buildIcoBuffer(pngBuffersWithSizes) {
  const count = pngBuffersWithSizes.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  let offset = 6 + count * 16;

  for (const { size, buffer } of pngBuffersWithSizes) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffersWithSizes.map((x) => x.buffer)]);
}

/* ============================================================================
   5. PUPPETEER 4K RASTER RENDERING (Logos, Avatars, Banners, Favicon ICO)
   ============================================================================ */

async function renderHtmlToPng(browser, html, outPath, width, height, omitBackground = false) {
  const page = await browser.newPage();
  try {
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: ['load', 'networkidle0'] });
    await page.evaluateHandle('document.fonts.ready');
    await new Promise((r) => setTimeout(r, 350));
    const buf = await page.screenshot({
      path: outPath || undefined,
      type: 'png',
      omitBackground,
    });
    return buf;
  } finally {
    await page.close();
  }
}

async function renderAllRasterAssets() {
  const tokensCss = fs.readFileSync(TOKENS_CSS_PATH, 'utf8');
  const logoLightSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-logo-light.svg'), 'utf8');
  const logoDarkSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-logo-dark.svg'), 'utf8');
  const symbolSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol.svg'), 'utf8');
  const symbolDarkSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-symbol-dark.svg'), 'utf8');
  const iconSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-icon.svg'), 'utf8');
  const stackedLightSvg = fs.readFileSync(path.join(LOGOS_DIR, 'sowebuild-logo-stacked.svg'), 'utf8');

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none',
      '--force-color-profile=srgb',
    ],
  });

  try {
    console.log('\n[2/4] Rendering 4K Logo Masters & Multi-Size Favicon ICO...');

    // 4K Horizontal Logo Light & Dark
    await renderHtmlToPng(
      browser,
      `<html><body style="margin:0;width:3840px;height:1080px;display:flex;align-items:center;justify-content:center;background:#FAF8F5;">
        <div style="width:2800px;display:flex;align-items:center;justify-content:center;">${logoLightSvg.replace('<svg ', '<svg style="width:100%;height:auto;" ')}</div>
      </body></html>`,
      path.join(LOGOS_DIR, 'sowebuild-logo-light.png'),
      3840,
      1080
    );

    await renderHtmlToPng(
      browser,
      `<html><body style="margin:0;width:3840px;height:1080px;display:flex;align-items:center;justify-content:center;background:#140E24;">
        <div style="width:2800px;display:flex;align-items:center;justify-content:center;">${logoDarkSvg.replace('<svg ', '<svg style="width:100%;height:auto;" ')}</div>
      </body></html>`,
      path.join(LOGOS_DIR, 'sowebuild-logo-dark.png'),
      3840,
      1080
    );

    // 4K Standalone Symbol PNG (Transparent)
    await renderHtmlToPng(
      browser,
      `<html><body style="margin:0;width:2160px;height:2160px;display:flex;align-items:center;justify-content:center;background:transparent;">
        <div style="width:1560px;height:1560px;">${symbolSvg.replace('<svg ', '<svg style="width:100%;height:100%;" ')}</div>
      </body></html>`,
      path.join(LOGOS_DIR, 'sowebuild-symbol.png'),
      2160,
      2160,
      true
    );

    // 512x512 App Icon & 180x180 Apple Touch Icon & Multi-size ICO (16, 32, 48)
    const iconHtml = (size) =>
      `<html><body style="margin:0;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:transparent;">
        <div style="width:${size}px;height:${size}px;">${iconSvg.replace('<svg ', '<svg style="width:100%;height:100%;" ')}</div>
      </body></html>`;

    await renderHtmlToPng(browser, iconHtml(512), path.join(LOGOS_DIR, 'sowebuild-icon.png'), 512, 512, true);
    await renderHtmlToPng(browser, iconHtml(180), path.join(AVATARS_DIR, 'sowebuild-apple-icon.png'), 180, 180, true);

    const icoFrames = [];
    for (const sz of [16, 32, 48]) {
      const buf = await renderHtmlToPng(browser, iconHtml(sz), null, sz, sz, true);
      icoFrames.push({ size: sz, buffer: buf });
    }
    fs.writeFileSync(path.join(LOGOS_DIR, 'sowebuild-favicon.ico'), buildIcoBuffer(icoFrames));
    console.log('  [✓] 4K logo PNGs, 512px icon, 180px Apple icon, and multi-size favicon.ico rendered.');

    console.log('\n[3/4] Rendering 4K UHD Avatars (2160x2160)...');

    const avatarTemplate = ({ bg = '#FAF8F5', ring = false, glow = true, dark = false, transparent = false, stacked = false }) => {
      if (stacked) {
        return `<html><body style="margin:0;width:2160px;height:2160px;display:flex;align-items:center;justify-content:center;background:${bg};">
          <div style="width:1900px;height:1900px;">${stackedLightSvg.replace('<svg ', '<svg style="width:100%;height:100%;" ')}</div>
        </body></html>`;
      }
      const sym = dark ? symbolDarkSvg : symbolSvg;
      const aura = glow
        ? `<div style="position:absolute;inset:120px;border-radius:50%;background:radial-gradient(circle, ${dark ? 'rgba(139,92,246,0.28)' : 'rgba(124,58,237,0.16)'} 0%, transparent 68%);"></div>`
        : '';
      const ringEl = ring
        ? `<div style="position:absolute;inset:72px;border-radius:50%;border:28px solid #7C3AED;box-shadow:0 0 80px rgba(124,58,237,0.22);"></div>`
        : !transparent
        ? `<div style="position:absolute;inset:88px;border-radius:50%;border:4px solid ${dark ? '#2F244D' : '#E6DDF5'};"></div>`
        : '';
      return `<html><body style="margin:0;width:2160px;height:2160px;position:relative;display:flex;align-items:center;justify-content:center;background:${transparent ? 'transparent' : bg};overflow:hidden;">
        ${aura}
        ${ringEl}
        <div style="position:relative;z-index:2;width:1240px;height:1240px;filter:drop-shadow(0 36px 56px ${dark ? 'rgba(139,92,246,0.34)' : 'rgba(109,40,217,0.22)'});">
          ${sym.replace('<svg ', '<svg style="width:100%;height:100%;" ')}
        </div>
      </body></html>`;
    };

    const avatarJobs = [
      { file: 'sowebuild-avatar-glow.png', opts: { bg: '#FAF8F5', glow: true } },
      { file: 'sowebuild-avatar-minimal.png', opts: { bg: '#FAF8F5', glow: false } },
      { file: 'sowebuild-avatar-stacked.png', opts: { bg: '#FAF8F5', stacked: true } },
      { file: 'sowebuild-avatar-dark.png', opts: { bg: '#140E24', dark: true, glow: true } },
      { file: 'sowebuild-avatar-white.png', opts: { bg: '#FFFFFF', glow: false } },
      { file: 'sowebuild-avatar-transparent.png', opts: { transparent: true, glow: false } },
      { file: 'sowebuild-instagram-pfp.png', opts: { bg: '#FAF8F5', glow: true } },
      { file: 'instagram-pfp.png', opts: { bg: '#FAF8F5', glow: true } },
      { file: 'sowebuild-instagram-pfp-ring.png', opts: { bg: '#FAF8F5', glow: true, ring: true } },
    ];

    for (const job of avatarJobs) {
      await renderHtmlToPng(
        browser,
        avatarTemplate(job.opts),
        path.join(AVATARS_DIR, job.file),
        2160,
        2160,
        Boolean(job.opts.transparent)
      );
    }
    console.log(`  [✓] ${avatarJobs.length} 4K UHD avatars generated in /avatars.`);

    console.log('\n[4/4] Rendering v2.0 Open Graph & Social Cover Banners...');

    // A. Open Graph Image (1200 x 630)
    const ogHtml = `<!DOCTYPE html><html><head><style>
      ${tokensCss}
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1200px; height: 630px; background: var(--swb-alabaster);
        font-family: var(--font-sans); color: var(--swb-ink);
        position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;
      }
      .grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(109,40,217,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(109,40,217,0.035) 1px, transparent 1px); background-size: 48px 48px; }
      .glow { position: absolute; top: -140px; right: -80px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(circle, rgba(124,58,237,0.14) 0%, rgba(147,51,234,0.05) 45%, transparent 72%); }
      .card {
        position: relative; z-index: 2; width: 1128px; height: 558px;
        background: rgba(255,255,255,0.88); border: 1.5px solid var(--swb-hairline);
        border-radius: 28px; padding: 44px 52px; display: flex; flex-direction: column; justify-content: space-between;
        box-shadow: var(--shadow-card);
      }
      .top { display: flex; align-items: center; justify-content: space-between; }
      .pill {
        font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
        color: var(--swb-deep-violet); background: var(--swb-lilac); border: 1px solid var(--swb-hairline);
        padding: 7px 16px; border-radius: 9999px; display: inline-flex; align-items: center; gap: 8px;
      }
      .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--swb-royal-violet); }
      .mid { display: grid; grid-template-columns: 1.35fr 0.65fr; gap: 36px; align-items: center; }
      .h1 { font-size: 50px; font-weight: 800; letter-spacing: -0.04em; line-height: 1.06; color: var(--swb-ink); }
      .h2 { font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: 52px; line-height: 1.06; color: var(--swb-royal-violet); margin-top: 4px; white-space: nowrap; }
      .sub { font-size: 16.5px; color: var(--swb-charcoal); line-height: 1.55; margin-top: 16px; max-width: 580px; }
      .chips { display: flex; gap: 10px; margin-top: 20px; }
      .chip {
        background: var(--swb-white); border: 1px solid var(--swb-hairline); border-radius: 9999px;
        padding: 8px 15px; font-size: 12.5px; font-weight: 700; color: var(--swb-ink);
        display: inline-flex; align-items: center; gap: 7px; box-shadow: var(--shadow-subtle);
      }
      .emblem-card {
        background: var(--swb-alabaster); border: 1px solid var(--swb-hairline); border-radius: 22px;
        padding: 28px 24px 22px; display: flex; flex-direction: column; align-items: center; justify-content: space-between;
        box-shadow: var(--shadow-subtle);
      }
      .stats { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; border-top: 1px solid var(--swb-hairline); padding-top: 16px; margin-top: 18px; text-align: center; }
      .s-val { font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--swb-ink); }
      .s-lbl { font-family: var(--font-mono); font-size: 9px; color: var(--swb-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px; }
      .bot { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--swb-hairline); padding-top: 18px; }
      .meta { font-family: var(--font-mono); font-size: 12px; color: var(--swb-muted); letter-spacing: 0.05em; }
      .meta strong { color: var(--swb-ink); }
      .cta {
        background: var(--swb-ink); color: var(--swb-alabaster); font-family: var(--font-mono);
        font-size: 13px; font-weight: 700; padding: 11px 22px; border-radius: 9999px;
        display: inline-flex; align-items: center; gap: 10px;
      }
    </style></head><body>
      <div class="grid"></div><div class="glow"></div>
      <div class="card">
        <div class="top">
          <div style="height:40px;display:flex;align-items:center;">${logoLightSvg.replace('<svg ', '<svg style="height:40px;width:auto;" ')}</div>
          <div class="pill"><span class="dot"></span>Digital Product &amp; Engineering Studio</div>
        </div>
        <div class="mid">
          <div>
            <div class="h1">Websites, apps &amp; AI.</div>
            <div class="h2">Engineered from zero to production.</div>
            <div class="sub">Direct software engineers, clear milestone delivery, automated AI workflows, and 100% intellectual property ownership.</div>
            <div class="chips">
              <span class="chip"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>Web &amp; Custom Software</span>
              <span class="chip"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6D28D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>AI &amp; Automation</span>
              <span class="chip"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>100% Ownership</span>
            </div>
          </div>
          <div class="emblem-card">
            <div style="width:142px;height:142px;filter:drop-shadow(0 16px 28px rgba(109,40,217,0.22));">${symbolSvg.replace('<svg ', '<svg style="width:100%;height:100%;" ')}</div>
            <div class="stats">
              <div><div class="s-val">DIRECT</div><div class="s-lbl">Engineers</div></div>
              <div><div class="s-val">ZERO</div><div class="s-lbl">Middlemen</div></div>
              <div><div class="s-val">100%</div><div class="s-lbl">IP Yours</div></div>
            </div>
          </div>
        </div>
        <div class="bot">
          <div class="meta">DIRECT CALL / WHATSAPP: <strong>+91 77568 98550</strong> &middot; SOWEBUILD.IN &middot; MUMBAI, INDIA</div>
          <div class="cta">sowebuild.in <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></div>
        </div>
      </div>
    </body></html>`;
    await renderHtmlToPng(browser, ogHtml, path.join(BANNERS_DIR, 'sowebuild-og-image.png'), 1200, 630);

    // B. LinkedIn Cover Banner (3168 x 792) & C. Twitter/X Header Banner (3000 x 1000)
    const bannerHtml = (w, h, scale) => `<!DOCTYPE html><html><head><style>
      ${tokensCss}
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: ${w}px; height: ${h}px; background: var(--swb-alabaster);
        font-family: var(--font-sans); color: var(--swb-ink);
        position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;
      }
      .grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(109,40,217,0.035) 2px, transparent 2px), linear-gradient(to bottom, rgba(109,40,217,0.035) 2px, transparent 2px); background-size: 96px 96px; }
      .glow-l { position: absolute; left: -120px; top: -180px; width: 1100px; height: 1100px; border-radius: 50%; background: radial-gradient(circle, rgba(124,58,237,0.13) 0%, transparent 65%); }
      .glow-r { position: absolute; right: -100px; bottom: -220px; width: 1000px; height: 1000px; border-radius: 50%; background: radial-gradient(circle, rgba(147,51,234,0.09) 0%, transparent 65%); }
      .frame {
        position: relative; z-index: 2; width: ${w - 84}px; height: ${h - 84}px;
        border: 3px solid var(--swb-hairline); border-radius: 44px;
        background: rgba(255,255,255,0.62);
        display: flex; align-items: center; justify-content: space-between;
        padding: 0 ${Math.round(130 * scale)}px;
      }
      .left { display: flex; align-items: center; gap: ${Math.round(44 * scale)}px; }
      .divider { width: 3px; height: ${Math.round(h * 0.52)}px; background: var(--swb-hairline); }
      .right { flex: 1; padding-left: ${Math.round(90 * scale)}px; display: flex; flex-direction: column; gap: ${Math.round(24 * scale)}px; }
      .eyebrow {
        display: inline-flex; align-items: center; gap: 14px; align-self: flex-start;
        font-family: var(--font-mono); font-size: ${Math.round(24 * scale)}px; font-weight: 700;
        text-transform: uppercase; letter-spacing: 0.14em; color: var(--swb-deep-violet);
        background: var(--swb-lilac); border: 2px solid var(--swb-hairline);
        padding: 12px 30px; border-radius: 9999px;
      }
      .headline { font-size: ${Math.round(82 * scale)}px; font-weight: 800; letter-spacing: -0.035em; line-height: 1.08; color: var(--swb-ink); }
      .headline em { font-family: var(--font-serif); font-style: italic; font-weight: 400; color: var(--swb-royal-violet); font-size: ${Math.round(96 * scale)}px; }
      .row { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; }
      .chips { display: flex; gap: 22px; }
      .chip {
        background: var(--swb-white); border: 2px solid var(--swb-hairline); border-radius: 9999px;
        padding: 18px 34px; font-size: ${Math.round(28 * scale)}px; font-weight: 700; color: var(--swb-ink);
        box-shadow: 0 8px 28px rgba(109,40,217,0.07);
      }
      .chip.violet { color: var(--swb-deep-violet); }
      .chip.mint { color: var(--swb-mint); border-color: var(--swb-mint-border); background: var(--swb-mint-bg); }
      .cta {
        font-family: var(--font-mono); font-size: ${Math.round(32 * scale)}px; font-weight: 700;
        background: var(--swb-ink); color: var(--swb-alabaster);
        padding: 20px 44px; border-radius: 9999px; letter-spacing: 0.04em;
      }
    </style></head><body>
      <div class="grid"></div><div class="glow-l"></div><div class="glow-r"></div>
      <div class="frame">
        <div class="left">
          <div style="height:${Math.round(148 * scale)}px;display:flex;align-items:center;">${logoLightSvg.replace('<svg ', `<svg style="height:${Math.round(148 * scale)}px;width:auto;" `)}</div>
        </div>
        <div class="divider"></div>
        <div class="right">
          <div class="eyebrow">Engineered from zero to production</div>
          <div class="headline">Built by Engineers. <em>Owned 100% by you.</em></div>
          <div class="row">
            <div class="chips">
              <span class="chip violet">Web &amp; Custom Software</span>
              <span class="chip violet">AI Agents &amp; Automation</span>
              <span class="chip mint">WhatsApp &amp; Growth</span>
            </div>
            <div class="cta">sowebuild.in &rarr;</div>
          </div>
        </div>
      </div>
    </body></html>`;

    await renderHtmlToPng(browser, bannerHtml(3168, 792, 0.92), path.join(BANNERS_DIR, 'sowebuild-banner-linkedin.png'), 3168, 792);
    await renderHtmlToPng(browser, bannerHtml(3000, 1000, 1.0), path.join(BANNERS_DIR, 'sowebuild-banner-twitter.png'), 3000, 1000);
    console.log('  [✓] OG image (1200x630), LinkedIn banner (3168x792), and X banner (3000x1000) rendered.');
  } finally {
    await browser.close();
  }
}

async function main() {
  console.log('==================================================================');
  console.log(' SoWeBuild Brand System v2.0 — Master Brand Kit Generator');
  console.log(' Theme: Electric Royal Violet on Warm Alabaster');
  console.log('==================================================================');
  generateAllLogoSVGs();
  await renderAllRasterAssets();
  console.log('\n[✓] Brand Kit v2.0 generation complete.');
}

main().catch((err) => {
  console.error('[Error] Brand kit build failed:', err);
  process.exit(1);
});
