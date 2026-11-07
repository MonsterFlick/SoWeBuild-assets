# SoWeBuild Brand Guidelines & Design System

> Official style guide and visual identity specification for **SoWeBuild** (https://sowebuild.in).  
> Designed for developers, designers, partners, and creators to ensure consistent, premium execution across web, mobile, social, and print.

---

## 1. Brand Identity & Overview

| Element | Specification | Notes |
| :--- | :--- | :--- |
| **Brand Name** | **SoWeBuild** | CamelCase, strictly one word with zero spaces. |
| **Wordmark Lockup** | **SoWeBuild.** | The wordmark features a signature royal violet period (`#7C3AED`) at the end. |
| **Entity Category** | Premium Digital Agency & Technology Studio | High-craft design, web development, custom software, and smart automation. |
| **Founder & Lead** | **Om Thakur** ([omthakur.in](https://omthakur.in)) | Software Engineer & Founder based in Mumbai, India. |
| **Official Domain** | `sowebuild.in` | HTTPS canonical: `https://sowebuild.in` |
| **Digital Store** | `store.sowebuild.in` | Production boilerplates, toolkits, and practical guides. |
| **Social Handle** | `@sowebuild.in` | Unified across Instagram, WhatsApp, and social channels. |

### Brand Voice & Principles
- **Direct & Builder-Led**: Speak plain, clear English. We talk directly to clients as the developers writing the code.
- **Zero Agency Fluff**: Never use pretentious marketing jargon or hollow buzzwords (avoid phrases like "high-throughput paradigm", "senior-led rigor", or "synergistic scale").
- **Punctuation Standard**: Never use em dashes (`-`) or en dashes (`-`). Use clean commas, standard hyphens (`-`), or direct full stops.
- **100% Client Ownership**: Emphasize transparency, milestone pricing, and complete code/IP handover.

---

## 2. Color Palette (The Ivory Violet System)

The SoWeBuild visual palette pairs warm, tactile ivory surfaces with deep purple ink and vivid royal violet accents.

### Core Color Tokens

| Swatch | Color Name | Hex | RGB | HSL / OKLCH | Role & Application |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 🟨 | **Warm Ivory** | `#FAF8F5` | `250, 248, 245` | `hsl(36, 38%, 97%)` | Primary canvas & section background. Warm, tactile alternative to cold stark white. |
| ⬜ | **Pure White** | `#FFFFFF` | `255, 255, 255` | `hsl(0, 0%, 100%)` | Interactive cards, modal dialogs, elevated containers, input backgrounds. |
| 🟪 | **Deep Purple Ink** | `#161124` | `22, 17, 36` | `hsl(256, 36%, 10%)` | Primary typography, dark buttons, dark surfaces. **Zero pure black (`#000000`)**. |
| 🟣 | **Royal Violet** | `#7C3AED` | `124, 58, 237` | `hsl(262, 83%, 58%)` | Primary brand accent, CTA buttons, active state highlights, italic serif headlines. |
| 🪻 | **Deep Violet** | `#6D28D9` | `109, 40, 217` | `hsl(263, 69%, 50%)` | Button hover states, dark active rings, gradient terminations. |
| 🔮 | **Electric Flare** | `#9333EA` | `147, 51, 234` | `hsl(271, 81%, 56%)` | Slash gradient top edge, glow auras, highlight pulses. |
| 🌸 | **Lavender Mist** | `#F5EDFA` | `245, 237, 250` | `hsl(277, 59%, 95%)` | Eyebrow badges, icon badge containers, subtle tag backgrounds. |
| 🩶 | **Hairline Border** | `#E8DFF2` | `232, 223, 242` | `hsl(268, 38%, 91%)` | Card borders, subtle divider lines, table grid lines. |
| 🔘 | **Charcoal Violet** | `#5A5068` | `90, 80, 104` | `hsl(265, 13%, 36%)` | Body copy, secondary descriptions, metadata text. |
| ⚪ | **Muted Violet** | `#8C8299` | `140, 130, 153` | `hsl(266, 10%, 55%)` | Captions, subtle timestamps, placeholder text, borders on dark. |

### Channel & Utility Colors

| Channel | Color Name | Hex | Background | Border | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WhatsApp** | Emerald Mint | `#059669` | `#ECFDF5` | `#A7F3D0` | Official WhatsApp channel badges and buttons. |
| **Phone / Call** | Violet Lilac | `#7C3AED` | `#F5EDFA` | `#E8DFF2` | Direct telephone calling channels and badges. |
| **Live Pulse** | Active Green | `#10B981` | `#DCFCE7` | `#86EFAC` | "Available for new projects" status indicators. |
| **Error / Alert** | Crimson Red | `#EF4444` | `rgba(239, 68, 68, 0.1)` | `rgba(239, 68, 68, 0.4)` | Form validation errors and alerts. |

---

## 3. Typography & Font Hierarchy

SoWeBuild utilizes a sophisticated three-family typography hierarchy:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Inter (Sans-Serif)          ── Display Headlines & UI    │
│ 2. Instrument Serif (Italic)   ── Editorial Accent Phrases  │
│ 3. JetBrains Mono (Monospace)  ── Labels, Pills & Metadata  │
└─────────────────────────────────────────────────────────────┘
```

### Font Families

#### 1. Primary Sans-Serif: `Inter`
- **CSS Declaration**: `font-family: var(--font-sans), system-ui, -apple-system, sans-serif;`
- **Weights Used**: `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold), `800` (ExtraBold)
- **Role**: Main headlines, body copy, interactive buttons, form inputs, navigation items.
- **Letter Spacing**: `-0.03em` to `-0.04em` on large display headings; normal for body.

#### 2. Editorial Serif Accent: `Instrument Serif (Italic)`
- **CSS Declaration**: `font-family: var(--font-serif), "Instrument Serif", Georgia, serif;`
- **Weight & Style**: Always `400` (Regular) and strictly **Italic**.
- **Color**: Paired with Royal Violet (`#7C3AED`) or Deep Purple Ink (`#161124`).
- **Role**: Emphatic, human editorial contrast on the second line of headlines.
- **Rule**: Never use Instrument Serif in all-caps, never use it unitalicized, and never use it for multi-paragraph body text.

#### 3. Technical Monospace: `JetBrains Mono`
- **CSS Declaration**: `font-family: var(--font-mono), "JetBrains Mono", monospace;`
- **Weights Used**: `500` (Medium), `700` (Bold)
- **Role**: Eyebrow pills, category badges, technical metrics, timestamps, phone numbers, domain URLs.
- **Style Rule**: Typically set in uppercase with wide tracking (`letter-spacing: 0.08em` to `0.12em`).

---

### The 2-Line Headline Standard

All major section headings follow our signature **Two-Line Split Rule**:
- **Line 1**: The primary statement rendered in bold sans-serif (`Inter`, `#161124`).
- **Line 2**: The accented payoff phrase rendered in italic serif (`Instrument Serif`, `#7C3AED`).
- **Subtext**: No redundant explanatory paragraphs below the headline. The headline stands confidently on its own.

```html
<!-- Canonical Section Headline Pattern -->
<div class="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
  <div class="label mb-2.5">Eyebrow Category</div>
  <h2 class="heading-xl tracking-tight text-[#161124]">
    Primary bold statement.
    <br />
    <span class="font-serif italic font-normal text-[#7C3AED]">
      Accented payoff phrase.
    </span>
  </h2>
</div>
```

#### Production Examples:
- **Services**:  
  Line 1: `Everything your brand needs.`  
  Line 2: *`Built under one roof.`*
- **FAQ & Standards**:  
  Line 1: `Direct answers.`  
  Line 2: *`Zero agency fluff.`*
- **Leadership & Systems**:  
  Line 1: `Hands-on engineering.`  
  Line 2: *`Direct communication.`*
- **Work Showcase**:  
  Line 1: `Real builds.`  
  Line 2: *`Measured`* `results.`
- **Contact / Brief**:  
  Line 1: `Have a project in mind?`  
  Line 2: *`Let's build it`* `together.`
- **Vertical Solutions**:  
  Line 1: `Vertical frameworks.`  
  Line 2: *`Built for your exact sector.`*

---

### Type Scale Reference

| Style Token | Font Family | Size (Desktop) | Size (Mobile) | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | Inter | `4.25rem` (68px) | `2.5rem` (40px) | `1.0` | 800 | `-0.04em` |
| **Hero Serif** | Instrument Serif | `4.5rem` (72px) | `2.65rem` (42px) | `1.0` | 400 Italic | `-0.02em` |
| **Heading XL** | Inter | `3.25rem` (52px) | `2.0rem` (32px) | `1.15` | 800 / 700 | `-0.035em` |
| **Heading LG** | Inter | `2.25rem` (36px) | `1.65rem` (26px) | `1.25` | 700 | `-0.03em` |
| **Heading MD** | Inter | `1.5rem` (24px) | `1.25rem` (20px) | `1.35` | 700 | `-0.02em` |
| **Body Large** | Inter | `1.125rem` (18px) | `1.0rem` (16px) | `1.65` | 400 | `0` |
| **Body Base** | Inter | `0.9375rem` (15px) | `0.875rem` (14px) | `1.6` | 400 | `0` |
| **Eyebrow Pill** | JetBrains Mono | `0.6875rem` (11px) | `0.625rem` (10px) | `1.0` | 700 | `+0.12em` Uppercase |
| **Meta / Footnote**| JetBrains Mono | `0.75rem` (12px) | `0.6875rem` (11px) | `1.4` | 500 | `+0.04em` |

---

## 4. Logo & Geometry Specifications

The SoWeBuild logo consists of the custom geometric **56° Slash Glyph** and the clean grotesque wordmark.

### The 56° Slash Glyph
- **Angle**: Fixed at exactly **56°** from horizontal.
- **Gradient Fill**: Linear diagonal gradient from top-right to bottom-left:
  - `0%`: `#9333EA` (Electric Purple)
  - `50%`: `#7C3AED` (Royal Violet)
  - `100%`: `#6D28D9` (Deep Violet)
- **Glow / Shadow**: Radial drop aura with `blur: 32px` and color `rgba(124, 58, 237, 0.4)`.

```
SVG Polygon Vector Reference:
M (x + width * 0.65, y + height * 0.0333)
L (x + width * 0.95, y + height * 0.0333)
L (x + width * 0.35, y + height * 0.9667)
L (x + width * 0.05, y + height * 0.9667)
Z
```

### Logo Variations & Safe Zones

| Lockup | File Path | Background Requirement | Minimum Size |
| :--- | :--- | :--- | :--- |
| **Horizontal Light** | [`logos/sowebuild-logo-light.svg`](logos/sowebuild-logo-light.svg) | Warm Ivory (`#FAF8F5`) or Pure White (`#FFFFFF`) | Width: 120px |
| **Horizontal Dark** | [`logos/sowebuild-logo-dark.svg`](logos/sowebuild-logo-dark.svg) | Deep Purple Ink (`#161124`) or Dark Containers | Width: 120px |
| **Stacked Lockup** | [`logos/sowebuild-logo-stacked.svg`](logos/sowebuild-logo-stacked.svg) | Square or vertical social profile headers | Width: 80px |
| **Standalone Symbol** | [`logos/sowebuild-symbol.svg`](logos/sowebuild-symbol.svg) | Favicons, app icons, watermarks, stamps | Width: 24px |
| **Browser Favicon** | [`logos/sowebuild-favicon.ico`](logos/sowebuild-favicon.ico) | Multi-size ICO (48x48, 32x32, 16x16) | Native 16px |

### Clear Space Rule
Maintain clear spacing around all sides of the logo equal to at least the height of the lowercase **"e"** in the wordmark (or half the width of the standalone slash symbol). No graphic, text, or border may encroach into this safe zone.

---

## 5. UI Components & Layout Rules

### Surface Hierarchy
1. **Background**: Warm Ivory `#FAF8F5` creates the foundational canvas.
2. **Elevated Cards**: Pure White `#FFFFFF` with `border: 1px solid #E8DFF2` and `border-radius: 1.5rem` (24px) or `1rem` (16px).
3. **Card Shadows**: Ultra-soft multi-layer ambient shadow:
   ```css
   box-shadow: 0 1px 3px rgba(22, 17, 36, 0.04), 0 8px 24px -4px rgba(124, 58, 237, 0.06);
   ```
4. **Card Hover Effect**: Border shifts to Royal Violet `#7C3AED` with an elevated shadow transition over `300ms ease`.

### Button Styles
- **Primary Button (`.btn-primary`)**:
  - Background: Deep Purple Ink `#161124` (or Royal Violet `#7C3AED` depending on emphasis)
  - Color: White `#FFFFFF`
  - Border-radius: Fully rounded pill (`9999px`)
  - Padding: `0.75rem 1.5rem` (Desktop), `0.625rem 1.25rem` (Mobile)
  - Typography: `font-mono text-xs font-bold uppercase tracking-wider`
  - Hover: Shifts to Royal Violet `#7C3AED` (or Deep Violet `#6D28D9`) with a soft glow
- **Outline Button (`.btn-outline`)**:
  - Background: Pure White `#FFFFFF` (or transparent)
  - Border: `1px solid #E8DFF2`
  - Color: Deep Purple Ink `#161124`
  - Hover: Border `#7C3AED`, background `#FAF8F5`

### Icon Containers & Badges
- Never use standard pictorial emojis on UI buttons or cards.
- Always house icons inside custom rounded badge containers:
  - **Phone Badge**: `#F5EDFA` background, `#E8DFF2` border, `#7C3AED` stroke icon.
  - **WhatsApp Badge**: `#ECFDF5` background, `#A7F3D0` border, `#059669` official vector icon.

---

## 6. Official Contact & Media Data

To maintain unified identity across the web, always use the following canonical contact details:

```text
Studio Name:          SoWeBuild
Tagline:              Engineered from zero to production. So We Build.
Website:              https://sowebuild.in
Digital Store:        https://store.sowebuild.in
Asset Repository:     https://github.com/MonsterFlick/SoWeBuild-assets
Founder:              Om Thakur (https://omthakur.in)
Founder GitHub:       https://github.com/MonsterFlick

Calling Line:         +91 77568 98550  (tel:+917756898550)
WhatsApp Number:      +91 75886 66776  (https://api.whatsapp.com/send?phone=917588666776)
WhatsApp Username:    @sowebuild.in
Inquiries Email:      sowebuild.in@gmail.com

Instagram Handle:     @sowebuild.in    (https://instagram.com/sowebuild.in)
LinkedIn Organization: https://linkedin.com/company/sowebuild-in
Location:             Mumbai, Maharashtra, India (Global Remote Delivery)
```

---

## 7. Brand Don'ts (Strict Enforcement)

- ❌ **Do NOT stretch, skew, or deform** the logo or symbol.
- ❌ **Do NOT alter the 56° slash angle**.
- ❌ **Do NOT use pure black (`#000000`)**; always use Deep Purple Ink (`#161124`).
- ❌ **Do NOT use emojis as UI icons** on buttons or cards.
- ❌ **Do NOT use em dashes (`-`) or en dashes (`-`)** in copy.
- ❌ **Do NOT write "So We Build"** in general copy when referring to the company name; use **SoWeBuild** (CamelCase).
- ❌ **Do NOT create unreadable low-contrast combinations** (e.g. Royal Violet text on Deep Purple Ink).

---

© SoWeBuild Studio ([sowebuild.in](https://sowebuild.in)). All brand assets, trademarks, and guidelines reserved.
