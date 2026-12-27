# SoWeBuild Assets — Fresh PC Setup & Skills Bootstrap

> Run this checklist whenever setting up this repository on a new PC or agent environment.

---

## 1. Install Project Dependencies

```bash
npm install
```

Installs `puppeteer-core` and `opentype.js` required for rendering social posts, brand assets, books, and agency PDFs.

---

## 2. Install Required Agent Skills (If Not Present)

Check if `.agents/skills/social/SKILL.md` exists. If it is missing, install the marketing skills pack:

```bash
npx skills add coreyhaines31/marketingskills -y
```

### PowerShell Check-and-Install (Windows)

```powershell
if (-not (Test-Path ".agents\skills\social\SKILL.md")) {
  npx skills add coreyhaines31/marketingskills -y
}
```

### Optional: Video / Reels Skill (If Rendering `reels/`)

```powershell
npx skills add https://github.com/heygen-com/hyperframes --skill hyperframes-cli -y
```

---

## 3. System Requirements

- **Node.js** (`v18+`)
- **Google Chrome** installed at `C:\Program Files\Google\Chrome\Application\chrome.exe` (used by `scripts/social-manager.cjs`, `scripts/build-social.cjs`, `scripts/build-book.cjs`, and `pdf-templates/scripts/build-pdf.cjs`).
- **FFmpeg / FFprobe** (only needed if rendering MP4 reels under `reels/`).

---

## 4. Verify & Run Social Workflow

```bash
# Check scheduled posts, due-today items, and 10-day cleanup status
npm run social:status

# Render PNGs for all scheduled posts (or pass a single slug)
npm run social:render

# Mark a post as published
npm run social:mark-posted <slug> [postUrl]

# Clean rendered PNGs >= 10 days after posting (keeps post.json & caption.md)
npm run social:cleanup
```

---

## 5. Key Reference Files

- **Brand & Visual System:** `BRAND-GUIDELINES.md`
- **Posting Times & 10-Day Cleanup Rules:** `social/RULES.md`
- **Master Posting Schedule:** `social/SCHEDULE.md`
- **Social Profile Bios:** `social/BIOS.md`
- **Installed Writing & Strategy Skills:** `.agents/skills/` (`social`, `copywriting`, `copy-editing`, `ad-creative`, `product-marketing`, `ai-seo`, `seo-audit`)
