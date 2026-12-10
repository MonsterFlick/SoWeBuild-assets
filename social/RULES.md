# SoWeBuild — Posting Times, Distribution & Storage Lifecycle

> **Writing & Creating Posts:** Always use the installed marketing skills in `.agents/skills/` (`social`, `copywriting`, `copy-editing`, `ad-creative`, `product-marketing`) together with `BRAND-GUIDELINES.md` (colors, fonts, logos).  
> This file only holds **when to post**, **distribution habits**, and **10-day render cleanup**.

---

## 1. 24-Hour Posting Schedule (IST)

| Day | Best Slots (24h IST) | Priority Tier |
| :--- | :--- | :--- |
| **Thursday** | **09:00**, `08:00`, `07:00` | Highest (`09:00` is #1 slot of the week) |
| **Wednesday** | **12:00**, **18:00**, `08:00` | Highest |
| **Tuesday** | **19:00**, `15:00`, `17:00` | High |
| **Monday** | **19:00**, `18:00`, `20:00` | Moderate |
| **Sunday** | **21:00**, `22:00`, `20:00` | Moderate |
| **Friday / Saturday** | Avoid main feed drops | Low (use Stories only) |

### Distribution Habits
- **Blackout window:** Avoid publishing between `01:00` and `05:00` IST on any day.
- **Carousels + Audio:** Attach subtle trending audio on Instagram upload so carousels also distribute in the Reels feed.
- **Hashtag cap:** Maximum `5` targeted topic tags on Instagram.
- **First-hour replies:** Reply to comments within `30` to `60` minutes of posting.

---

## 2. Storage & 10-Day Auto-Cleanup

- **Source of truth:** `social/posts/<slug>/post.json` and `caption.md` stay committed in Git.
- **Ignored renders:** `social/posts/<slug>/render/*.png` is gitignored to keep the repo lightweight.
- **Render PNGs:**
  ```bash
  npm run social:render <slug>
  ```
- **Check queue & update `social/SCHEDULE.md`:**
  ```bash
  npm run social:status
  ```
- **Mark as published:**
  ```bash
  npm run social:mark-posted <slug> [url]
  ```
- **Auto-cleanup (`>= 10` days after `postedAt`):**
  ```bash
  npm run social:cleanup
  ```
