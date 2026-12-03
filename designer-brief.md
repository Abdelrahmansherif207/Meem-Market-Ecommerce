# Rawd Al-Aseel — Campaign Image & Video Brief

**For:** Graphic designer
**Scope:** Homepage hero, wide banners, homepage coupons, category tiles, and the banner / slider / promotion detail pages that reuse the same uploads. Product images and the approved logo are out of scope.
**Based on:** storefront code on branch `fix/raowdalaseel-cart-badge-and-banner`, commit `0cf7b0c`, checked 3 December 2026. Screen sizes are CSS pixels; upload sizes are real pixels.
**Rule:** the site currently serves the file you upload as-is. It does not resize, re-encode or create smaller variants. Export size and file weight matter.

---

## 1. What to deliver

| Asset | Desktop upload | Mobile upload | Ratio (desktop / mobile) | Format | Max file size |
|---|---|---|---|---|---|
| **Hero image** | **2880 × 1309** standard<br>**2880 × 1108** compact<br>**2880 × 1600** tall | **1080 × 1920** | 2.2 : 1 / 2.6 : 1 / 1.8 : 1<br>mobile 9 : 16 | WebP | 500 KB desktop<br>300 KB mobile |
| **Hero video** | **1920 × 872** standard<br>**1920 × 738** compact<br>**1920 × 1066** tall | **1080 × 1920** | same as image<br>mobile 9 : 16 | MP4, H.264 | 6 MB desktop<br>3 MB mobile |
| **Hero slider image**<br>(if the CMS slider section is enabled) | **2500 × 800** | **1000 × 320** | 3.125 : 1 both | WebP | 300 KB desktop<br>150 KB mobile |
| **Wide banner**<br>(homepage) | **2560 × 644** | **1200 × 600** | 3.98 : 1 / 2 : 1 | WebP | 350 KB desktop<br>180 KB mobile |
| **Coupon banner**<br>(homepage) | **2400 × 800** | **1000 × 500** | 3 : 1 / 2 : 1 | WebP | 300 KB desktop<br>180 KB mobile |
| **Category tile**<br>(one master) | **1024 × 1024** | **1024 × 1024** | 1 : 1 | WebP | 120 KB each |
| **Promotion tile**<br>(if enabled) | **2400 × 451** | **1000 × 188** | 5.32 : 1 both | WebP | 250 KB desktop<br>120 KB mobile |

**Why these numbers**

- The widest homepage content is **1,376 px** on a 1,920 px screen. A 2× export is therefore about 2,752 px. The recommended widths stay close to 2× without making every shopper download a 3,000–4,000 px file.
- Mobile hero/category/coupon displays are small, but modern phones are 2–3× density. 1080 px wide is the practical sweet spot for a 9 : 16 hero.
- Category tiles can render as large as **426 × 426** in the current 3-column layout, so 1024 px gives roughly 2.4× sharpness.
- If the dashboard is changed to **2 desktop category columns**, use a **1536 × 1536** master. For **1 column**, use **2048 × 2048 or larger** (a single tile can render about 1354 px wide at 1920). The code has no upper limit on category columns.
- The site is Arabic-first but also runs in English. If artwork contains baked-in wording, supply `_ar` and `_en` versions; otherwise keep artwork text-free. The dashboard has one image per device per item, so it cannot switch artwork by language automatically.

**Do not rely on the site to optimise the file.** `next.config.ts:27` turns image optimisation off, and the campaign image helper produces no responsive `srcset` (`src/shared/lib/artDirectedImage.ts:20–24`). A 3 MB hero upload is a 3 MB download.

---

## 2. What the shopper actually sees

These are the measured on-screen sizes at the widths you asked for. They are not guesses: the page width comes from the app container (`src/app/[locale]/layout.tsx:168`) and the homepage wrapper (`src/features/home/HomePage.tsx:35`), then each section's ratio is applied.

**Usable content width**

| Viewport | Homepage content | Detail-page content |
|---:|---:|---:|
| 360 px | 304 px | 296 px |
| 390 px | 334 px | 326 px |
| 768 px | 704 px | 688 px |
| 1280 px | 1184 px | 1200 px |
| 1440 px | 1184 px | 1200 px |
| 1920 px | 1376 px | 1456 px |

At 1440 px the homepage is **not** 1376 px wide. It sits inside the app's `container` (capped at 1280 px) and then adds its own gutter, so 1280 and 1440 both render at 1184 px. It only reaches 1376 px at 1536 px and above (1920, for example). This is current code behaviour, not a design assumption. See `dev-notes.md` → homepage width.

Detail pages are narrower than the homepage because the route wrapper adds its own padding inside the app container: `p-4` below 768 px and `p-6` from 768 px. That is why the 1920 detail width is 1456 px, not 1504 px. `src/app/[locale]/banners/[slug]/page.tsx:51`, `src/app/[locale]/sliders/[slug]/page.tsx:52`, `src/app/[locale]/promotions/[slug]/page.tsx:52`.

| Surface | 360 | 390 | 768 | 1280 | 1440 | 1920 |
|---|---:|---:|---:|---:|---:|---:|
| Hero, standard (live) | 304 × 540 | 334 × 594 | 704 × 320 | 1184 × 538 | 1184 × 538 | 1376 × 625 |
| Hero, compact | 304 × 540 | 334 × 594 | 704 × 271 | 1184 × 455 | 1184 × 455 | 1376 × 529 |
| Hero, tall | 304 × 540 | 334 × 594 | 704 × 391 | 1184 × 658 | 1184 × 658 | 1376 × 764 |
| Hero slider | 304 × 97 | 334 × 107 | 704 × 225 | 1184 × 379 | 1184 × 379 | 1376 × 440 |
| Wide banner | 304 × 152 | 334 × 167 | 704 × 177 | 1184 × 298 | 1184 × 298 | 1376 × 346 |
| Coupon, full-width | 304 × 160 | 334 × 160 | 704 × 208 | 1184 × 224 | 1184 × 224 | 1376 × 224 |
| Coupon, half-width | 304 × 144* | 334 × 144* | 344 × 176 | 584 × 208 | 584 × 208 | 680 × 208 |
| Category, live 3 columns | 75 × 75 | 85 × 85 | 209 × 209 | 362 × 362 | 362 × 362 | 426 × 426 |
| Promotion tile (home)† | 304 × 57 | 334 × 63 | 344 × 65 | 584 × 110 | 584 × 110 | 680 × 128 |
| Banner detail hero | 296 × 170 | 326 × 170 | 688 × 230 | 1200 × 300 | 1200 × 300 | 1456 × 300 |
| Slider detail hero‡ | 296 × 220 | 326 × 220 | 688 × 300 | 1200 × 380 | 1200 × 380 | 1456 × 380 |
| Promotion detail hero | 296 × 93 | 326 × 102 | 688 × 230 | 1200 × 390 | 1200 × 390 | 1456 × 470 |

\* At 360/390 px the coupon grid is one column, so a "half" coupon still fills the width; only its height changes.

† Promotion tiles are two columns from 640 px upward. An odd last tile spans both columns and renders **704 × 132** at 768, **1184 × 223** at 1280/1440, and **1376 × 259** at 1920.

‡ These are the **intended** slider-detail heights. The current `<picture>` is inline, so its fixed height may not apply and the image can render shorter until `dev-notes.md` item 5 is fixed. Design for the intended crop; the code bug is separate.

**Category defaults:** the code defaults are 8 desktop / 4 tablet / 4 mobile columns. In that case the square image sizes are 49 / 57 / 149 / 112 / 112 / 136 px at the same six widths. The live dashboard currently uses **3 columns × 2 rows**, which is what the table above shows. `categoryGrid.ts:46–65, 118–159`.

**Tablet (768 px) is different:**
- Hero and wide banner switch to their desktop ratio at exactly 768 px; the mobile artwork is only used below 768 px.
- Coupons switch to the medium `sm` height at 640 px and from 1 column to 2 columns at 768 px.
- Banner and slider detail pages switch to `sm` heights, and all three detail pages switch to the desktop image, at 640 px. So 640–767 px is a mixed band: the homepage still uses mobile art, while detail pages already use desktop art.

**Live sections (3 Dec 2026):** hero, categories, flash sales, banners and product sections are populated; the API returns no coupon, slider or promotion items. Those parts of this brief describe the supported section variants, not the current live page.

---

## 3. Surface-by-surface notes

### 3.1 Homepage hero

**Supports:** separate desktop and mobile images; separate desktop and mobile videos. If the mobile file is missing, the desktop file is used on mobile as well.

**Dashboard variants:** image or video; height compact / standard / tall; overlay on/off; CTA on/off; mobile content on/off; content aligned start / centre / end; content positioned centre / bottom; light or dark tone. `CatchHeroSection.tsx:40–66, 129–198`.

**Current live setting (3 Dec 2026):** video, standard height, light tone, centre alignment, overlay on, CTA on, **mobile content off**. The same 1920 × 1080 video URL is used for desktop and mobile. The live file is 1920 × 1080, 29.97 fps, 13.3 s; it is a placeholder, not the target spec.

**Important for design:**
- The desktop hero is a **2.2 : 1** box, not 16 : 9. A 1920 × 1080 video is cropped top and bottom by about 19%. Supply a native 2.2 : 1 cut.
- The mobile hero is **9 : 16**. Reusing a 16 : 9 video crops away about 68% of the width. Supply a separate 9 : 16 mobile cut.
- The desktop video is positioned at `center 40%` (`CatchHeroSection.tsx:122`), so it favours the upper-middle of the frame. Keep faces, product and logo in the upper-middle third.
- With mobile content off, the mobile hero shows **no heading, no subtitle and no CTA**. The whole hero is also not a link; only the CTA is a link. Do not draw a fake button on mobile artwork expecting it to work. Either ask the developer to enable mobile content, or treat the mobile video as a pure brand visual.
- If mobile content is enabled, the live text sits in a 24 px side gutter, with the heading at 36 / 48 / 60 px and the CTA as a pill. Keep the centre 80% width free of busy detail.
- The overlay is a dark gradient for the default light tone and a white gradient for dark tone. With mobile content off, the overlay is **also hidden on mobile**, so the mobile hero plays clean. Do not put fine detail or small text behind the centre text block on desktop.

**Safe area:** keep the main subject and any baked-in logo inside the central 80% width and 80% height. The live text block is max 768 px wide; at 1440 it covers about 65% of the hero width. Leave the centre clear if live copy is on.

### 3.2 Hero slider (only if that CMS section is turned on)

**Supports:** separate desktop and mobile images, but both use the same **1150 : 368 (3.125 : 1)** well. `CatchHeroSlider.tsx:24–27, 93–105`. The carousel branch only renders when **both** images exist; a slider missing either file is dropped. If that was the only slider, the section can disappear. Supply both if you want the carousel.

There is no live text or CTA over the slider; the whole image is a link. On the homepage the image is **contained**, like the wide banner, so a wrong ratio leaves blank bands rather than cropping. Supply the exact 3.125 : 1 ratio. The detail page for a slider is different: it is intended to **cover-crop** the same image into 220 / 300 / 380 px heights. The current inline `<picture>` bug means those heights may not apply until `dev-notes.md` item 5 is fixed; design for the intended crop anyway.
- 360 px: 296 × 220 = 1.35 : 1, which crops about **57% of the width** of a 3.125 : 1 image.
- 1920 px: 1456 × 380 = 3.83 : 1, which crops about **18% of the height**.

Keep the logo, product and offer inside the central **72% width** on tablet/desktop, and the central **42% width** on mobile. On the widest desktop the detail page also crops about 18% of the height, so keep it inside the central **80% height**. At 640–767 px the desktop art is used in a narrower box, so only about **61% of its width** is visible. If this section becomes important, it needs a separate detail-page asset or a code fix.

### 3.3 Wide homepage banner

**Supports:** separate desktop and mobile images. Desktop is a **1500 : 377 (3.98 : 1)** well; mobile is **2 : 1**. At 768 px and above the desktop image is used. `CatchBannerSection.tsx:11–16, 115–126`.

On the homepage the image is **contained**, not cropped: if the ratio is wrong you get blank space, not a crop. Supply the exact ratio.

The banner is also reused on the banner detail page, where it is **cover-cropped** into fixed heights (`BannerDetailPage.tsx:41–48`):
- 360 px: 296 × 170 = 1.74 : 1 (the mobile image is used below 640 px), cropping about 13% of the width.
- 768 px: 688 × 230 = 2.99 : 1, cropping about 25% of the image width.
- 1920 px: 1456 × 300 = 4.85 : 1, cropping about 18% of the image height.

Keep text, logo and CTA inside the central **74% width and 80% height**. At 768 this leaves about 13% clear on each side. At 640–767 px the desktop art is placed in a narrower box, so only about **63% of its width** is visible; keep critical content tighter there, or delay the desktop switch.

### 3.4 Homepage coupon banner

**Supports:** desktop and mobile image fields in the API, but **the homepage currently loads only the desktop image** (`CatchCouponBanner.tsx:27`). A separate mobile coupon file will not appear until that is fixed. The layout is decided by coupon count, not by a dashboard setting: 1 full, 2 half, 3 two half + one full, 4 half, 5+ first full then pairs (an odd leftover is full). `CatchCouponsSection.tsx:29–53`.

The tile uses **cover**, with fixed heights (`CatchCouponBanner.tsx:46–64`):
- Mobile (1 column): 304 × 160 full, 304 × 144 half.
- 768 px: 704 × 208 full, 344 × 176 half.
- Desktop: 1184 × 224 full, 584 × 208 half at 1280/1440; 1376 × 224 full, 680 × 208 half at 1920.

That means the same desktop file is displayed anywhere from **1.9 : 1 to 6.1 : 1**. A 3 : 1 file matches only the desktop half tile (2.8 : 1 to 3.3 : 1); elsewhere it is cropped — about **37% of its width** in the full-width mobile tile, **35%** in the 768 half tile, and **43–51% of its height** in the full-width desktop rows. There is no separate full/half upload.

**Safe area:** keep the offer, logo and code in a single centred horizontal lockup, inside the middle **48% of the height** and **60% of the width**. Do not put important content near the top/bottom edges. Assume the sides may be cut on mobile and the top/bottom may be cut on desktop. Until the mobile coupon file is actually used (see `dev-notes.md`), the mobile crop is the desktop file, so the 60% width rule matters. If the mobile upload is wired up, the mobile safe width can rise to about 90%.
The copy-confirmation state covers the whole tile with a 40% black overlay and a white code pill in the centre; keep the centre readable.

### 3.5 Category tile

**One master square image** is used at many sizes: homepage tile, categories-page icon, mobile sidebar, desktop mega-menu and header thumbnails. `CatchCategoriesSection.tsx:214–227`, `CategoryGridCard.tsx:25–32`, `MobileCategorySidebar.tsx:75–82`, `CategorySidebar.tsx:59–66`.

**Dashboard variants:** grid or slider; square or circle; desktop / tablet / mobile columns and rows. There is no upper limit on columns. The live setting is grid, square, 3 columns × 2 rows. `categoryGrid.ts:46–65, 118–159`.

- Homepage uses **cover** in a square. The square option uses 12 px image corners; the circle option masks the image into a full circle and cuts the four corners. Circle tiles also cap at 112 px on the homepage; square/card tiles fill the column.
- Categories page uses **contain** at 64 / 80 px, with the category name below.
- Header/mega-menu uses 24–28 px round thumbnails, and the desktop mega-menu has a 398 px-wide promo area that displays the same image at its natural ratio (the code does not enforce a fixed crop).

**Safe area:** keep the product centred, inside a circle occupying about **80% of the square**, with 8–10% empty padding. Do not put text in the image; the category name is rendered below the tile. For the wide promo area, keep the hero product in the central 60% width.

### 3.6 Detail pages that reuse the same artwork

These pages do not have separate upload fields. They reuse the banner, slider or promotion image.

| Detail page | What happens | What to protect |
|---|---|---|
| **Banner detail** | Cover-cropped into 170 / 230 / 300 px heights; desktop image from 640 px up. At 768 it crops about 25% of the width; at 1920 about 18% of the height. | Central 74% width, 80% height; about 63% width at 640–767. |
| **Slider detail** | Cover-cropped into 220 / 300 / 380 px heights. Mobile (below 640) is 1.35 : 1 at 360 and 1.48 : 1 at 390; desktop is 2.29 : 1 at 768, up to 3.83 : 1 at 1920. | Central 72% width tablet/desktop, central 42% width mobile; at 1920 also keep within 80% height. |
| **Promotion detail** | Fixed **16 : 5** box with cover. A 5.32 : 1 homepage promotion image loses about **40% of its width**. | Central 58% width. |

On the homepage, promotions use a **1500 : 282 (5.32 : 1)** contained well, so the exact ratio matters there too. Normal tiles are half-width from 640 px upward; an odd last tile spans both columns. The detail page is the aggressive crop.

If these detail pages matter as much as the homepage, ask for a separate detail image field. With today's single upload, design for the smallest crop and accept the extra empty space on the wider surface.

---

## 4. Safe areas and cropping — quick rules

| Surface | Keep important content inside | What gets cut / hidden |
|---|---|---|
| Hero desktop | Central 80% width, 80% height | Live text block (max 768 px), dark/white gradient; cover-crop |
| Hero mobile | Central 80% width, 80% height | 9 : 16 cover; no live text by default |
| Wide banner | Central 74% width, 80% height (about 63% width at 640–767) | Detail page cover-crop; homepage letterboxes wrong ratios |
| Coupon | Central 60% width, 48% height | Cover-crop; full vs half vs mobile heights |
| Category | Central 80% circle | Square/circle mask, circle cap, hover zoom 1.04 |
| Hero slider | Central 72% width and 80% height tablet/desktop; 42% width mobile | Detail page cover-crop; homepage contain letterbox |
| Promotion | Central 58% width | Detail page 16 : 5 cover-crop |

**Also:**
- Homepage banners, sliders and promotions are **contained**, so a wrong ratio shows blank bands instead of cropping. Hero, coupon and category images are **cover-cropped**. Detail pages are all **cover-cropped**.
- In addition to the per-surface safe areas, keep text and logos at least 20–24 px from the edges at 1440-wide scale (about 2% of width). Rounded corners (16 px cards, 28 px hero) and hover zoom (1.02 coupons, 1.04 categories) clip the outer edge.
- Do not use transparent PNGs for photos; they add weight and do not improve the crop.
- Do not bake a fake button unless the whole tile is a link. The wide banner, slider, category and promotion tile are links; the hero image is not, only its CTA is.

---

## 5. Brand identity

### Palette (from `src/app/globals.css:7–73`)

| Role | Hex | Use |
|---|---|---|
| Primary brand green | `#16834B` | Main brand colour, CTAs, accents |
| Primary active | `#0E5A34` | Hover/pressed green |
| Deep green | `#0B472A` | Dark brand surfaces, help banner |
| Secondary orange | `#F5822A` | Warm accent, offers, badges |
| Secondary dark | `#B95412` | Orange hover/dark accent |
| Fresh green accent | `#75C65C` | Small highlights, focus rings |
| Ivory / white | `#FFFFFF` | Main canvas, cards, CTA pills |
| Warm surface | `#F7F9F6` | Section background |
| Charcoal text | `#202820` | Headlines and body text |
| Muted text | `#606B60` | Secondary copy |
| Soft borders | `#E2E9E0` / `#EDF1EB` | Hairlines and card borders |
| Discount red | `#C62828` | Price discounts only; not a brand colour |

### Typography (from `src/app/globals.css:39–43` and `src/app/[locale]/layout.tsx:34–46`)

- **Headings:** El Messiri, weights 600 and 700. Used for h1–h6, including the hero heading.
- **Body / UI:** Tajawal, weights 400, 500 and 700.
- Both fonts include Arabic and Latin.
- Hero text sizes: eyebrow 12 px uppercase tracked; heading 48 / 60 px on desktop, 36 / 48 / 60 px when mobile content is on; subtitle 14 / 16 px; CTA 12 / 14 px in a fully rounded pill. `CatchHeroSection.tsx:151–198`.
- Category name: 12 px mobile, 14 px tablet/desktop, up to two lines. `globals.css:363–391`.

### Shape and style

- Rounded, soft and editorial: 16 px corners for campaign cards, **28 px** for the desktop hero, 12 px for small category/promotion cards, fully rounded CTA pills.
- Soft elevation tokens (`shadow-elev-1/2/3`, `globals.css:76–78`); avoid harsh black shadows.
- Warm ivory/white surfaces, fresh green and orange accents, natural food photography, generous white space.
- Do not recolour, redraw, crop or re-typeset the approved logo. Use the supplied master as-is.

### What comes from the dashboard / API (not from code)

- Logo, site name, footer logo, favicon: site settings API. The fallback logo is `/raowdalaseel-logo.png` (`src/features/settings/constants.ts:25`).
- Hero media URLs and hero copy (eyebrow, heading, subtitle, CTA label/href).
- Section order, visibility and section settings such as hero height/tone/alignment and category columns/rows/shape.
- Banner, coupon, category and promotion images, names and coupon codes.
- Upload caps and accepted file types are dashboard/backend concerns; they are **not verifiable from this repo**. The max sizes above are performance targets, not platform limits.

### Current live settings (checked 3 Dec 2026)

`GET /general/content-pages/home` currently returns:
- Hero: video, **standard** height, light tone, centre alignment, overlay on, CTA on, **mobile content off**, the same video URL for desktop and mobile.
- Categories: **grid**, **square**, **3 columns × 2 rows** on desktop, tablet and mobile.

These can change without a code release. Use the variant table if they do.

---

## 6. Text, Arabic and RTL rules

- Locales are **Arabic (default)** and **English**; Arabic sets `dir="rtl"`. `src/i18n/routing.ts:3–6`, `src/app/[locale]/layout.tsx:108, 130–137`.
- Only the hero has live text over the media: eyebrow, heading, subtitle and CTA. That copy is localised by the CMS. **Do not bake the same copy into the hero artwork** or it will duplicate.
- Banners, coupons, categories, promotions and sliders have **no live text overlay**. Any wording you bake in will be identical in Arabic and English. Because the dashboard has one image per device per item, either:
  1. keep those artworks text-free and let the surrounding page provide the words, or
  2. supply separate `_ar` and `_en` files and have the team swap them manually when the campaign changes language.
- Arabic is the default storefront. If you do bake text, use El Messiri for display and Tajawal for supporting copy. Keep Arabic line height generous; the site uses 1.65 body / 1.7 Arabic line height (`globals.css:111–121`).
- Alignment is logical: `start` and `end` flip in Arabic. Do not draw directional arrows or left/right instructions into artwork.
- Coupon codes are usually Latin letters/digits. Keep them LTR, in a clear, large, high-contrast area. Do not use Arabic-Indic digits unless the campaign explicitly asks for them.
- Category names sit below the image and can wrap to two lines in Arabic. Leave enough visual breathing room; do not put the name in the image.
- The live mobile hero currently hides the heading and CTA. If a mobile campaign needs a message or action, ask for `show_mobile_content` to be enabled rather than baking a button that does nothing.

---

## 7. Video specification

| Property | Desktop | Mobile |
|---|---|---|
| Container | MP4 | MP4 |
| Video codec | H.264 High Profile, yuv420p, 8-bit | same |
| Audio | None (decorative, muted) | None |
| Frame rate | 24–30 fps, constant | 24–30 fps, constant |
| Duration | 8–10 seconds; 12 seconds maximum | 8–10 seconds |
| File size | 6 MB maximum | 3 MB maximum |
| Dimensions | 1920 × 872 standard (2.2 : 1); 1920 × 738 compact; 1920 × 1066 tall | 1080 × 1920 (9 : 16) |
| Loop | Seamless; first and last frame match | Seamless |
| Fast start | Yes (`faststart`) | Yes |

- **There is no working poster field today.** The CMS has a `poster` value but the player never renders it (`CatchHeroVideoPlayer.tsx:125–136`). Make the **first frame** work as the poster: no fade from black, no logo animation that starts off-screen.
- Do not add a soundtrack. The player is muted and there are no controls.
- The desktop player shifts the crop to `center 40%`; compose for the upper-middle.
- The mobile video must be a separate 9 : 16 cut, not a centre crop of the desktop file.

---

## 8. File naming and delivery

**Naming pattern**

```
<section>_<campaign>[_<locale>]_<device>_<width>x<height>_v<number>.<ext>
```

Examples:

```
hero_spring-2026_desktop_2880x1309_v1.webp
hero_spring-2026_mobile_1080x1920_v1.webp
hero_spring-2026_desktop_1920x872_loop_v1.mp4
banner_free-shipping_desktop_2560x644_v1.webp
banner_free-shipping_mobile_1200x600_v1.webp
coupon_welcome-15_desktop_2400x800_v1.webp
coupon_welcome-15_mobile_1000x500_v1.webp
category_spices_1024x1024_v1.webp
promotion_winter_desktop_2400x451_v1.webp
```

- Lowercase, hyphens, no spaces or Arabic characters in filenames.
- Add `_ar` or `_en` only when the artwork contains baked-in text.
- Deliver WebP for images. If the dashboard rejects WebP (unverified), use high-quality JPEG for photos and PNG only for transparency. Do not deliver a 4K PNG.
- Deliver sRGB, 8-bit, stripped of unnecessary metadata.
- Deliver the layered source file (Figma/AI/PSD) with live type where possible.
- Keep 2 px of clear space inside the rounded corners; the site applies the corner mask in CSS.
- For video, deliver the MP4 plus the first-frame still as a separate WebP for QA and future poster support.

---

## 9. Delivery checklist

- [ ] Exact ratio, not just approximate dimensions.
- [ ] Separate desktop and mobile file where the surface supports it.
- [ ] Safe areas respected; no text in the cut zone defined for that surface.
- [ ] Text-free, or `_ar` / `_en` versions supplied and clearly named.
- [ ] Approved logo used as-is; no redraw, recolour or stretch.
- [ ] WebP / MP4, sRGB, under the max file size.
- [ ] Hero video: 9 : 16 mobile cut, 2.2 : 1 desktop cut, no audio, seamless loop, good first frame.
- [ ] Checked at 360, 390, 768, 1280, 1440 and 1920 px.
- [ ] Checked in Arabic RTL and English LTR.
- [ ] Filenames follow the pattern and include a version.
- [ ] Uploaded to the dashboard and checked in the CMS preview.

---

## 10. What I could not verify

- Dashboard field labels, accepted formats and upload size caps: the React dashboard is not in this repository.
- Laravel validation rules and storage limits: the backend is not in this repository.
- Whether the production environment keeps `images.unoptimized: true`: the code says yes, but deployment configuration can differ.
- Actual device pixel ratios: the export sizes assume 2× desktop and up to 3× mobile.
- Current banner/category artwork dimensions: the user confirmed these are temporary and should not be measured.

**Code references for the measured sizes**

1. App container and homepage width: `src/app/[locale]/layout.tsx:168`, `src/features/home/HomePage.tsx:35`. Detail pages add their own `p-4 md:p-6` wrapper: `src/app/[locale]/banners/[slug]/page.tsx:51`, `src/app/[locale]/sliders/[slug]/page.tsx:52`, `src/app/[locale]/promotions/[slug]/page.tsx:52`. Tailwind's `container` caps at 1280 px for viewports 1280–1535 px and at 1536 px from 1536 px upward; the compiled CSS confirms this (`.next/static/chunks/0ckf2lmh61pw4.css`).
2. Hero ratios and mobile breakpoint: `src/features/home/redesign/CatchHeroSection.tsx:61–66, 103`; `src/features/home/redesign/CatchHeroVideoPlayer.tsx:7–8, 135`.
3. Hero slider ratio: `src/features/home/redesign/CatchHeroSlider.tsx:24–27, 93–105`.
4. Banner ratio and contain behaviour: `src/features/home/redesign/CatchBannerSection.tsx:11–16, 115–126`; `src/components/ui/CampaignImage.tsx:72–77`.
5. Coupon heights, cover and layout: `src/features/home/redesign/CatchCouponBanner.tsx:46–64`; `src/features/home/redesign/CatchCouponsSection.tsx:29–53, 84–91`.
6. Category ratios, gaps, padding and live columns: `src/features/home/redesign/CatchCategoriesSection.tsx:79–86, 153–180, 214–227`; `src/features/home/redesign/categoryGrid.ts:46–65, 118–159`; `src/app/globals.css:312–398, 424–474`.
7. Detail-page heights and cover crops: `src/features/banners/components/BannerDetailPage.tsx:41–48`; `src/features/sliders/components/SliderDetailPage.tsx:41–47`; `src/features/promotions/components/PromotionDetailPage.tsx:42–48`.
8. Image optimisation and responsive sources: `next.config.ts:27`; `src/shared/lib/artDirectedImage.ts:20–24`; `src/components/ui/CampaignImage.tsx:54–77`.
