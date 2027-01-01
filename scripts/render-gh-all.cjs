const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const REPO_ROOT = path.resolve(__dirname, '..');

const META = {
  'kuro-ceramics': {
    prefix: 'kuro',
    name: 'Kuro Ceramics',
    eyebrow: 'CRAFT & CERAMICS',
    hook1: 'Ceramics Brand Site.',
    hook2: 'Built like a gallery.',
    pcHook1: 'Craft shown properly.',
    pcHook2: 'Zero clutter.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Built for collectors.',
  },
  'verda-botanicals': {
    prefix: 'verda',
    name: 'Verda Botanicals',
    eyebrow: 'ARCHITECTURE & ECO',
    hook1: 'Eco Architecture Site.',
    hook2: 'Built to inspire.',
    pcHook1: 'Interactive design.',
    pcHook2: 'Instant clarity.',
    phoneHook1: 'Crisp on mobile.',
    phoneHook2: 'Zero stutter.',
  },
  'halcyon-press': {
    prefix: 'halcyon',
    name: 'Halcyon Press',
    eyebrow: 'PUBLISHING & ART BOOKS',
    hook1: 'Publisher Website.',
    hook2: 'Built for collectors.',
    pcHook1: 'Bold editorial art.',
    pcHook2: 'Zero clutter.',
    phoneHook1: 'Fast on 4G.',
    phoneHook2: 'Easy reservations.',
  },
  'vesper-optics': {
    prefix: 'vesper',
    name: 'Vesper Optics',
    eyebrow: 'HARDWARE & CINEMA',
    hook1: 'Cinema Lens Site.',
    hook2: 'Built for filmmakers.',
    pcHook1: 'Atmospheric craft.',
    pcHook2: 'Sharp specs.',
    phoneHook1: 'Dark & crisp.',
    phoneHook2: 'Built for thumbs.',
  },
  'sorell-perfumery': {
    prefix: 'sorell',
    name: 'Sorell Perfumery',
    eyebrow: 'LUXURY & FRAGRANCE',
    hook1: 'Perfumery Website.',
    hook2: 'Built for luxury.',
    pcHook1: 'Editorial warmth.',
    pcHook2: 'Pure desire.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Made to convert.',
  },
  'meridian-observatory': {
    prefix: 'meridian',
    name: 'Meridian Observatory',
    eyebrow: 'SCIENCE & CULTURE',
    hook1: 'Observatory Website.',
    hook2: 'Built for wonder.',
    pcHook1: 'Collage storytelling.',
    pcHook2: 'Live sky data.',
    phoneHook1: 'Bright & smooth.',
    phoneHook2: 'Zero lag.',
  },
  'cadence-acoustics': {
    prefix: 'cadence',
    name: 'Cadence Acoustics',
    eyebrow: 'AUDIO & INTERIORS',
    hook1: 'Acoustic Studio Site.',
    hook2: 'Calm & precise.',
    pcHook1: 'Calm precision.',
    pcHook2: 'Clear specs.',
    phoneHook1: 'Silky on 4G.',
    phoneHook2: 'Zero clutter.',
  },
  'forma-index': {
    prefix: 'forma',
    name: 'Forma Index',
    eyebrow: 'TYPE & DESIGN SYSTEMS',
    hook1: 'Motion Portfolio.',
    hook2: 'Zero images. Pure craft.',
    pcHook1: 'Pure typography.',
    pcHook2: 'Pure motion.',
    phoneHook1: 'Two colors.',
    phoneHook2: '60fps smooth.',
  },
  'aeris-retreat': {
    prefix: 'aeris',
    name: 'Aeris Retreat',
    eyebrow: 'TRAVEL & RETREATS',
    hook1: 'Travel Retreat Site.',
    hook2: 'Built to book fast.',
    pcHook1: 'Sky-high editorial.',
    pcHook2: 'Instant trip planning.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Built for travelers.',
  },
};

const args = process.argv.slice(2);
const targets = args.length === 0 || args[0] === 'all' ? Object.keys(META) : args;

for (const slug of targets) {
  const m = META[slug];
  if (!m) {
    console.error('Unknown slug:', slug);
    process.exit(1);
  }
  const pcMp4 = path.join(REPO_ROOT, 'recordings', slug, `${m.prefix}-desktop-1080p-60fps.mp4`);
  const phoneMp4 = path.join(REPO_ROOT, 'recordings', slug, `${m.prefix}-mobile-60fps.mp4`);
  if (!fs.existsSync(pcMp4) || !fs.existsSync(phoneMp4)) {
    console.error(`Missing recordings for ${slug}: ${pcMp4} / ${phoneMp4}`);
    process.exit(1);
  }

  const carouselOut = path.join(REPO_ROOT, 'social', 'posts', `${slug}-showcase`, 'render');
  const reelsOut = path.join(REPO_ROOT, 'reels', `${slug}-showcase`);

  console.log(`\n=== Rendering Carousel PNGs: ${slug}-showcase ===`);
  execFileSync('node', ['--no-warnings', path.join(REPO_ROOT, 'scripts', 'social-manager.cjs'), 'render', `${slug}-showcase`], {
    stdio: 'inherit',
    cwd: REPO_ROOT,
  });

  console.log(`\n=== Rendering Carousel Videos (slide-02.mp4, slide-03.mp4): ${slug}-showcase ===`);
  execFileSync(
    'node',
    [
      path.join(REPO_ROOT, 'scripts', 'render-carousel-videos.cjs'),
      m.name,
      m.pcHook1,
      m.pcHook2,
      m.phoneHook1,
      m.phoneHook2,
      pcMp4,
      phoneMp4,
      carouselOut,
    ],
    { stdio: 'inherit', cwd: REPO_ROOT }
  );

  // Clean up redundant static slide-02.png & slide-03.png so only video slides remain
  for (const stale of ['slide-02.png', 'slide-03.png']) {
    const p = path.join(carouselOut, stale);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  console.log(`\n=== Rendering 9:16 Reels: ${slug}-showcase ===`);
  execFileSync(
    'node',
    [
      path.join(REPO_ROOT, 'scripts', 'render-showcase-reels.cjs'),
      m.eyebrow,
      m.hook1,
      m.hook2,
      m.name,
      phoneMp4,
      pcMp4,
      reelsOut,
      m.prefix,
    ],
    { stdio: 'inherit', cwd: REPO_ROOT }
  );
}

console.log('\n[ALL RENDERS DONE]', targets.join(', '));
