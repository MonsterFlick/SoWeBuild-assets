# SoWeBuild — India + Global Posting Schedule, Format Map & Storage Lifecycle

> **Writing & Creating Posts:** Always use the installed marketing skills in `.agents/skills/` (`social`, `copywriting`, `copy-editing`, `ad-creative`, `product-marketing`) together with `BRAND-GUIDELINES.md` (colors, fonts, logos).  
> This file holds **visual asset rules**, **24h IST India + Global posting times**, **what content type goes when**, and **10-day render cleanup**.

---

## 0. Client Focus, Tone, Theme & Slide Rules (For All New Posts)
- **Primary Goal (Get Clients, Never Random Posts):** Every post must solve a real business-owner problem or show real proof that naturally leads to hiring SoWeBuild (**websites, custom software, mobile apps, AI & WhatsApp automation, SEO/AEO/GEO**).
- **Plain-English Clarity (Non-Tech Audience):** Write for clinic, store, and service business owners, not developers. Always use complete, clear sentences (`"4 seconds to load"` -> `"Your website takes 4 seconds to open"`), and replace tech terms (`XML sitemap`, `404`, `CTR`, `Schema`, `Core Web Vitals`) with plain words.
- **Slide 1 (3-Second Billboard Rule — Earn the Swipe):** Never put a 2-line paragraph wall on Slide 1. Use **3–5 bold headline words** + **1 instant visual** (`.billboard-stamp` + `.chip-row` + `.dm-cta-bar` for hiring; `.stat-trio`, `.bento-showcase`, or `.shot-card` for services/proof). Keep full explanations for Slide 2+ and `caption.md`.
- **Slide Text Cap:** Keep every slide under **12–15 words** of body copy so viewers immediately see what SoWeBuild does (`websites, custom software, apps, AI/WhatsApp automation`) or that you are **hiring**.
- **Final Slide (Mandatory CTA):** Always end on a Deep Aubergine (`#140E24`) CTA slide tailored to the post topic (do not repeat the exact same boilerplate line every time) with flat, non-clickable contact info (**`sowebuild.in`** and **`+91 75886 66776`**).
- **Consistent Brand Theme:** Always use `social/templates/carousel.html` (`#FAF8F5` Warm Alabaster, `#140E24` Deep Aubergine Ink, `#7C3AED` Royal Violet, `Plus Jakarta Sans` + `Instrument Serif Italic` + `JetBrains Mono` — defined in `BRAND-GUIDELINES.md`).
- **Headline Line-Length:** Keep `hMain` (`<= 22` chars) and `hAccent` on 1 clean line each (zero orphan words).
- **Zero Emojis on Visuals (Captions Use Clean Emojis):** Keep rendered slides, templates, and videos **emoji-free** (use crisp SVG icons on slides). In **`caption.md`**, use purposeful emojis + structured spacing so captions scan fast and never look like a dry wall of text.
- **Vector Icons:** Use crisp Lucide-style SVG icons inside `<span class="icon-well"><span data-icon="zap"></span></span>` (`zap`, `shield-check`, `smartphone`, `trending-up`, `search`, `message-circle`, `clock`, `check-circle`, `alert-triangle`, `code`, `sparkles`, `globe`, `qr-code`, `layers`).
- **Real Images & Screenshots:** Use `.shot-card` with `assets/<filename>` whenever showing real UI, speed tests, or client work.
- **Ask When Missing:** If an upcoming post needs a screenshot, photo, or logo that is not present in `assets/`, **ask the user for it before rendering**. `npm run social:render` automatically blocks rendering and lists any missing `assets/` files.

---

## 0.5 Viral Hooks, Retention & Meta Tags

### Scroll-Stopping Hook Formulas (Slide 1)
Every Slide 1 must use a complete, plain-English sentence that hits a real business-owner problem or proof:
- **Pain + Loss:** `"Your website takes 4 seconds to open. Half your buyers leave."`
- **Real Receipt:** `"We tested our website on 4G mobile. Here is the 100/100 score."`
- **Manual-Work Fix:** `"Still sending PDF menus on WhatsApp? Here is the 30-second fix."`
- **Contrarian Truth:** `"Unpopular opinion: cheap templates cost you."`
- **Buyer POV:** `"Open your own website on 4G mobile. Watch what happens."`

### Hold the Reader (Slide 2 to Final Slide)
- **Slide 2 Backup Hook:** Instagram re-serves unswiped carousels starting on Slide 2, so Slide 2 must hook on its own with the real cost or proof.
- **One Idea Per Slide:** Never cram 2 paragraphs onto one slide; pair short copy with a visual comparison card, real screenshot, or SVG icon well so readers swipe all the way to the CTA.
- **DM Share Trigger:** Close captions with a specific share prompt (`"Send this to a clinic, store, or studio owner..."`) to drive **Sends per Reach** (the #1 non-follower discovery signal).

### Meta Keywords, Caption Format & Hashtags (Instagram + Facebook)
- **Structured 5-Part Caption Format (Never Empty or Dry):**
  1. **Hook Line (1 relevant emoji):** Complete plain-English problem/proof + buyer keyword (`business website`, `real estate website`, `D2C store`, `clinic website`).
  2. **Context (2–3 short lines):** Why it matters for buyers on 4G mobile or desktop.
  3. **3 Scannable Bullet Highlights (1 emoji each):** Concrete features or outcomes (`⚡`, `📱`, `💬`, `🔍`, `🛒`, `🏥`).
  4. **Share / Save Trigger:** Specific prompt (`📲 Send this to a...`) to drive **Sends per Reach**.
  5. **Clean CTA + Hashtags:**
     - `🌐 Website: sowebuild.in`
     - `💬 WhatsApp: +91 75886 66776`
     - Hashtags: **website/software tags** (`#website`, `#businesswebsite`, `#webdesign`, `#customsoftware`, `#sowebuild`) **+** niche tags from [`social/HASHTAG-BANK.md`](HASHTAG-BANK.md) **+** discovery tags (`#smallbusiness`, `#startup`, `#viral`, `#fyp`).
- **Mix Beyond the Bank:** `HASHTAG-BANK.md` is a starting pool — feel free to add city, industry, and high-intent tags (`#smallbusinessindia`, `#realestateindia`, `#salonindia`, `#localbusiness`) tailored to each post.

---

## 1. India + Global Master Schedule (24-Hour IST) & What Goes When

Synthesized for an India-based account (`~60%` India / `~40%` UAE, UK, EU, US, SG).  
**Golden Overlap Window:** `19:00 – 20:30` IST (peaking `19:30 – 20:00` IST).  
**Blackout Window:** Never publish between `01:00` and `05:00` IST.

| Day | Priority Tier | Primary Slot (24h IST) | Backup / Test Slot | Best Content Format | What to Upload (Angle & Goal) | Stories Layer (24h IST) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Monday** | **High** | **`19:00`** | `18:00` | **Educational / Narrative Carousel** (`4:5`, `8–10` slides + audio) | Actionable framework, checklist, or week-ahead breakdown built for **saves** & re-serves | `3–5` frames at `12:00 – 14:00` (poll + tease evening Carousel) |
| **Tuesday** | **Highest** | **`19:30`** | `10:45` or `15:30` | **Flagship Discovery Reel** (`30–60s` or `90–120s`, AI translation on) | High-retention how-to, myth-buster, or opinion piece for **3s hold & DM sends** | `4–5` frames (`10:30` tea-break poll + evening Reel share + Q&A) |
| **Wednesday** | **Highest** | **`12:30`** *(India+APAC/EU)* or **`19:30`** *(India+US/UK)* | — | **Shareable Reel** OR **Co-Authored Collab Carousel** | Midweek high-stakes insight, data breakdown, or Collab post to reach new graphs | `4–6` frames (`12:30` lunch check-in + Broadcast Channel drop) |
| **Thursday** | **Highest** | **`20:00`** | `08:30 – 09:00` *(India/APAC test)* | **High-Retention Reel** (`30–60s` demo or case study) | Fast product demo, case study, or transformation; **strongest cross-market overlap** | `3–5` frames at `16:00 – 18:00` (BTS + poll) + `1` Trial Reel |
| **Friday** | **Low–Moderate** | **`18:30`** | `21:00` *(US-E morning)* | **Static Promo / Direct Offer** OR Light Reel (or skip) | Product showcase, founder POV, client win, or **direct offer** (converts well on Fri in India) | `2–4` frames at `11:00 – 14:00` + direct link sticker |
| **Saturday** | **Lowest** | **`20:30 – 21:00`** *(Optional)* | — | **Entertainment / Meme Reel** or Static (best **batch/film day**) | Low-stakes cultural commentary, BTS, or Trial Reel; **B2B/SaaS can skip Sat feed** | `2–3` casual frames (`11:00` + evening sticker) |
| **Sunday** | **Moderate–High** | **`20:30 – 21:00`** | `19:30` | **Deep-Value Carousel** (`8–12` slides) OR Thought-Leadership Reel | Reflective breakdown, founder story, or "save for Monday" playbook | `3–5` frames at `18:00 – 20:00` (AMA / Q&A sticker) |

### Cadence & B2B / Tech Adjustments
- **Recommended Cadence (`5` posts/week):** Mon (`19:00` Carousel), Tue (`19:30` Reel), Wed (`12:30` or `19:30` Reel/Collab), Thu (`20:00` Reel), Sun (`20:30` Deep Carousel) + `2–5` daily Stories.
- **B2B / SaaS / Tech Tilt (SoWeBuild):** Emphasize **Tue–Thu** (`12:00 – 14:30` for India lunch + EU workday, and `20:00 – 21:30` for US East morning); use **Friday (`18:30`)** for direct offers (`up-pharmacy-ad`, `business-website-ad`), and skip Saturday feed drops (Stories only).
- **Trial Reels (`2–3`/week):** Schedule at **`21:30` IST** (US East midday) or **`12:30` IST** (APAC/UK) to test hooks safely on non-followers.
- **Carousels + Audio:** Attach subtle trending audio (default: **"Luminary" by Joel Sunny** for Reels and showcase posts) on Instagram upload so carousels also enter the Reels tab; make **Slide 2** a backup hook (Instagram re-serves unswiped carousels starting on Slide 2).
- **Hashtags & Replies:** Include website/software + niche + discovery tags (`HASHTAG-BANK.md`). Reply to comments within `30 – 60` minutes after posting (`+21%` engagement).
- **DST Shifts:** In March (Western DST start), US/UK land 1h later automatically; in November (DST end), nudge US-targeted slots `30 min` later (`19:30 -> 20:00` IST).

---

## 2. SQLite Tracker (`social/social.db`) & 10-Day Auto-Cleanup

All post schedules, publish timestamps, metrics, and 10-day render cleanups are stored in **`social/social.db`** (SQLite via Node's built-in `node:sqlite`):
- **Source of truth:** `social/posts/<slug>/post.json` and `caption.md` stay committed in Git.
- **Ignored renders:** `social/posts/<slug>/render/*.png` is gitignored to keep the repo lightweight.
- **Check full queue:** `npm run social:status`
- **Check due / overdue today:** `npm run social:due`
- **Find next open India+Global slot:** `npm run social:next-slot` (or pass `carousel`, `reel`, `offer`)
- **Render PNGs:** `npm run social:render <slug>`
- **Mark as published:** `npm run social:mark-posted <slug> [url]`
- **Log performance metrics:** `npm run social:log-metrics <slug> reach=1200 sends=18 saves=24 likes=60`
- **View top posts by Sends/Saves:** `npm run social:top`
- **Auto-cleanup (`>= 10` days after `postedAt`):** `npm run social:cleanup`
