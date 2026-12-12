# SoWeBuild — Social Posting Schedule & Lifecycle

> Auto-generated from `social/posts/*/post.json` via `npm run social:schedule`.
> Rendered images are stored in `social/posts/<slug>/render/` (gitignored) and automatically cleaned **10 days after posting** via `npm run social:cleanup`. Recreate any post anytime with `npm run social:render <slug>`.

## Queue & History

| Date | Day | Time (24h IST) | Platform | Format | Post Folder | Framework | Status | Rendered |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-09 | Wednesday | `18:00` | instagram, linkedin | carousel-4x5 | `social/posts/why-website/` | Problem-Proof | **scheduled** | 6 file(s) |
| 2026-12-10 | Thursday | `09:00` | instagram, linkedin | carousel-4x5 | `social/posts/what-is-seo/` | Problem-Proof | **scheduled** | 6 file(s) |
| 2026-12-12 | Saturday | `21:00` | instagram, linkedin | carousel-4x5 | `social/posts/google-search-console/` | Value-Stack | **scheduled** | 6 file(s) |
| 2026-12-13 | Sunday | `21:00` | instagram, linkedin | carousel-4x5 | `social/posts/pagespeed-100/` | Problem-Proof | **scheduled** | 6 file(s) |
| 2026-12-14 | Monday | `19:00` | instagram, linkedin | carousel-4x5 | `social/posts/what-is-aeo/` | Problem-Proof | **scheduled** | 6 file(s) |
| 2026-12-15 | Tuesday | `19:00` | instagram, linkedin | carousel-4x5 | `social/posts/google-review-qr/` | Demo Walkthrough | **scheduled** | 4 file(s) |
| 2026-12-16 | Wednesday | `12:00` | instagram, linkedin | carousel-4x5 | `social/posts/what-is-geo/` | Problem-Proof | **scheduled** | 6 file(s) |
| 2026-12-17 | Thursday | `09:00` | instagram, facebook | meta-ad-pack | `social/posts/up-pharmacy-ad/` | Direct Offer | **scheduled** | 4 file(s) |
| 2026-12-21 | Monday | `19:00` | instagram, linkedin | carousel-4x5 | `social/posts/5-booking-leaks/` | Hack List | **scheduled** | 6 file(s) |
| 2026-12-22 | Tuesday | `19:00` | linkedin, reddit, x, instagram | static-ad-pack | `social/posts/business-website-ad/` | Direct Offer | **scheduled** | 3 file(s) |
| 2026-12-23 | Wednesday | `12:00` | instagram, linkedin | carousel-4x5 | `social/posts/stop-paying-agencies/` | Rant Callout | **scheduled** | 5 file(s) |
| 2026-12-24 | Thursday | `09:00` | instagram, linkedin | carousel-4x5 | `social/posts/whatsapp-automation-leads/` | Problem-Proof | **scheduled** | 5 file(s) |

## Quick Commands

- `npm run social:status` — Check what is due today, upcoming, or ready for 10-day cleanup
- `npm run social:render [slug]` — Render PNGs for all scheduled posts or one specific post
- `npm run social:mark-posted <slug> [postUrl]` — Mark a post as published and timestamp it
- `npm run social:cleanup` — Delete `render/` PNGs for posts published >= 10 days ago (keeps `post.json` & `caption.md` to recreate anytime)
