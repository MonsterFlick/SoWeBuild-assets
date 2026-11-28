# SoWeBuild Brand Guidelines & Master Design System (v2.0)

> **Single Source of Truth** for **SoWeBuild** (`https://sowebuild.in`).  
> Built so any engineer, designer, or AI agent can produce **websites**, **books and eBooks**, **agency PDFs and proposals**, and **social media posts** with 100% visual, typographic, and motion consistency.

---

## Table of Contents

1. [Brand DNA, Voice & Canonical Data](#1-brand-dna-voice--canonical-data)
2. [Color System: Electric Royal Violet on Warm Alabaster](#2-color-system-electric-royal-violet-on-warm-alabaster)
3. [Typography System & 4-Medium Type Scales](#3-typography-system--4-medium-type-scales)
4. [Upgraded Logo System: The Elevated Precision Emblem](#4-upgraded-logo-system-the-elevated-precision-emblem)
5. [Layout & Grid Systems (Web, Books, PDFs, Social)](#5-layout--grid-systems-web-books-pdfs-social)
6. [Icon System: Animate UI (Hugeicons + Lucide)](#6-icon-system-animate-ui-hugeicons--lucide)
7. [Web Engineering & Motion Stack (Lenis + GSAP + Motion)](#7-web-engineering--motion-stack-lenis--gsap--motion)
8. [UI Component Primitives](#8-ui-component-primitives)
9. [Token Consumption & Build Workflow](#9-token-consumption--build-workflow)
10. [Brand Don'ts & Pre-Ship QA Checklist](#10-brand-donts--pre-ship-qa-checklist)

---

## 1. Brand DNA, Voice & Canonical Data

| Element | Specification | Usage Rule |
| :--- | :--- | :--- |
| **Brand Name** | **SoWeBuild** | CamelCase, strictly one word, zero spaces in body copy. |
| **Wordmark Lockup** | **SoWeBuild.** | Always ends with the signature Royal Violet period (`#7C3AED`). |
| **Positioning** | Digital Product, Engineering & Growth Studio | Websites, custom software, AI automation, and performance media. |
| **Tagline** | `Engineered from zero to production.` | Short studio sign-off: `Engineered from zero to production. So We Build.` |
| **Founder & Lead** | **Om Thakur** (`https://omthakur.in`) | Software Engineer & Founder based in Mumbai, India. |
| **Official Website** | `https://sowebuild.in` | Display text: `sowebuild.in` |
| **Digital Store** | `https://store.sowebuild.in` | Books, engineering playbooks, boilerplates, and toolkits. |
| **Asset Repository** | `https://github.com/MonsterFlick/SoWeBuild-assets` | Canonical home of tokens, logos, PDFs, book templates, and social kits. |
| **Calling Line** | `+91 77568 98550` | `tel:+917756898550` |
| **WhatsApp Line** | `+91 75886 66776` | Handle: `@sowebuild.in` |
| **Official Email** | `sowebuild.in@gmail.com` | Proposals, formal approvals, and commercial invoicing. |
| **Social Handles** | Instagram: `@sowebuild.in` | LinkedIn: `linkedin.com/company/sowebuild-in` |
| **Location** | Mumbai, Maharashtra, India | Global remote delivery. |

### Brand Voice & Editorial Rules
- **Direct & Builder-Led:** Write in plain, confident English from the engineers actually building the work.
- **Zero Agency Fluff:** Avoid vague buzzwords (`synergy`, `world-class paradigm`, `disruptive leverage`). Name concrete deliverables, metrics, and timelines.
- **Strict Punctuation Standard:** Never use em dashes or en dashes in body prose. Use clean commas, colons, standard hyphens (`-`), middots (`·`), or full stops.
- **Zero Pictorial Emojis:** Never place Unicode emojis in UI buttons, cards, PDFs, books, or social graphics. Always use crisp vector icons from our Animate UI Hugeicons / Lucide system.
- **100% Client Ownership:** Emphasize milestone clarity, direct developer access, zero third-party billing markups, and complete code/IP handover.

---

## 2. Color System: Electric Royal Violet on Warm Alabaster

Our visual identity pairs **tactile off-white alabaster canvases** with **deep aubergine ink** (zero pure black) and a calibrated **Electric Royal Violet** purple ramp. All values are defined once in [`tokens/brand.tokens.json`](tokens/brand.tokens.json) and [`tokens/brand.tokens.css`](tokens/brand.tokens.css).

### Core Surface & Ink Tokens

| Token Name | CSS Variable | Hex | OKLCH | RGB | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Warm Alabaster** | `--swb-alabaster` | `#FAF8F5` | `oklch(0.980 0.007 80)` | `250, 248, 245` | Primary off-white canvas for web, PDFs, and social posts. |
| **Warm Paper** | `--swb-paper` | `#F4F1EA` | `oklch(0.958 0.011 82)` | `244, 241, 234` | Alternating web section bands and print/eBook reading pages. |
| **Pure Surface** | `--swb-white` | `#FFFFFF` | `oklch(1.000 0 0)` | `255, 255, 255` | Elevated cards, modals, dialogs, pricing tables, inputs. |
| **Soft Lilac** | `--swb-lilac` | `#F3EEFF` | `oklch(0.955 0.028 295)` | `243, 238, 255` | Eyebrow pills, icon badge containers, callout tints, table headers. |
| **Lilac Hover** | `--swb-lilac-hover` | `#E9DFFF` | `oklch(0.922 0.052 294)` | `233, 223, 255` | Active pill / interactive chip hover state. |
| **Deep Aubergine Ink** | `--swb-ink` | `#140E24` | `oklch(0.168 0.044 295)` | `20, 14, 36` | Primary headings, dark buttons, dark canvas. **Zero `#000000`.** |
| **Ink Elevated** | `--swb-ink-elevated` | `#1F1736` | `oklch(0.220 0.055 294)` | `31, 23, 54` | Dark mode card surface and syntax code blocks. |
| **Charcoal Violet** | `--swb-charcoal` | `#554B66` | `oklch(0.435 0.036 296)` | `85, 75, 102` | Primary body copy and paragraph descriptions (WCAG AAA on Alabaster). |
| **Muted Violet** | `--swb-muted` | `#8A7FA0` | `oklch(0.610 0.040 296)` | `138, 127, 160` | Captions, folios, timestamps, form placeholders. |
| **Hairline Violet** | `--swb-hairline` | `#E6DDF5` | `oklch(0.905 0.030 298)` | `230, 221, 245` | Primary card outlines, rules, and table borders. |
| **Subtle Divider** | `--swb-hairline-light` | `#F0EAF9` | `oklch(0.942 0.018 298)` | `240, 234, 249` | Inner table row separators and secondary grid rules. |

### Electric Royal Violet Ramp (`50` to `950`)

| Step | CSS Variable | Hex | Primary Usage |
| :--- | :--- | :--- | :--- |
| `50` | `--swb-purple-50` | `#F8F5FF` | Subtle tinted card wash |
| `100` | `--swb-purple-100` | `#F3EEFF` | Eyebrow badge fill, icon wells, callout surfaces |
| `200` | `--swb-purple-200` | `#E4D7FE` | Highlighted borders, focus rings |
| `300` | `--swb-purple-300` | `#CEB5FD` | Dark-mode subtle accents, secondary chart series |
| `400` | `--swb-purple-400` | `#A78BFA` | Dark-mode italic serif accents, dark-surface links |
| `500` | `--swb-purple-500` | `#8B5CF6` | Interactive glows, gradient midpoints |
| **`600`** | `--swb-purple-600` (`--swb-royal-violet`) | **`#7C3AED`** | **Signature brand accent, logo period, italic serif headlines, active highlights** |
| **`700`** | `--swb-purple-700` (`--swb-deep-violet`) | **`#6D28D9`** | **Primary accessible CTA buttons, small violet text on Alabaster (WCAG AA+)** |
| `800` | `--swb-purple-800` | `#5B21B6` | Button hover states, emblem base depth stop |
| `900` | `--swb-purple-900` | `#4C1D95` | High-contrast violet callout titles |
| `950` | `--swb-purple-950` (`--swb-deep-plum`) | `#2E1065` | Rich plum accents and shadow grounding |
| `flare` | `--swb-electric-flare` | `#9333EA` | Emblem upper light bevel and ambient top-right glow |

### Semantic & Channel Utility Tokens

| Channel / State | Foreground | Background | Border | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **WhatsApp** | `#059669` | `#ECFDF5` | `#A7F3D0` | WhatsApp channel badges, pills, and CTA icons |
| **Live / Active** | `#10B981` | `#DCFCE7` | `#86EFAC` | "Available for new projects" live status indicator |
| **Warning** | `#D97706` | `#FFFBEB` | `#FDE68A` | Scope cautions, deadline callouts |
| **Danger / Error** | `#DC2626` | `#FEF2F2` | `#FECACA` | Form validation errors, destructive alerts |

### Contrast & Surface Rules
- **Light Mode Default:** Always lead with Warm Alabaster (`#FAF8F5`) canvas + Pure White (`#FFFFFF`) elevated cards + Deep Aubergine Ink (`#140E24`) headings.
- **Dark Sections / Code Blocks:** Use Deep Aubergine Ink (`#140E24`) canvas + Ink Elevated (`#1F1736`) cards + Warm Alabaster (`#FAF8F5`) text + Purple 400 (`#A78BFA`) accents. Never place `#7C3AED` text directly on `#140E24` (insufficient contrast).
- **Ambient Glows:** Soft radial aura `radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(147, 51, 234, 0.03) 48%, transparent 72%)` used sparingly at top-right or behind focal cards.

---

## 3. Typography System & 4-Medium Type Scales

SoWeBuild uses a calibrated **three-family Google Fonts system** engineered to render identically across Next.js websites, Puppeteer books/PDFs, and 4K social graphics.

| Family | Role | Weights / Styles | Character |
| :--- | :--- | :--- | :--- |
| **Plus Jakarta Sans** | Primary Display, Headings, UI, Body Copy | `400`, `500`, `600`, `700`, `800` | Warm geometric precision; distinct from generic system sans while staying effortless to read at book length. |
| **Instrument Serif** | Editorial Accent, Payoff Line, Pull-Quotes | `400 Italic` ONLY | High-contrast human warmth that gives headlines and chapter openers unmistakable studio craft. |
| **JetBrains Mono** | Eyebrows, Tags, Prices, Metrics, Code, Folios | `500`, `600`, `700` | Technical credibility and tabular alignment for prices, KPIs, and code blocks. |

### Font Imports (Web & Next.js)

```css
/* Standard CSS / Puppeteer HTML / Books / Social */
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap');
```

```tsx
// Next.js App Router (app/layout.tsx)
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';

export const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});
```

### The Signature 2-Line Split Headline Rule
Every major hero, section opener, proposal cover, book chapter, and social post uses our two-line contrast lockup:
- **Line 1:** Primary statement in **Plus Jakarta Sans ExtraBold (`800`)**, Deep Aubergine Ink (`#140E24`), tight tracking (`-0.035em`).
- **Line 2:** Accented payoff in **Instrument Serif Italic (`400`)**, Royal Violet (`#7C3AED` on light / `#A78BFA` on dark), slightly larger optical scale (`~1.12x` of Line 1).
- **Strict Serif Rules:** Never set Instrument Serif in all-caps, never set it upright/bold, and never use it for multi-sentence body paragraphs.

### Unified Type Scales Across All 4 Mediums

#### A. Website Responsive Scale
| Role | Font | Size | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Hero Display (Line 1)** | Plus Jakarta Sans | `clamp(2.5rem, 5.2vw, 4.5rem)` | `1.02` | `800` | `-0.04em` |
| **Hero Editorial (Line 2)** | Instrument Serif Italic | `clamp(2.75rem, 5.6vw, 4.85rem)` | `1.00` | `400i` | `-0.02em` |
| **Section H1 / H2** | Plus Jakarta Sans | `clamp(2rem, 3.6vw, 3.25rem)` | `1.12` | `800` | `-0.035em` |
| **Subsection H3** | Plus Jakarta Sans | `clamp(1.25rem, 1.6vw, 1.5rem)` | `1.30` | `700` | `-0.02em` |
| **Body Lead** | Plus Jakarta Sans | `1.125rem` (`18px`) | `1.65` | `400` | `0` |
| **Body Base** | Plus Jakarta Sans | `1rem` (`16px`) | `1.60` | `400` | `0` |
| **Eyebrow Pill** | JetBrains Mono | `0.6875rem` (`11px`) | `1.00` | `700` | `+0.12em` Uppercase |
| **Mono Meta / Code** | JetBrains Mono | `0.75rem` (`12px`) | `1.45` | `600` | `+0.04em` |

#### B. Book & eBook Scale (`6in × 9in` Trade / `A4` Digital Guide)
| Role | Font | Size | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Book Cover Title** | Plus Jakarta Sans | `38pt` | `1.06` | `800` | `-0.04em` |
| **Chapter Title (Line 1)** | Plus Jakarta Sans | `26pt` | `1.12` | `800` | `-0.03em` |
| **Chapter Accent (Line 2)** | Instrument Serif Italic | `28pt` | `1.10` | `400i` | `-0.01em` |
| **Section H2** | Plus Jakarta Sans | `14.5pt` | `1.28` | `700` | `-0.02em` |
| **Subheading H3** | Plus Jakarta Sans | `11.5pt` | `1.35` | `700` | `-0.01em` |
| **Reading Body** | Plus Jakarta Sans | `10.2pt` | `1.62` | `400` | `0` |
| **Pull-Quote** | Instrument Serif Italic | `18pt` | `1.32` | `400i` | `-0.01em` |
| **Code Block** | JetBrains Mono | `8.6pt` | `1.55` | `500` | `0` |
| **Running Header & Folio** | JetBrains Mono | `7.5pt` | `1.00` | `600` | `+0.10em` Uppercase |

#### C. Agency Proposal & Document PDF Scale (`A4 210mm × 297mm`)
| Role | Font | Size | Line Height | Weight |
| :--- | :--- | :--- | :---: | :---: |
| **Headline Line 1** | Plus Jakarta Sans | `22px` | `1.15` | `800` |
| **Headline Line 2** | Instrument Serif Italic | `25px` | `1.10` | `400i` |
| **Section Summary** | Plus Jakarta Sans | `11.5px` | `1.48` | `400` |
| **Card Header Title** | Plus Jakarta Sans | `12.5px` | `1.25` | `700` |
| **Body / Bullet List** | Plus Jakarta Sans | `10.8px` | `1.44` | `400` |
| **Table Cells** | Plus Jakarta Sans | `10.5px` | `1.35` | `400 / 600` |
| **Eyebrow / Badges** | JetBrains Mono | `9px` / `8px` | `1.00` | `700` Uppercase |

#### D. Social Media Canvas Scale
| Format | Dimensions | Headline Line 1 | Headline Line 2 (Serif) | Body Text | Eyebrow / Footer Mono |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Instagram Portrait (4:5)** | `1080 × 1350` | `50px` | `60px` | `18px` | `11.5px` / `14px` |
| **Instagram Square (1:1)** | `1080 × 1080` | `42px` | `52px` | `16px` | `10.5px` / `13px` |
| **Story / Reel Cover (9:16)** | `1080 × 1920` | `58px` | `70px` | `22px` | `13px` / `16px` |
| **Open Graph / Link Card** | `1200 × 630` | `48px` | `56px` | `17px` | `11px` / `13px` |

---

## 4. Upgraded Logo System: The Elevated Precision Emblem

The v2.0 mark evolves the original 56° slash into an **architectural dual-facet beveled emblem** engineered on a strict **`64 × 64` optical coordinate grid**, paired with a **100% outlined vector `<path>` wordmark (`SoWeBuild.`)** generated from `Plus Jakarta Sans ExtraBold`. Zero live `<text>` nodes exist in logo SVGs, eliminating font-fallback defects across every platform.

### Geometric Construction (`64 × 64` Master ViewBox)
- **Primary Structural Blade (56°):** Sweeps cleanly from top-right `(39, 6)` to bottom-left `(15, 58)` with precision micro-chamfered vertices (`r = 1.5`) so it stays sculptural at 4K and sharp at 16px. Filled with `Electric Flare (#9333EA) -> Royal Violet (#7C3AED) -> Deep Royal (#5B21B6)`.
- **Ascending Architectural Facet:** A secondary precision stepped plane anchored along the lower-right 56° edge `(37, 29) -> (49, 29) -> (35.5, 58) -> (23.5, 58)`, tinted in luminous **Soft Violet (`#A78BFA`) -> Royal Violet (`#7C3AED`)** with an internal light-catch highlight seam. Symbolizes *layering, structure, and engineering from zero to production*.
- **Wordmark Lockup:** Single-line **`SoWeBuild.`** in outlined `Plus Jakarta Sans ExtraBold` (`-0.035em` optical tracking) with the period filled in Royal Violet (`#7C3AED` on light, `#A78BFA` on dark).

### Official Logo Asset Matrix (`/logos`)

| Asset File | Variant | Surface | Format / Resolution |
| :--- | :--- | :--- | :--- |
| `logos/sowebuild-symbol.svg` | Elevated Precision Emblem | Light / Alabaster / White | Vector SVG (`64×64`) |
| `logos/sowebuild-symbol.png` | Emblem 4K Master | Transparent | PNG (`2160×2160`) |
| `logos/sowebuild-symbol-dark.svg` | Luminous Emblem | Deep Aubergine Ink (`#140E24`) | Vector SVG (`64×64`) |
| `logos/sowebuild-symbol-badge.svg` | App Icon Squircle Badge | Any (self-contained tile) | Vector SVG (`128×128`) |
| `logos/sowebuild-symbol-mono-ink.svg` | 1-Color Monochrome Ink | Print, emboss, stamp | Vector SVG (`64×64`) |
| `logos/sowebuild-symbol-mono-white.svg` | 1-Color Monochrome White | Dark photography, merch | Vector SVG (`64×64`) |
| `logos/sowebuild-logo-light.svg` | Primary Horizontal `SoWeBuild.` | Alabaster (`#FAF8F5`) / White | Outlined Vector SVG |
| `logos/sowebuild-logo-light.png` | Horizontal Light 4K | Transparent | PNG (`3840×1080`) |
| `logos/sowebuild-logo-dark.svg` | Primary Dark Horizontal `SoWeBuild.` | Deep Aubergine (`#140E24`) | Outlined Vector SVG |
| `logos/sowebuild-logo-dark.png` | Horizontal Dark 4K | Transparent | PNG (`3840×1080`) |
| `logos/sowebuild-logo-stacked.svg` | Stacked Emblem + `SoWeBuild.` | Light / Alabaster | Outlined Vector SVG |
| `logos/sowebuild-logo-stacked-dark.svg` | Stacked Dark Lockup | Deep Aubergine (`#140E24`) | Outlined Vector SVG |
| `logos/sowebuild-icon.svg` & `.png` | Browser & App Favicon | Browser tabs / PWA | SVG + PNG (`512×512`) |
| `logos/sowebuild-favicon.ico` | Multi-size Windows/Browser ICO | Legacy & native tabs | ICO (`16/32/48px`) |

### Clear Space & Minimum Size Rules
- **Clear Space (`x`):** Maintain empty padding around all four edges of the lockup equal to at least the cap-height of the lowercase **`e`** (or `0.5x` the emblem height).
- **Minimum Width:** Horizontal lockup minimum `120px` digital / `32mm` print. Standalone emblem minimum `16px` digital / `6mm` print.

---

## 5. Layout & Grid Systems (Web, Books, PDFs, Social)

### A. Website Grid & Page Architecture
- **Max Container Width:** `1280px` (`max-w-7xl`) standard content; `1440px` for full-bleed showcase sections; `720px` (`65ch`) for long-form articles and documentation.
- **Columns & Gutters:** Desktop `12 columns` with `24px` gutter (`gap-6`); Tablet `8 columns` (`20px` gutter); Mobile `4 columns` (`16px` gutter, `20px` outer padding).
- **Vertical Section Rhythm:** `96px` to `144px` (`py-24 lg:py-36`) between major landing sections on desktop; `64px` (`py-16`) on mobile.
- **Surface Cadence:** Alternate sections subtly between Warm Alabaster (`#FAF8F5`) and Warm Paper (`#F4F1EA`), placing Pure White (`#FFFFFF`) elevated cards with `1px solid #E6DDF5` hairlines on top. Reserve Deep Aubergine Ink (`#140E24`) for high-impact contrast bands (Hero showcase, Code preview, CTA footer).

### B. Books & eBooks Architecture (`books/book-base.css`)
- **Supported Trim Sizes:**
  - **Trade Print / Store eBook:** `6in × 9in` (`152.4mm × 228.6mm`)
  - **Digital Playbook / Workbook:** `A4` (`210mm × 297mm`)
- **Margins:** Top `18mm`, Bottom `20mm`, Inner Binding Gutter `20mm`, Outer Trim `16mm` (mirrored on `:left` and `:right` print spreads).
- **Chapter Opener Anatomy:** Top third open breathing space -> JetBrains Mono chapter pill (`CHAPTER 01`) -> Plus Jakarta Sans `26pt` title -> Instrument Serif Italic `28pt` subtitle -> hairline violet divider -> lead paragraph in `10.8pt` Charcoal Violet.
- **Editorial Blocks:**
  - **Studio Callout Box:** Soft Lilac (`#F3EEFF`) tint with `3px` Royal Violet left accent bar.
  - **Pull-Quote:** Instrument Serif Italic `18pt`, Royal Violet `#6D28D9`, centered with hairline rules top/bottom.
  - **Code Block:** Deep Aubergine Ink (`#140E24`) container, `10px` radius, JetBrains Mono `8.6pt`, syntax-highlighted with Purple 300 (`#CEB5FD`) and Emerald (`#34D399`).
- **Running Headers & Folios:** Book title left, active chapter title right in `7.5pt` JetBrains Mono uppercase (`--swb-muted`), page number centered or outer-corner in Royal Violet.

### C. Agency Proposals & PDF Documents (`pdf-templates/styles/proposal-base.css`)
- **Canvas:** Exact `A4` (`210mm × 297mm`), padding `11mm 14mm 9mm 14mm`, wrapper flex gap `9.5px`, footer pinned via `margin-top: auto`.
- **Density Rule:** Every page must achieve **88% to 92% natural vertical fill** — never stretched with giant empty gaps (`space-between`) and never crushed into microscopic text leaving a half-empty bottom.
- **Card System:** Pure White `#FFFFFF`, `1px solid #E6DDF5`, `11px` radius, `11px 13px` padding, subtle violet shadow.

### D. Social Media Specifications (`social/social-base.css`)
- **Instagram Portrait Feed (Primary Recommended):** `1080 × 1350 px` (4:5), outer frame inset `44px`, safe content padding `72px 76px`.
- **Instagram Square / Carousel:** `1080 × 1080 px` (1:1), outer frame inset `36px`, safe content padding `56px 64px`.
- **Instagram Story / Reel Cover:** `1080 × 1920 px` (9:16), **strict platform UI safe zones:** keep top `250px` and bottom `340px` clear of essential text/CTAs.
- **Open Graph (`1200 × 630`), LinkedIn Banner (`3168 × 792`), X/Twitter Banner (`3000 × 1000`):** Follow the exact same Warm Alabaster + Hairline Frame + Elevated Card language.

---

## 6. Icon System: Animate UI (Hugeicons + Lucide)

We standardize on **Animate UI** (`https://animate-ui.com`) for interactive web iconography because it installs clean, zero-lock-in source components via the `shadcn` CLI powered by `motion/react`:

- **Primary Library — Animate UI Hugeicons** (`https://animate-ui.com/docs/icons/hugeicons`): Distinctive rounded-stroke geometry that avoids generic "AI starter template" fatigue, and pairs seamlessly with static Hugeicons stroke/duotone SVGs inside Books, PDFs, and Social posts.
- **Utility Fallback — Animate UI Lucide** (`https://animate-ui.com/docs/icons/lucide-icons`): Complete 1,400+ icon coverage for niche developer/infrastructure symbols not yet in the animated Hugeicons subset.

### Installation Workflow (React / Next.js)

```bash
# Install primary animated Hugeicons individually into src/components/animate-ui/icons/
npx shadcn@latest add @animate-ui/icons-hugeicons-arrow-right-01
npx shadcn@latest add @animate-ui/icons-hugeicons-sparkle
npx shadcn@latest add @animate-ui/icons-hugeicons-code
npx shadcn@latest add @animate-ui/icons-hugeicons-notification-01

# Install utility Lucide animated icons when needed
npx shadcn@latest add @animate-ui/icons-lucide-terminal
npx shadcn@latest add @animate-ui/icons-lucide-layers
```

### Usage Standard

```tsx
import { ArrowRight01 } from '@/components/animate-ui/icons/arrow-right-01';

// Always animate on parent button/card hover rather than looping endlessly
<button className="group inline-flex items-center gap-2 rounded-full bg-[#140E24] px-6 py-3 text-white">
  <span>Start a project</span>
  <ArrowRight01 animateOnHover size={18} strokeWidth={1.75} />
</button>
```

### Icon Geometry & Styling Rules
- **Stroke Width:** Standardized at `1.75px` (`stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Size Ladder:** `14px` (inline badge/pill), `16px` (buttons & inputs), `20px` (navigation & cards), `24px` (feature headers), `32px` (hero callouts).
- **Container Badge Pattern:** House feature icons inside a `32×32` to `44×44` rounded container (`border-radius: 10px`) with Soft Lilac fill (`#F3EEFF`), Hairline border (`#E6DDF5`), and Royal Violet stroke (`#6D28D9`).
- **Static Print / Book / PDF Parity:** In HTML-to-PDF documents and Books, inline clean Hugeicons / Lucide SVGs matching `stroke-width="1.75"` and `#6D28D9` (or soft duotone fill `#F3EEFF`) so printed documents share identical iconography with the live website.

### SoWeBuild Curated Icon Dictionary

| Studio Concept | Primary (Hugeicons) | Fallback (Lucide) | Container Tint |
| :--- | :--- | :--- | :--- |
| **Web Engineering** | `browser` / `globe-02` | `globe` | Soft Lilac (`#F3EEFF`) |
| **Custom Software** | `code` / `source-code` | `code-2` / `terminal` | Soft Lilac (`#F3EEFF`) |
| **AI & Automation** | `ai-brain-01` / `sparkle` | `sparkles` / `cpu` | Soft Lilac (`#F3EEFF`) |
| **Social & Video** | `video-01` / `camera-01` | `clapperboard` / `video` | Soft Lilac (`#F3EEFF`) |
| **Growth / Meta Ads** | `chart-increase` / `target-02` | `trending-up` / `target` | Soft Lilac (`#F3EEFF`) |
| **WhatsApp Channel** | `whatsapp` | `message-circle` | Emerald (`#ECFDF5` / `#059669`) |
| **Direct Call** | `call-02` | `phone` | Soft Lilac (`#F3EEFF`) |
| **100% Ownership / Security** | `shield-01` / `lock-key` | `shield-check` | Soft Lilac (`#F3EEFF`) |
| **Launch / Velocity** | `rocket-01` / `zap` | `rocket` / `zap` | Soft Lilac (`#F3EEFF`) |

---

## 7. Web Engineering & Motion Stack (Lenis + GSAP + Motion)

Every SoWeBuild web product follows a strict **three-engine architecture** so libraries never fight over layout or animation frames:

| Engine | Responsibility | Never Use For |
| :--- | :--- | :--- |
| **Lenis** (`lenis`) | Inertial desktop wheel/trackpad smooth scrolling (`smoothTouch: false`). | Mobile native touch hijacking. |
| **GSAP + ScrollTrigger** (`gsap`) | Scroll-linked choreography, section reveals, staggered card entrances, sticky pinning, scrubbed parallax, SVG path drawing, headline masks. | Simple React dropdown/modal mount states. |
| **Motion** (`motion/react`) | React component transitions, `AnimatePresence` modals/drawers, layout animations, and **Animate UI** icon micro-interactions. | Scroll-scrubbed full-page timelines alongside ScrollTrigger. |

### Canonical Next.js Setup (`SmoothScrollProvider.tsx`)

The golden rule: **Lenis must run inside GSAP's ticker** (`autoRaf: false`) with `gsap.ticker.lagSmoothing(0)`, and must gracefully disable when `prefers-reduced-motion: reduce` is active.

```tsx
'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LENIS_CONFIG, REDUCED_MOTION_QUERY } from '@/tokens/motion.tokens';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (prefersReduced) return;

    const lenis = new Lenis(LENIS_CONFIG);

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

### Motion Physics & Performance Rules
- **Timing Tokens (`tokens/motion.tokens.ts`):** `instant: 0.15s`, `fast: 0.28s`, `base: 0.55s`, `slow: 0.90s`, `cinematic: 1.25s`.
- **Easing Curves:** Heavy deceleration curves only — `power2.out` (micro UI), `power3.out` (cards/modals), `expo.out` (hero & headline reveals), `power4.out` (cinematic transitions). Zero playful bounce/elastic eases on core navigation or scroll triggers.
- **GPU Compositing Only:** Animate exclusively `transform` (`x`, `y`, `scale`, `rotate`), `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or `margin` during scroll.
- **Cleanup & React Strict Mode:** Always wrap GSAP selectors inside `gsap.context(() => { ... }, containerRef)` or `@gsap/react`'s `useGSAP()` hook so animations revert cleanly on unmount.
- **Accessibility:** Every timeline must honor `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', ...)` so motion-sensitive users receive instant, clean visibility.

---

## 8. UI Component Primitives

### Buttons
- **Primary Pill Button:** Background Deep Aubergine Ink (`#140E24`), Text Warm Alabaster (`#FAF8F5`), radius `9999px`, `JetBrains Mono 12px 700 uppercase +0.08em`, padding `12px 24px`. Hover shifts smoothly to Royal Violet (`#6D28D9`) with `--shadow-violet-glow`.
- **Violet Accent Button:** Background Royal Violet (`#6D28D9`), Text White (`#FFFFFF`), hover Deep Royal (`#5B21B6`).
- **Secondary Outline Button:** Background Pure White (`#FFFFFF`), Border `1px solid #E6DDF5`, Text Deep Aubergine (`#140E24`). Hover border shifts to `#7C3AED`, background to `#FAF8F5`.

### Eyebrow Pills
- Background Soft Lilac (`#F3EEFF`), Border `1px solid #E6DDF5`, Text Royal Violet (`#6D28D9`), `JetBrains Mono 11px 700 uppercase +0.12em`, `9999px` pill with a `6px` Royal Violet indicator dot (or `14px` Animate UI icon).

### Elevated Cards
- Background Pure White (`#FFFFFF`), Border `1px solid #E6DDF5`, Radius `16px` (standard) or `24px` (hero/feature), Shadow `--shadow-subtle`.
- Hover state (web): Border transitions to `rgba(124, 58, 237, 0.45)` and shadow elevates to `--shadow-card` over `300ms var(--ease-ui)`.

---

## 9. Token Consumption & Build Workflow

### Tailwind CSS v4 Integration (`app/globals.css`)
Drop this directly into any Next.js / Vite Tailwind v4 project alongside `tokens/brand.tokens.css`:

```css
@import "tailwindcss";
@import "./tokens/brand.tokens.css";

@theme inline {
  --color-alabaster: var(--swb-alabaster);
  --color-paper: var(--swb-paper);
  --color-ink: var(--swb-ink);
  --color-charcoal: var(--swb-charcoal);
  --color-muted: var(--swb-muted);
  --color-lilac: var(--swb-lilac);
  --color-hairline: var(--swb-hairline);
  --color-brand: var(--swb-royal-violet);
  --color-brand-deep: var(--swb-deep-violet);
  --color-brand-flare: var(--swb-electric-flare);

  --font-sans: var(--font-sans);
  --font-serif: var(--font-serif);
  --font-mono: var(--font-mono);
}
```

### Repository Master Build Commands

```bash
npm run build:brand   # Outlined vector logos, 4K PNGs, multi-size ICO, avatars, banners
npm run build:pdfs    # Rebuild all 11 agency PDFs into /PDFs
npm run build:book    # Render Book/eBook starter templates to PDF
npm run build:social  # Render Instagram Portrait (4:5), Square (1:1), Story (9:16) PNGs
npm run build:all     # Rebuild the entire SoWeBuild asset suite end-to-end
```

---

## 10. Brand Don'ts & Pre-Ship QA Checklist

### Strict Don'ts
- Do **NOT** use pure black (`#000000`); always use Deep Aubergine Ink (`#140E24`).
- Do **NOT** stretch, skew, rotate off the 56° emblem angle, or recolor the logo with off-palette colors.
- Do **NOT** ship live `<text>` nodes inside brand logo SVGs; always use the outlined `<path>` masters from `/logos`.
- Do **NOT** use pictorial emojis in UI cards, buttons, PDFs, books, or social graphics.
- Do **NOT** use em dashes or en dashes in copy, and never write `"So We Build"` in prose (always `SoWeBuild`).
- Do **NOT** set Instrument Serif in all-caps, bold, or body paragraphs.
- Do **NOT** run Lenis on its own `requestAnimationFrame` loop alongside GSAP ScrollTrigger.

### Pre-Ship Checklist (Every Website, Book, PDF & Social Post)
- [ ] Canvas uses Warm Alabaster (`#FAF8F5`) or Warm Paper (`#F4F1EA`) with Deep Aubergine Ink (`#140E24`).
- [ ] Typography loads `Plus Jakarta Sans`, `Instrument Serif Italic`, and `JetBrains Mono` from `tokens/brand.tokens.css`.
- [ ] Primary headlines follow the 2-Line Split Rule (`Plus Jakarta Sans 800` + `Instrument Serif 400 Italic`).
- [ ] Logo uses the v2.0 Elevated Precision Emblem and outlined `SoWeBuild.` lockup with `1x` clear space.
- [ ] Icons come strictly from Animate UI Hugeicons (or Lucide fallback) at `1.75px` rounded stroke.
- [ ] Web pages sync Lenis to `gsap.ticker`, respect `prefers-reduced-motion`, and animate GPU properties only.
- [ ] PDFs and Books fill `88%–92%` of each page naturally with verified PNG visual inspection before delivery.

---

© SoWeBuild Studio (`https://sowebuild.in`). All brand tokens, vector marks, and documentation reserved.
