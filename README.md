# SoWeBuild Brand System & Media Kit (v2.0)

Official single source of truth for **SoWeBuild** (`https://sowebuild.in`) — design tokens, outlined vector logos, 4K brand avatars and banners, agency PDFs, Book/eBook templates, motion specs, and social media generators.

> **Master Brand & Engineering Bible:** Read [BRAND-GUIDELINES.md](BRAND-GUIDELINES.md) for the complete v2.0 specification covering **Websites** (Next.js + Tailwind v4 + Lenis + GSAP + Motion + Animate UI Hugeicons/Lucide), **Books & eBooks**, **Agency PDFs**, and **Social Media Posts**.

---

## Color System (Electric Royal Violet on Warm Alabaster)

| Token Name | CSS Variable | Hex | OKLCH | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Warm Alabaster** | `--swb-alabaster` | `#FAF8F5` | `oklch(0.980 0.007 80)` | Primary off-white canvas (web, PDFs, social) |
| **Warm Paper** | `--swb-paper` | `#F4F1EA` | `oklch(0.958 0.011 82)` | Editorial / book surface & alternating web bands |
| **Pure Surface** | `--swb-white` | `#FFFFFF` | `oklch(1.000 0 0)` | Elevated cards, modals, pricing tables |
| **Soft Lilac** | `--swb-lilac` | `#F3EEFF` | `oklch(0.955 0.028 295)` | Eyebrow pills, icon containers, soft tints |
| **Deep Aubergine Ink** | `--swb-ink` | `#140E24` | `oklch(0.168 0.044 295)` | Headings, dark buttons, dark canvas (**zero pure black**) |
| **Royal Violet** | `--swb-royal-violet` | `#7C3AED` | `oklch(0.541 0.246 293)` | Brand accent, logo period, italic serif highlights |
| **Deep Royal Violet** | `--swb-deep-violet` | `#6D28D9` | `oklch(0.491 0.243 292)` | Accessible primary CTA buttons & small violet text |
| **Electric Flare** | `--swb-electric-flare` | `#9333EA` | `oklch(0.558 0.252 302)` | Emblem top highlight & ambient glow aura |
| **Hairline Violet** | `--swb-hairline` | `#E6DDF5` | `oklch(0.905 0.030 298)` | Card borders, rules, and table grids |

---

## Typography, Icons & Web Motion Stack

- **Typography Trio (Google Fonts):** `Plus Jakarta Sans` (Display / UI / Body) + `Instrument Serif Italic` (Editorial Payoff & Pull-Quotes) + `JetBrains Mono` (Eyebrows, Prices, Code & Folios)
- **Animated & Static Icons:** [Animate UI Hugeicons](https://animate-ui.com/docs/icons/hugeicons) (primary) + [Animate UI Lucide](https://animate-ui.com/docs/icons/lucide-icons) (utility fallback), standardized at `1.75px` rounded stroke
- **Web Motion Stack:** **Lenis** smooth scroll synced directly to **GSAP's ticker** (`ScrollTrigger` for scroll choreography) + **Motion (`motion/react`)** for React UI transitions and Animate UI icon physics

---

## Directory Structure

```text
SoWeBuild-assets/
├── BRAND-GUIDELINES.md     # Single master guideline (Web, Books, PDFs, Social, Icons, Motion)
├── tokens/
│   ├── brand.tokens.json   # W3C machine-readable design tokens
│   ├── brand.tokens.css    # Drop-in CSS custom properties + dark theme
│   └── motion.tokens.ts    # Canonical Lenis, GSAP & Motion physics constants
├── logos/                  # Elevated Precision Emblem & pure outlined SoWeBuild. SVGs, 4K PNGs, ICO
├── avatars/                # 4K UHD (2160x2160) profile pictures & Apple Touch Icon
├── banners/                # v2.0 Open Graph (1200x630), LinkedIn (3168x792), X (3000x1000)
├── motion/                 # Interactive GSAP logo reveal (logo-reveal.html) & motion loops
├── books/                  # 6in x 9in & A4 Book/eBook publishing CSS & starter playbook PDF
├── PDFs/                   # All 11 centralized production agency PDFs
├── pdf-templates/          # Source templates, proposal-base.css & build-pdf.cjs
├── Service_Catalogue/      # Complete Service Pricing Catalogue source & PDF
├── Sales_Documents/        # Proposal & Quotation Templates source & PDFs
├── Client_Documents/       # Terms & Conditions, Client Onboarding & Project Brief
├── social/                 # Unified social-base.css & Instagram 4:5, 1:1, 9:16 templates/PNGs
└── scripts/                # Master Node/Puppeteer builders (brand kit, books, social)
```

---

## Logos & Marks (`/logos`)

All SVG wordmarks are **100% pure outlined `<path>` vectors** (zero `<text>` nodes) compiled from `Plus Jakarta Sans ExtraBold` so they never suffer font fallback on any system.

| Asset | Format | Resolution | Usage |
| :--- | :---: | :---: | :--- |
| [sowebuild-logo-light.svg](logos/sowebuild-logo-light.svg) / [.png](logos/sowebuild-logo-light.png) | SVG / PNG | Vector / 3840×1080 | Primary horizontal `SoWeBuild.` lockup for light surfaces |
| [sowebuild-logo-dark.svg](logos/sowebuild-logo-dark.svg) / [.png](logos/sowebuild-logo-dark.png) | SVG / PNG | Vector / 3840×1080 | Primary horizontal `SoWeBuild.` lockup for dark ink surfaces |
| [sowebuild-logo-stacked.svg](logos/sowebuild-logo-stacked.svg) / [-dark.svg](logos/sowebuild-logo-stacked-dark.svg) | SVG | Vector | Centered stacked lockups (light & dark) |
| [sowebuild-symbol.svg](logos/sowebuild-symbol.svg) / [.png](logos/sowebuild-symbol.png) | SVG / PNG | Vector / 2160×2160 | Standalone Elevated Precision Emblem |
| [sowebuild-symbol-dark.svg](logos/sowebuild-symbol-dark.svg) | SVG | Vector | Luminous emblem for dark backgrounds |
| [sowebuild-symbol-badge.svg](logos/sowebuild-symbol-badge.svg) | SVG | Vector | Elevated squircle app badge with subtle violet aura |
| [sowebuild-symbol-mono-ink.svg](logos/sowebuild-symbol-mono-ink.svg) / [-white.svg](logos/sowebuild-symbol-mono-white.svg) | SVG | Vector | 1-color print, stamp & foil masters |
| [sowebuild-icon.svg](logos/sowebuild-icon.svg) / [.png](logos/sowebuild-icon.png) / [favicon.ico](logos/sowebuild-favicon.ico) | SVG / PNG / ICO | 512×512 / Multi-size | Browser favicons & PWA icons |

---

## Build Commands

```bash
npm install           # Install opentype.js (uses global Puppeteer + Chrome)
npm run build:brand   # Rebuild all outlined vector logos, 4K PNGs, ICO, avatars & banners
npm run build:pdfs    # Rebuild all 11 agency PDFs into /PDFs
npm run build:book    # Render Book/eBook starter PDF in /books
npm run build:social  # Render all Instagram 4:5, 1:1 & 9:16 PNGs in /social/instagram
npm run build:all     # Full end-to-end rebuild of every brand asset
```

---

© SoWeBuild Studio ([sowebuild.in](https://sowebuild.in)). All brand assets, tokens, and guidelines reserved.
