const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..');

const SHOWCASES = [
  {
    slug: 'kuro-ceramics',
    prefix: 'kuro',
    name: 'Kuro Ceramics',
    nicheLabel: 'CERAMICS & CRAFT',
    coverH1: 'Ceramics Brand Site.',
    coverH2: 'Built like a gallery.',
    pcHook1: 'Craft shown properly.',
    pcHook2: 'Zero clutter.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Built for collectors.',
    ctaH1: 'Need a website',
    ctaH2: 'like Kuro?',
    ctaBody: 'We design and build editorial websites for craft brands, studios, and boutique galleries.',
    ctaBadges: ['CRAFT BRANDS', 'FAST LOADING', 'SEO + AEO + GEO'],
    ctaTitle: 'Get a website for your studio or brand now.',
    chips: ['Animated Blueprint Grid', 'Edition Detail Modal', 'Smooth Scroll'],
    carouselDate: ['2027-01-11', 'Monday', '19:00'],
    phoneDate: ['2027-01-12', 'Tuesday', '19:30'],
    pcDate: ['2027-01-13', 'Wednesday', '19:30'],
    hookLine: '🏺 Handmade ceramics and craft brands deserve more than a plain Instagram grid.',
    context: 'When buyers look for small-batch stoneware or gallery pieces, a calm, editorial website builds trust before they ever ask for pricing.',
    bullets: [
      '✨ Warm bone-stone palette with animated blueprint lines',
      '📐 Word-by-word scroll story with crisp photography',
      '⚡ Smooth section-by-section browsing on both phone and PC',
    ],
    shareTrigger: '📲 Send this to a ceramicist, furniture maker, or boutique brand owner building their online flagship.',
    nicheTags: '#ceramicsindia #handmadepottery #craftbrand #productdesign #gallerywebsite',
    phoneHook: '📱 Collectors browse craft brands on their phones late at night before making an inquiry.',
    pcHook: '🖥️ On desktop, an artisan brand website should feel like walking into a quiet Kyoto gallery.',
  },
  {
    slug: 'verda-botanicals',
    prefix: 'verda',
    name: 'Verda Botanicals',
    nicheLabel: 'ARCHITECTURE & ECO',
    coverH1: 'Eco Architecture Site.',
    coverH2: 'Built to inspire.',
    pcHook1: 'Interactive design.',
    pcHook2: 'Instant clarity.',
    phoneHook1: 'Crisp on mobile.',
    phoneHook2: 'Zero stutter.',
    ctaH1: 'Need a website',
    ctaH2: 'like Verda?',
    ctaBody: 'We build fast, interactive websites for architecture studios, climate teams, and design practices.',
    ctaBadges: ['ARCHITECTURE SITES', 'INTERACTIVE UI', 'WHATSAPP LEADS'],
    ctaTitle: 'Get a website for your architecture practice now.',
    chips: ['Soil Stratum Switcher', 'Bloom Index Chart', 'Parallax Hero'],
    carouselDate: ['2027-01-14', 'Thursday', '20:00'],
    phoneDate: ['2027-01-15', 'Friday', '18:30'],
    pcDate: ['2027-01-17', 'Sunday', '20:30'],
    hookLine: '🌿 Architecture and sustainability brands lose serious clients when their website feels dated.',
    context: 'Great projects need clear storytelling, interactive visuals, and fast load speeds so decision-makers actually explore your work.',
    bullets: [
      '🌱 Interactive soil-layer switcher (Flora, Soil, Drain)',
      '📊 Clean seasonal bloom index chart & bento project grid',
      '⚡ Smooth parallax hero engineered for mobile and desktop',
    ],
    shareTrigger: '📲 Send this to a landscape architect, studio founder, or eco-brand upgrading their site.',
    nicheTags: '#architectureindia #landscapearchitecture #sustainabledesign #designstudio #architectwebsite',
    phoneHook: '📱 Clients open your portfolio link on 4G between meetings. Make every scroll count.',
    pcHook: '🖥️ Desktop portfolios win commercial projects when complex ideas look effortless.',
  },
  {
    slug: 'halcyon-press',
    prefix: 'halcyon',
    name: 'Halcyon Press',
    nicheLabel: 'PUBLISHING & ART BOOKS',
    coverH1: 'Publisher Website.',
    coverH2: 'Built for collectors.',
    pcHook1: 'Bold editorial art.',
    pcHook2: 'Zero clutter.',
    phoneHook1: 'Fast on 4G.',
    phoneHook2: 'Easy reservations.',
    ctaH1: 'Need a website',
    ctaH2: 'like Halcyon?',
    ctaBody: 'We engineer crisp digital flagships for publishers, bookstores, studios, and cultural brands.',
    ctaBadges: ['EDITORIAL SITES', 'RESERVATION FLOW', 'SEO + AEO + GEO'],
    ctaTitle: 'Get a website for your publishing or art brand now.',
    chips: ['Halftone Artwork', 'Specimen Cards', 'Copy Reservation Modal'],
    carouselDate: ['2027-01-18', 'Monday', '19:00'],
    phoneDate: ['2027-01-19', 'Tuesday', '19:30'],
    pcDate: ['2027-01-20', 'Wednesday', '19:30'],
    hookLine: '📘 Independent publishers and art brands need websites that feel as sharp as their print work.',
    context: 'Collector editions sell faster when readers can inspect artwork cleanly and reserve copies in seconds without hunting through DMs.',
    bullets: [
      '🎨 Bold cobalt-and-white halftone artwork & typography',
      '📚 Framed monograph specimen cards with clean spacing',
      '⚡ Fast copy-reservation modal on both mobile and desktop',
    ],
    shareTrigger: '📲 Send this to a bookstore owner, photographer, zine creator, or publishing studio.',
    nicheTags: '#artbooks #indiepublishing #editorialdesign #bookdesign #creativewebsite',
    phoneHook: '📱 Readers discover new editions straight from Instagram Reels. Give them a crisp mobile site.',
    pcHook: '🖥️ On desktop, bold cobalt contrast and sharp layout turn casual readers into collectors.',
  },
  {
    slug: 'vesper-optics',
    prefix: 'vesper',
    name: 'Vesper Optics',
    nicheLabel: 'HARDWARE & CINEMA',
    coverH1: 'Cinema Lens Site.',
    coverH2: 'Built for filmmakers.',
    pcHook1: 'Atmospheric craft.',
    pcHook2: 'Sharp specs.',
    phoneHook1: 'Dark & crisp.',
    phoneHook2: 'Built for thumbs.',
    ctaH1: 'Need a website',
    ctaH2: 'like Vesper?',
    ctaBody: 'We design high-impact product websites for hardware makers, rental houses, and tech brands.',
    ctaBadges: ['PRODUCT SITES', 'INTERACTIVE SPECS', 'FAST LOADING'],
    ctaTitle: 'Get a website for your hardware or studio brand now.',
    chips: ['Focal-Length Bench', 'Macro Lens Shots', 'Heritage Counters'],
    carouselDate: ['2027-01-21', 'Thursday', '20:00'],
    phoneDate: ['2027-01-22', 'Friday', '18:30'],
    pcDate: ['2027-01-24', 'Sunday', '20:30'],
    hookLine: '🎥 Selling precision hardware or cinema gear? Your website should feel as engineered as the product.',
    context: 'Filmmakers and rental buyers compare specs quickly. Interactive lens controls keep them engaged and build immediate brand authority.',
    bullets: [
      '🔭 Interactive focal-length bench (28mm, 50mm, 85mm)',
      '🏔️ Atmospheric dark horizon hero fading into obsidian',
      '⚡ Animated heritage counters & smooth scroll choreography',
    ],
    shareTrigger: '📲 Send this to a camera brand, rental house, filmmaker, or hardware founder.',
    nicheTags: '#cinematography #filmmakingindia #productwebsite #hardwarestartup #cameragear',
    phoneHook: '📱 Cinematographers check gear specs on set from their phone. Speed and clarity matter.',
    pcHook: '🖥️ Full-screen desktop storytelling makes precision optics look unforgettable.',
  },
  {
    slug: 'sorell-perfumery',
    prefix: 'sorell',
    name: 'Sorell Perfumery',
    nicheLabel: 'LUXURY & FRAGRANCE',
    coverH1: 'Perfumery Website.',
    coverH2: 'Built for luxury.',
    pcHook1: 'Editorial warmth.',
    pcHook2: 'Pure desire.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Made to convert.',
    ctaH1: 'Need a website',
    ctaH2: 'like Sorell?',
    ctaBody: 'We design and build luxury websites for fragrance houses, skincare brands, and D2C flagships.',
    ctaBadges: ['LUXURY D2C', 'CUSTOM DESIGN', 'SEO + AEO + GEO'],
    ctaTitle: 'Get a website for your fragrance or beauty brand now.',
    chips: ['Accord Spectrum Bars', 'Harvest Calendar', 'Editorial Hero'],
    carouselDate: ['2027-01-25', 'Monday', '19:00'],
    phoneDate: ['2027-01-26', 'Tuesday', '19:30'],
    pcDate: ['2027-01-27', 'Wednesday', '19:30'],
    hookLine: '🌹 Luxury fragrance and skincare brands cannot afford to look like a generic store template.',
    context: 'People cannot smell a perfume through a screen, so your typography, color warmth, and storytelling do all the heavy lifting.',
    bullets: [
      '✨ Warm crimson-and-blush editorial sculpture hero',
      '🧪 Interactive accord spectrum bars & maceration tracker',
      '📅 Seasonal harvest calendar engineered for smooth scrolling',
    ],
    shareTrigger: '📲 Send this to a perfume founder, skincare brand, or luxury lifestyle store.',
    nicheTags: '#perfumeindia #luxurybrand #d2cindia #skincarebrand #ecommercewebsite',
    phoneHook: '📱 Most D2C beauty buyers shop from their phone. A clean luxury feel lifts trust instantly.',
    pcHook: '🖥️ Editorial warmth and balanced whitespace turn a fragrance website into a flagship boutique.',
  },
  {
    slug: 'meridian-observatory',
    prefix: 'meridian',
    name: 'Meridian Observatory',
    nicheLabel: 'SCIENCE & CULTURE',
    coverH1: 'Observatory Website.',
    coverH2: 'Built for wonder.',
    pcHook1: 'Collage storytelling.',
    pcHook2: 'Live sky data.',
    phoneHook1: 'Bright & smooth.',
    phoneHook2: 'Zero lag.',
    ctaH1: 'Need a website',
    ctaH2: 'like Meridian?',
    ctaBody: 'We build fast, engaging websites for museums, venues, cultural spaces, and editorial platforms.',
    ctaBadges: ['CULTURAL SPACES', 'INTERACTIVE TABS', 'FAST LOADING'],
    ctaTitle: 'Get a website for your venue or cultural brand now.',
    chips: ['Tabbed Programs', 'Clear Sky Index Chart', 'Collage Hero'],
    carouselDate: ['2027-01-28', 'Thursday', '20:00'],
    phoneDate: ['2027-01-29', 'Friday', '18:30'],
    pcDate: ['2027-01-31', 'Sunday', '20:30'],
    hookLine: '🔭 Museums, venues, and cultural spaces deserve websites people actually enjoy exploring.',
    context: 'When visitors check events, tickets, or programs, clear tabbed navigation and live-style data charts make planning effortless.',
    bullets: [
      '☁️ Cerulean daylight-cloud to cosmos torn-paper hero',
      '🗂️ Tabbed program showcase (Stargazing, Ephemeris, Prints)',
      '📈 Clear Sky Index chart with crisp motion on every device',
    ],
    shareTrigger: '📲 Send this to an event venue, museum, science space, or magazine founder.',
    nicheTags: '#eventvenue #culturaldesign #creativewebdesign #editorialwebsite #interactiveweb',
    phoneHook: '📱 Visitors check event schedules on mobile before booking. Fast tabs keep them engaged.',
    pcHook: '🖥️ Bright cerulean collage design makes science and culture feel modern and unforgettable.',
  },
  {
    slug: 'cadence-acoustics',
    prefix: 'cadence',
    name: 'Cadence Acoustics',
    nicheLabel: 'AUDIO & INTERIORS',
    coverH1: 'Acoustic Studio Site.',
    coverH2: 'Calm & precise.',
    pcHook1: 'Calm precision.',
    pcHook2: 'Clear specs.',
    phoneHook1: 'Silky on 4G.',
    phoneHook2: 'Zero clutter.',
    ctaH1: 'Need a website',
    ctaH2: 'like Cadence?',
    ctaBody: 'We build refined websites for interior architects, audio brands, recording studios, and hospitality teams.',
    ctaBadges: ['AUDIO & INTERIORS', 'SPEC CALLOUTS', 'WHATSAPP LEADS'],
    ctaTitle: 'Get a website for your studio or interior brand now.',
    chips: ['Sound-Ripple Horizon', 'Radial Spec Map', 'Calm Typography'],
    carouselDate: ['2027-02-01', 'Monday', '19:00'],
    phoneDate: ['2027-02-02', 'Tuesday', '19:30'],
    pcDate: ['2027-02-03', 'Wednesday', '19:30'],
    hookLine: '🎧 Interior architects and audio brands sell silence, precision, and craft. Your site should reflect that.',
    context: 'Noisy, cluttered templates ruin the mood before a client reads your specs. Clean spacing and crisp technical callouts build instant trust.',
    bullets: [
      '🌊 Serene ultramarine-and-parchment sound-ripple hero',
      '📐 Radial specification callout map for acoustic panels',
      '⚡ Ultra-smooth scroll engineered for phones and desktops',
    ],
    shareTrigger: '📲 Send this to an interior architect, recording studio owner, or hi-fi audio brand.',
    nicheTags: '#interiorarchitecture #recordingstudio #acousticdesign #hifiaudio #studiowebsite',
    phoneHook: '📱 Architects review material specs right on site from their phone. Clarity wins projects.',
    pcHook: '🖥️ Quiet luxury typography and precision spec callouts make every acoustic panel stand out.',
  },
  {
    slug: 'forma-index',
    prefix: 'forma',
    name: 'Forma Index',
    nicheLabel: 'TYPE & DESIGN SYSTEMS',
    coverH1: 'Motion Portfolio.',
    coverH2: 'Zero images. Pure craft.',
    pcHook1: 'Pure typography.',
    pcHook2: 'Pure motion.',
    phoneHook1: 'Two colors.',
    phoneHook2: '60fps smooth.',
    ctaH1: 'Need a website',
    ctaH2: 'like Forma?',
    ctaBody: 'We engineer high-craft interactive portfolios, design systems, and custom web experiences.',
    ctaBadges: ['DESIGN SYSTEMS', 'KINETIC MOTION', '100/100 SPEED'],
    ctaTitle: 'Get a custom interactive website built for your brand now.',
    chips: ['Zero Images', '5x2 Symbol Grid', 'Clip-Path Reveal'],
    carouselDate: ['2027-02-04', 'Thursday', '20:00'],
    phoneDate: ['2027-02-05', 'Friday', '18:30'],
    pcDate: ['2027-02-07', 'Sunday', '20:30'],
    hookLine: '⬛ Proof that you do not need heavy stock photos to build an unforgettable website.',
    context: 'Two colors, crisp typography, and scroll-scrubbed motion create a lightning-fast experience that keeps viewers scrolling till the end.',
    bullets: [
      '🔤 Strict two-color palette (#0B080C & #9E9EA2) with zero images',
      '🧩 Monochrome 5x2 vector symbol grid with hover labels',
      '⚡ Circular clip-path detail reveal with silky 60fps scroll',
    ],
    shareTrigger: '📲 Send this to a designer, type foundry, agency founder, or creative developer.',
    nicheTags: '#designsystems #typography #creativecoding #motiondesign #portfoliowebsite',
    phoneHook: '📱 Kinetic typography and zero heavy images mean instant load speed on every phone.',
    pcHook: '🖥️ Minimalist two-color motion storytelling that stands out in a sea of loud templates.',
  },
  {
    slug: 'aeris-retreat',
    prefix: 'aeris',
    name: 'Aeris Retreat',
    nicheLabel: 'TRAVEL & RETREATS',
    coverH1: 'Travel Retreat Site.',
    coverH2: 'Built to book fast.',
    pcHook1: 'Sky-high editorial.',
    pcHook2: 'Instant trip planning.',
    phoneHook1: 'Smooth on 4G.',
    phoneHook2: 'Built for travelers.',
    ctaH1: 'Need a website',
    ctaH2: 'like Aeris?',
    ctaBody: 'We design and build fast booking websites for travel brands, boutique stays, and retreat collectives.',
    ctaBadges: ['TRAVEL & HOSPITALITY', 'BOOKING WIDGET', 'SEO + AEO + GEO'],
    ctaTitle: 'Get a website for your travel or retreat brand now.',
    chips: ['Flight Planner Widget', '3-Step Itinerary', 'Aerial Gallery Modal'],
    carouselDate: ['2027-02-08', 'Monday', '19:00'],
    phoneDate: ['2027-02-09', 'Tuesday', '19:30'],
    pcDate: ['2027-02-10', 'Wednesday', '19:30'],
    hookLine: '🎈 Boutique travel brands and retreats lose direct bookings when their site feels slow or messy.',
    context: 'Travelers compare itineraries, stays, and dates in seconds. A clean, bright website with an interactive trip planner turns dreamers into direct bookings.',
    bullets: [
      '🌤️ Rounded cerulean-sky hero with floating Flight Planner (Route, Season, Lodge)',
      '🗺️ Interactive 3-step itinerary switcher & 1+4 aerial gallery modal',
      '⚡ Monthly/yearly pass toggle, FAQ accordion & silky 60fps scroll',
    ],
    shareTrigger: '📲 Send this to a boutique resort, retreat organizer, tour operator, or travel brand.',
    nicheTags: '#indiatravel #boutiqueresort #travelwebsite #retreatdesign #hospitalitymarketing',
    phoneHook: '📱 Travelers plan weekend escapes from their phone. A smooth mobile site wins direct bookings.',
    pcHook: '🖥️ Bright aerial storytelling and an interactive flight planner turn visitors into guests.',
  },
];

for (const s of SHOWCASES) {
  const postDir = path.join(REPO_ROOT, 'social', 'posts', `${s.slug}-showcase`);
  const reelDir = path.join(REPO_ROOT, 'reels', `${s.slug}-showcase`);
  fs.mkdirSync(postDir, { recursive: true });
  fs.mkdirSync(reelDir, { recursive: true });

  const postJson = {
    slug: `${s.slug}-showcase`,
    title: `${s.name} — Phone & PC Website Showcase`,
    type: 'carousel',
    format: 'carousel-4x5',
    framework: 'Showcase-Billboard',
    platforms: ['instagram', 'facebook', 'linkedin'],
    scheduledDate: s.carouselDate[0],
    scheduledDay: s.carouselDate[1],
    scheduledTime24h: s.carouselDate[2],
    status: 'scheduled',
    postedAt: null,
    postUrl: null,
    cleanupAfterDays: 10,
    slides: [
      {
        isCover: true,
        eyebrow: `SHOWCASE · ${s.nicheLabel}`,
        counter: '01 / 04',
        hMain: s.coverH1,
        hAccent: s.coverH2,
        body: '',
        isSwipe: true,
        footerRight: 'SWIPE FOR PC & PHONE ->',
        visualHtml: `<div style="display:grid;grid-template-columns:1.65fr 0.75fr;gap:18px;align-items:center;width:100%;"><div style="border-radius:18px;overflow:hidden;border:2px solid #FFFFFF;box-shadow:0 22px 48px -14px rgba(20,14,36,0.18);aspect-ratio:16/9;background:#140E24;"><img src="assets/desktop-hero.jpg" alt="${s.name} Desktop" style="width:100%;height:100%;object-fit:cover;display:block;" /></div><div style="border-radius:22px;overflow:hidden;border:4px solid #140E24;box-shadow:0 24px 48px -14px rgba(20,14,36,0.28);aspect-ratio:9/19.5;background:#140E24;"><img src="assets/mobile-hero.jpg" alt="${s.name} Mobile" style="width:100%;height:100%;object-fit:cover;display:block;" /></div></div>`,
      },
      {
        eyebrow: 'DESKTOP EXPERIENCE',
        counter: '02 / 04',
        hMain: s.pcHook1,
        hAccent: s.pcHook2,
        body: '',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `<div style="border-radius:20px;overflow:hidden;border:2px solid #FFFFFF;box-shadow:0 24px 52px -14px rgba(20,14,36,0.18);aspect-ratio:16/9;width:100%;"><img src="assets/desktop-hero.jpg" alt="${s.name} Desktop View" style="width:100%;height:100%;object-fit:cover;display:block;" /></div><div class="chip-row">${s.chips.map((c) => `<span class="chip-pill">${c}</span>`).join('')}</div>`,
      },
      {
        eyebrow: 'PHONE EXPERIENCE',
        counter: '03 / 04',
        hMain: s.phoneHook1,
        hAccent: s.phoneHook2,
        body: '',
        isSwipe: true,
        footerRight: 'SWIPE ->',
        visualHtml: `<div style="display:grid;grid-template-columns:0.75fr 1.25fr;gap:24px;align-items:center;width:100%;"><div style="border-radius:24px;overflow:hidden;border:4px solid #140E24;box-shadow:0 24px 48px -14px rgba(20,14,36,0.26);aspect-ratio:9/19.5;background:#140E24;"><img src="assets/mobile-hero.jpg" alt="${s.name} Mobile View" style="width:100%;height:100%;object-fit:cover;display:block;" /></div><div style="display:flex;flex-direction:column;gap:14px;"><span class="chip-pill">Fast 4G Load</span><span class="chip-pill">Smooth Section Scroll</span><span class="chip-pill">Mobile-First Layout</span></div></div>`,
      },
      {
        theme: 'dark',
        eyebrow: 'BUILD WITH SOWEBUILD',
        counter: '04 / 04',
        hMain: s.ctaH1,
        hAccent: s.ctaH2,
        body: s.ctaBody,
        isSwipe: false,
        footerRight: '@sowebuild.in · Engineered from zero to production',
        visualHtml: `<div class="cta-offer-box"><div class="cta-badges">${s.ctaBadges.map((b) => `<span class="cta-badge">${b}</span>`).join('')}</div><div class="cta-action-title">${s.ctaTitle}</div><div class="cta-contact-grid"><div class="cta-contact-item"><span class="cta-contact-k">WEBSITE</span><span class="cta-contact-v">sowebuild.in</span></div><div class="cta-contact-item"><span class="cta-contact-k">WHATSAPP / CALL</span><span class="cta-contact-v">+91 75886 66776</span></div></div></div>`,
      },
    ],
  };

  fs.writeFileSync(path.join(postDir, 'post.json'), JSON.stringify(postJson, null, 2) + '\n', 'utf8');

  const carouselCaption = `# ${s.name} — Carousel Caption (${s.carouselDate[0]}, ${s.carouselDate[2]} IST)

> **Audio / Music:** "Luminary" (Joel Sunny)

${s.hookLine}

${s.context}

What we built for ${s.name}:
${s.bullets.join('\n')}

${s.shareTrigger}

We design and build fast custom websites, web apps, and WhatsApp lead systems for growing businesses.
🌐 Website: sowebuild.in
💬 WhatsApp: +91 75886 66776

${s.nicheTags} #website #businesswebsite #webdesign #smallbusiness #startup #viral #fyp #sowebuild
`;

  const phoneCaption = `# ${s.name} — Phone Preview Reel Caption (${s.phoneDate[0]}, ${s.phoneDate[2]} IST)

> **Audio / Music:** "Luminary" (Joel Sunny)

${s.phoneHook}

${s.context}

What you are watching in this mobile walkthrough:
${s.bullets.join('\n')}

${s.shareTrigger}

We build fast custom websites, web portals, and WhatsApp lead systems for growing businesses.
🌐 Website: sowebuild.in
💬 WhatsApp: +91 75886 66776

${s.nicheTags} #website #businesswebsite #mobileweb #smallbusiness #startup #viral #fyp #sowebuild
`;

  const pcCaption = `# ${s.name} — PC View Reel Caption (${s.pcDate[0]}, ${s.pcDate[2]} IST)

> **Audio / Music:** "Luminary" (Joel Sunny)

${s.pcHook}

${s.context}

Built into this desktop experience:
${s.bullets.join('\n')}

${s.shareTrigger}

We design and engineer custom websites, web apps, and business software.
🌐 Website: sowebuild.in
💬 WhatsApp: +91 75886 66776

${s.nicheTags} #website #businesswebsite #webdesign #smallbusiness #startup #viral #fyp #sowebuild
`;

  fs.writeFileSync(path.join(postDir, 'caption.md'), carouselCaption, 'utf8');
  fs.writeFileSync(path.join(reelDir, 'phone-reel-caption.md'), phoneCaption, 'utf8');
  fs.writeFileSync(path.join(reelDir, 'pc-reel-caption.md'), pcCaption, 'utf8');
}

console.log('Generated post.json + 3 captions for all', SHOWCASES.length, 'sites.');
