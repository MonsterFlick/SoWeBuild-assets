# SoWeBuild — Website Video Recording & Showcase Rules

> Canonical guide for recording zero-lag Desktop & Mobile website walkthrough videos and turning them into Instagram/Facebook Reels and Carousels.

---

## 1. Recording Method (Priority Order)

### Option A — Use the `/auto` Endpoint (Preferred)
If the website implements `/auto` (e.g., `https://nonudes.vercel.app/auto`, `https://real-estate-eta-wine-39.vercel.app/auto`):
1. Pre-warm Chrome's HTTP cache on the site first so fonts, images, and videos load instantaneously.
2. Clear `localStorage` and `sessionStorage` if the site has an entry/age gate so `/auto` captures the gate + auto-click cleanly.
3. Open `<url>/auto` and record from `t = 0` (capturing the loading animation, popup dismissal, and `/auto`'s Lenis section-by-section scroll with `1000ms` pauses at every section) until `scrollY` reaches the bottom and holds for `1.5s`.

### Option B — Automated Section-Hold Scroll (For Sites Without `/auto`)
If a site does **not** have a `/auto` route:
1. Capture the loading animation (`~3.5s`) at `scrollY = 0`.
2. Auto-detect major sections (`section, main > div, footer`) or evenly spaced waypoints (`~800px` apart).
3. Scroll smoothly (`easeInOutCubic`, `1.6s`) to each section and **pause `1.0s` (`1000ms`)** at every section before moving to the next.
   - *Never* use fast middle-accelerating continuous scrolls (`easeInOutSine` over 10s) — viewers must be able to read each section comfortably.

---

## 2. Standard Resolutions & Formats
- **Desktop Recording (`16:9`):** `1920×1080` (`deviceScaleFactor: 1`), `60fps` H.264 (`libx264`, `yuv420p`, `crf 16`, `+faststart`).
- **Mobile Recording:** `390×844` (`deviceScaleFactor: 2` -> `780×1688`), `isMobile: true`, `hasTouch: true`, `60fps` H.264.

---

## 3. Social Post Deliverables (3 Posts Per Site)
1. **Carousel (`4:5`, `1080×1350`):**
   - **Slide 1 (PNG):** Dual **Phone + PC** top-hero preview (`scrollY = 0`) + 3-Second Billboard hook.
   - **Slide 2 (MP4 Video, `4:5` `1080×1350`):** Desktop walkthrough video inside a clean browser frame (no URL shown).
   - **Slide 3 (MP4 Video, `4:5` `1080×1350`):** Mobile walkthrough video inside a rounded phone bezel.
   - **Slide 4 (PNG):** Dark Aubergine CTA (`sowebuild.in` · `+91 75886 66776`).
2. **Phone Preview Reel (`9:16`, `1080×1920`, `60fps` MP4):**
   - Warm Alabaster `#FAF8F5` backdrop, bold hook, centered phone bezel with **top-layer rounded mask overlay** (`phone-overlay.png` so video corners never poke out), and bottom CTA bar.
3. **PC View Reel (`9:16`, `1080×1920`, `60fps` MP4):**
   - Warm Alabaster `#FAF8F5` backdrop, bold hook, sleek browser window with **project title only (never show the raw URL)**, 3 feature pills, and bottom CTA bar.

---

## 5. Permanent Repo Scripts (Reproducible Across Any New Chat)
All video recording and template rendering scripts live permanently in `scripts/` and `package.json` so any future chat produces the exact same `carousel.html`-matched output:
- **Record `/auto` site (Desktop + Mobile, 1.0x CDP screencast):** `npm run video:record-auto <siteKey>` (`scripts/record-auto.cjs`)
- **Render `4:5` Carousel Video Slides (`slide-02.mp4` PC + `slide-03.mp4` Phone, 60fps, `CRF 13`, top-layer masks):**
  `npm run video:carousel -- "<barLabel>" "<pcHook1>" "<pcHook2>" "<phoneHook1>" "<phoneHook2>" "<pcMp4>" "<phoneMp4>" "<outDir>"`
- **Render `9:16` Showcase Reels (`*-phone-reel.mp4` + `*-pc-reel.mp4`, 60fps, `CRF 13`, `carousel.html` visual parity):**
  `npm run video:reels -- "<eyebrow>" "<hook1>" "<hook2>" "<barLabel>" "<phoneMp4>" "<pcMp4>" "<outDir>" "<slugPrefix>"`
- **Reel Music:** Attach **"Luminary" by Joel Sunny** from Instagram/Meta Audio on upload (or pass an `.mp3`/`.wav` to mux if provided locally).
