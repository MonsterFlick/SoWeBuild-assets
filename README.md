# SoWeBuild Brand Assets & Media Kit

Official repository for high-resolution logos, vector lockups, social media kits, avatars, banners, and motion graphics for [SoWeBuild](https://sowebuild.in).

> 📘 **Brand Guidelines & Design System**: Read the complete [BRAND-GUIDELINES.md](BRAND-GUIDELINES.md) for full font specifications, the 2-line headline standard, color palette rules, and UI component standards.

---

## 🎨 Color Tokens (Ivory Violet)

| Token Name | Hex | OKLCH | RGB | Role |
| :--- | :--- | :--- | :--- | :--- |
| **Warm Ivory** | `#FAF8F5` | `oklch(0.98 0.008 80)` | `250, 248, 245` | Canvas background |
| **Deep Purple Ink** | `#161124` | `oklch(0.18 0.04 300)` | `22, 17, 36` | Headings, bold text, dark surface (Zero pure black) |
| **Royal Violet** | `#7C3AED` | `oklch(0.58 0.24 290)` | `124, 58, 237` | Primary studio accent, brand glyphs, CTA |
| **Accent Hover** | `#6D28D9` | `oklch(0.51 0.23 290)` | `109, 40, 217` | Hover states, active rings |
| **Hairline Border**| `#E8DFF2` | `oklch(0.91 0.02 310)` | `232, 223, 242` | Frame borders, divider strokes |
| **Pure Surface** | `#FFFFFF` | `oklch(1.0 0 0)` | `255, 255, 255` | Card surfaces, modals |

---

## 📂 Directory Structure

```
SoWeBuild-assets/
├── BRAND-GUIDELINES.md # Full design system, fonts, colors & component rules
├── logos/              # Official SVG & PNG wordmarks, symbols, and stacked lockups
├── avatars/            # 4K UHD profile pictures, circular crops, and glow marks
├── banners/            # High-res social covers (LinkedIn, Twitter/X)
├── motion/             # 1080p 60fps lossless animated video (MP4) and GIF loop
└── scripts/            # Node.js Canvas generation scripts for 4K media kit
```

---

## 🏛️ Logos & Marks (`/logos`)

| Preview | Asset | Format | Dimensions | Usage |
| :---: | :--- | :---: | :---: | :--- |
| <img src="logos/sowebuild-logo-light.svg" width="180" /> | [sowebuild-logo-light.svg](logos/sowebuild-logo-light.svg) | SVG | Vector | Primary horizontal lockup for light/ivory backgrounds |
| <img src="logos/sowebuild-logo-light.png" width="180" /> | [sowebuild-logo-light.png](logos/sowebuild-logo-light.png) | PNG | 3840×1080 | 4K raster lockup for presentations & documents |
| <img src="logos/sowebuild-logo-dark.svg" width="180" /> | [sowebuild-logo-dark.svg](logos/sowebuild-logo-dark.svg) | SVG | Vector | Horizontal lockup for dark surfaces |
| <img src="logos/sowebuild-logo-dark.png" width="180" /> | [sowebuild-logo-dark.png](logos/sowebuild-logo-dark.png) | PNG | 3840×1080 | 4K raster dark lockup |
| <img src="logos/sowebuild-logo-stacked.svg" width="120" /> | [sowebuild-logo-stacked.svg](logos/sowebuild-logo-stacked.svg) | SVG | Vector | Centered stacked lockup |
| <img src="logos/sowebuild-symbol.svg" width="60" /> | [sowebuild-symbol.svg](logos/sowebuild-symbol.svg) | SVG | Vector | Standalone 56° slash glyph |
| <img src="logos/sowebuild-symbol.png" width="60" /> | [sowebuild-symbol.png](logos/sowebuild-symbol.png) | PNG | 2160×2160 | 4K standalone glyph raster |
| <img src="logos/sowebuild-symbol-glow.svg" width="60" /> | [sowebuild-symbol-glow.svg](logos/sowebuild-symbol-glow.svg) | SVG | Vector | Glyph with radial violet drop shadow |
| [sowebuild-icon.svg](logos/sowebuild-icon.svg) | SVG | Vector | Scalable vector favicon for browser tabs |
| [sowebuild-icon.png](logos/sowebuild-icon.png) | PNG | 32×32 | Standard raster web favicon |
| [sowebuild-favicon.ico](logos/sowebuild-favicon.ico) | ICO | Multi (48/32/16) | Native Windows/Browser favicon ICO |

---

## 👤 Profile Pictures & Avatars (`/avatars`)

All avatar masters are generated at **2160×2160 UHD (4K)** to guarantee crystal clarity on Retina and high-DPI displays.

| Asset | Format | Resolution | Description |
| :--- | :---: | :---: | :--- |
| [sowebuild-avatar-glow.png](avatars/sowebuild-avatar-glow.png) | PNG | 2160×2160 | Universal 4K avatar master on Warm Ivory with soft violet aura |
| [sowebuild-avatar-glow.svg](avatars/sowebuild-avatar-glow.svg) | SVG | 1080×1080 | Scalable vector avatar master |
| [sowebuild-instagram-pfp.png](avatars/sowebuild-instagram-pfp.png) | PNG | 2160×2160 | Optimized circular crop profile avatar |
| [sowebuild-instagram-pfp-ring.png](avatars/sowebuild-instagram-pfp-ring.png) | PNG | 2160×2160 | Profile avatar with royal violet outer ring |
| [sowebuild-avatar-stacked.png](avatars/sowebuild-avatar-stacked.png) | PNG | 2160×2160 | Full lockup avatar with "SoWeBuild" wordmark |
| [sowebuild-avatar-minimal.png](avatars/sowebuild-avatar-minimal.png) | PNG | 2160×2160 | Clean unbordered slash mark |
| [sowebuild-avatar-transparent.png](avatars/sowebuild-avatar-transparent.png) | PNG | 2160×2160 | Transparent background PNG |
| [sowebuild-avatar-white.png](avatars/sowebuild-avatar-white.png) | PNG | 2160×2160 | Pure white background avatar |

---

## 🖼️ Social Banners & Open Graph (`/banners`)

| Asset | Format | Dimensions | Platform |
| :--- | :---: | :---: | :--- |
| [sowebuild-og-image.png](banners/sowebuild-og-image.png) | PNG | 1200×630 (1.91:1) | Website Open Graph & Twitter summary large image card |
| [sowebuild-banner-linkedin.png](banners/sowebuild-banner-linkedin.png) | PNG | 3168×792 (4:1) | LinkedIn Company Page cover header |
| [sowebuild-banner-twitter.png](banners/sowebuild-banner-twitter.png) | PNG | 3000×1000 (3:1) | Twitter / X header banner |

---

## 🎬 Motion & Video (`/motion`)

| Asset | Format | Resolution / FPS | Description |
| :--- | :---: | :---: | :--- |
| [sowebuild-animated.mp4](motion/sowebuild-animated.mp4) | MP4 | 1920×1080 @ 60 FPS | Lossless H.264 smooth flare reveal loop |
| [sowebuild-animated.gif](motion/sowebuild-animated.gif) | GIF | 1200×675 @ 25 FPS | Optimized looping GIF for GitHub and embeds |

---

## 📜 Brand Usage Rules

1. **Clear Space**: Always maintain a clear margin around the logo equal to at least half the width of the slash symbol.
2. **Contrast**: Only display the light lockup on Warm Ivory (`#FAF8F5`) or pure white (`#FFFFFF`). Use the dark lockup on deep ink (`#161124`) or dark surfaces.
3. **Integrity**: Do not stretch, skew, rotate off the 56° angle, recolor with unauthorized colors, or apply harsh unfeathered drop shadows.

---

© SoWeBuild ([sowebuild.in](https://sowebuild.in)). All brand assets reserved.

