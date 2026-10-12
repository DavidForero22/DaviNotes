# Icons and social image guide

The site needs one small icon family and one social preview image. All of them are
**generated from three SVG masters** in `assets-src/`, so the only thing to design is:

| Master (you design it) | Canvas | Rules |
|---|---|---|
| `assets-src/icon.svg` | square, `viewBox="0 0 512 512"` | Main icon. Keep it simple: it must stay recognizable at 16 px. May have rounded corners and transparency. |
| `assets-src/icon-maskable.svg` | square, `viewBox="0 0 512 512"` | Same artwork, but **full-bleed background** (no rounded corners, no transparency) with the important part inside the central 80% (the "safe zone"), because Android/iOS crop it into circles, squircles, etc. |
| `assets-src/og-image.svg` | `viewBox="0 0 1200 630"` | Preview shown when a link is shared (WhatsApp, X, LinkedIn, Discord...). Large text, high contrast, nothing important near the edges. |

> The three files that exist now are **placeholders** (a "D" monogram in the site's
> violet-to-teal gradient, own work). Replace them with the final design.

After editing a master, regenerate everything with:

```bash
npm run generate:icons
```

## Files generated into `public/`

| File | Format | Size (px) | Used for | Generated from | Linked in |
|---|---|---|---|---|---|
| `favicon.ico` | ICO (contains 3 PNG images) | 16×16, 32×32, 48×48 | Legacy browsers, tabs, bookmarks, and the default `/favicon.ico` request many crawlers make. The 48×48 image satisfies Google's "multiple of 48" recommendation | `icon.svg` | `<link rel="icon" href="/favicon.ico" sizes="48x48">` |
| `favicon.svg` | SVG | Scalable (square) | Modern browsers: sharp at any size, also accepted by Google Search | `icon.svg` | `<link rel="icon" href="/favicon.svg" type="image/svg+xml">` |
| `apple-touch-icon.png` | PNG, **opaque** (no transparency) | 180×180 | iPhone/iPad "Add to Home Screen" | `icon-maskable.svg` | `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` |
| `icon-192.png` | PNG | 192×192 | Android / PWA manifest icon | `icon.svg` | `site.webmanifest` |
| `icon-512.png` | PNG | 512×512 | Manifest icon, splash screens, store/install dialogs | `icon.svg` | `site.webmanifest` |
| `icon-maskable-512.png` | PNG, **opaque** | 512×512 | Android adaptive ("maskable") icon | `icon-maskable.svg` | `site.webmanifest` (`"purpose": "maskable"`) |
| `og-image.png` | PNG (or JPG), under 8 MB | **1200×630** (1.91:1) | `og:image` / X card (`summary_large_image`) when sharing any page | `og-image.svg` | `<meta property="og:image">` in `SeoHead.astro` |
| `site.webmanifest` | JSON | — | Declares name, colors and the three manifest icons above | written by hand | `<link rel="manifest" href="/site.webmanifest">` |

All `<link>`/`<meta>` tags are emitted by [`src/components/SeoHead.astro`](../src/components/SeoHead.astro),
together with `theme-color` (`#13151a`). The file names above are referenced from there and
from `site.webmanifest`: if you rename one, update both.

## Design checklist

- [ ] Recognizable at **16×16** (check `favicon.ico` zoomed in). If the logo has fine detail, draw a simplified variant for the master.
- [ ] Square canvas, artwork centered; the master `icon.svg` has the same aspect ratio 1:1 (Google requires it).
- [ ] Good contrast on both light and dark browser tabs (avoid pure-white or pure-black artwork without an outline/background).
- [ ] **Maskable:** all important artwork inside the central 80% circle; background fills the full square.
- [ ] **Apple touch icon:** no transparency (iOS fills it with black), no rounded corners (iOS rounds it).
- [ ] **Open Graph image:** readable when scaled down to ~300 px wide; no third-party logos unless they are documented in [`ASSETS.md`](../ASSETS.md).
- [ ] Use **own artwork** (or properly licensed) and register it in `ASSETS.md`.

## Formats deliberately not included

| Not included | Why |
|---|---|
| Many PNG sizes (57, 60, 72, 76, 114, 120, 144, 152...) | Obsolete: browsers pick `apple-touch-icon.png` (180) and the manifest icons and scale them. |
| `safari-pinned-tab.svg` | Deprecated since Safari 12+ (it now uses the normal favicon). |
| `browserconfig.xml` / `mstile-*.png` | Only for legacy Windows tiles (IE11 / old Edge). |
| `android-chrome-*.png` | Old naming; `icon-192.png` and `icon-512.png` cover it. |

## How to verify

1. `npm run build && npm run preview`, then open `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`, `/site.webmanifest` and `/og-image.png` — all must return 200.
2. Browser DevTools → *Application → Manifest*: the three icons must load without warnings, and "maskable" can be previewed there.
3. After deploying, test the preview with a link sharing debugger (Facebook Sharing Debugger, LinkedIn Post Inspector) and, for Google, check *Search Console → URL inspection*.
4. Social platforms cache images by URL: if you change `og-image.png`, give it a new file name (for example `og-image-v2.png`, updating `SeoHead.astro`) and reprocess the link in the debugger.
5. Google can take days or weeks to show a new favicon in search results.
