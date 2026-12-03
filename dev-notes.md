# Media Code Notes — Rawd Al-Aseel Storefront

**Scope:** hero, homepage banners, coupons, category images, promotions, and the banner / slider / promotion detail pages that reuse the same uploads. Product images and the approved logo are out of scope.
**Branch:** `fix/raowdalaseel-cart-badge-and-banner`, commit `0cf7b0c`, checked 3 December 2026.
**Status:** analysis only. No application code was changed.

The live homepage uses the redesign components in `src/features/home/redesign/`, not the legacy `src/features/home/sections/` renderers. Live section settings were checked with `GET /general/content-pages/home` on 3 December 2026. The React dashboard and Laravel backend are not in this workspace, so upload validation, storage limits and CMS preview behaviour are marked **unverified** rather than guessed.

---

## Summary

| # | Severity | Problem | Main surfaces |
|---|---|---|---|
| 1 | High | Images are served unoptimized with no responsive `srcset`; every device downloads the original file | All campaign images |
| 2 | High | Hero video has no poster or server-rendered source; `preload="auto"` downloads the full file even when off-screen | Hero video |
| 3 | High | Live mobile hero reuses the desktop 16:9 video in a 9:16 box, cropping about 68% of the width | Hero video |
| 4 | High | Detail pages break when the mobile image is missing, and switch art at 640 px instead of the homepage's 767 px | Banner / slider / promotion detail |
| 5 | High | Slider detail's fixed height does not apply because `<picture>` is inline | Slider detail |
| 6 | High | Hero slider carousel is dropped entirely when a slider lacks either desktop or mobile art | Hero slider |
| 7 | High | Coupons never use the mobile image on the homepage/cart, and the `sizes` hint is wrong for full-width tiles | Coupons |
| 8 | Medium | Category images are sized and art-directed inconsistently across homepage, categories page and mega-menu | Categories |
| 9 | Medium | The homepage is 1184 px wide at a 1440 px viewport, not 1376 px; image `sizes` assume the larger width | All homepage media |
| 10 | Medium | Hardcoded banner overrides bypass the CMS on the homepage and diverge from the detail page | Banners |
| 11 | Medium | `object-contain` wells letterbox wrong-ratio uploads; there is no visible upload ratio validation | Banner / slider / promotion |
| 12 | Medium | Category columns have no upper cap; a dashboard typo can create tiny tiles and a huge grid | Categories |
| 13 | Low | Smaller issues: missing video/image fallback, muted-autoplay edge case, mobile hero has no CTA, 768 px off-by-one | Hero / coupons |

---

## 1. Images are served unoptimized, with no responsive `srcset`

**Files:** `next.config.ts:26–27`; `src/shared/lib/artDirectedImage.ts:20–26, 79–92`; `src/components/ui/CampaignImage.tsx:54–78`; `src/features/home/redesign/CatchCouponBanner.tsx:58–64`; `src/features/coupons/components/AvailableCoupons.tsx:92–99`; `src/features/banners/components/BannerDetailPage.tsx:42–48`.

**Current behaviour**

- `images.unoptimized: true` disables Next's image optimizer globally (`next.config.ts:27`).
- `getArtDirectedImageSources` intentionally returns `srcSet: undefined` because of that setting (`artDirectedImage.ts:20–26, 79–92`).
- `CampaignImage` therefore renders a `<picture>` with a single `src`/`srcSet` URL, not a width-described `srcset` (`CampaignImage.tsx:54–78`).
- Coupon cards use Next `<Image>` directly (`CatchCouponBanner.tsx:58–64`, `AvailableCoupons.tsx:92–99`), but with `unoptimized` they also get the original URL.
- The detail pages use raw `<img>` elements and never involve the optimizer (`BannerDetailPage.tsx:42–48`).

**Why it matters**

The uploaded file is the download on every screen. A 3 MB hero image is a 3 MB download on a 360 px phone; a 1920 px banner is downloaded for a 304 px tile. There is no DPR selection and no automatic format negotiation. This is the largest media performance issue in the codebase.

**Suggested fix**

1. Prefer enabling Next image optimization by removing `unoptimized` and keeping the media host in `remotePatterns` (the live host is covered by `**.mohammedtareq.me` at `next.config.ts:61–64`). Verify any additional upload/CDN hosts first.
2. If optimization must stay off, generate width variants at upload and emit a real `srcset`/`sizes` from `CampaignImage` (for example 320/640/960/1280/1920 px). Keep the `<picture>` art direction.
3. Add a `sizes` value that reflects the actual layout, not just `100vw` (see items 7–9).
4. Enforce upload caps if the pipeline cannot resize; the designer's file size becomes the shopper's file size.

`CampaignImage` is already the right abstraction: it has `<picture>`, mobile art direction, `priority`, `loading` and `fetchPriority`. The missing piece is a real `srcSet`.

---

## 2. Hero video has no poster or server-rendered source, and preloads the full file

**Files:** `src/features/home/redesign/CatchHeroVideoPlayer.tsx:25–32, 45–62, 123–136`; `src/features/home/redesign/CatchHeroSection.tsx:51–54, 119–126`; `src/features/home/types.ts:201–208`.

**Current behaviour**

- `poster` exists in the section type (`home/types.ts:207`) and is present in the live API response, but `CatchHeroSection` never passes it to the player (`CatchHeroSection.tsx:119–126`).
- The player's `source` is `null` on the server and on the first client render; it is chosen only after mount (`CatchHeroVideoPlayer.tsx:45–62`).
- The `<video>` has no `poster`, no `onError`, and `preload="auto"` (`CatchHeroVideoPlayer.tsx:123–136`).
- Playback pauses off-screen and when the tab is hidden, and respects reduced motion (`CatchHeroVideoPlayer.tsx:64–121`). Those guards stop decoding, not the initial network download.

**Why it matters**

The hero is the LCP element. Until hydration and the first video bytes arrive, the server HTML contains an empty `<video>` with no image. On a slow connection this is a blank hero. If JS fails or the video 404s, the hero stays blank. Reduced-motion users get no still frame. `preload="auto"` can download the whole file even when the hero is off-screen, paused, or the user prefers reduced motion.

**Suggested fix**

- Pass `poster` into `CatchHeroVideoPlayer` and render `<video poster={poster}>` on the server. If the CMS poster is a single 16:9 YouTube still, add a dedicated 2.2:1 desktop / 9:16 mobile poster or a first-frame export; a single 16:9 poster will be cropped differently in the two wells.
- Or render an `<img>`/`CampaignImage` fallback behind the video and hide it when `canplay` fires.
- Add `onError` that falls back to the poster/image and logs the failure.
- Use `preload="metadata"` (or `none` with a poster) by default; switch to `auto` only when the hero is in view and autoplay is allowed. At minimum, do not preload the full file for reduced-motion users.
- Keep `playsInline` (`CatchHeroVideoPlayer.tsx:131`); that part is correct.

---

## 3. Live mobile hero reuses the desktop 16:9 video in a 9:16 box

**Files:** `src/features/home/redesign/CatchHeroSection.tsx:51–54, 103`; `src/features/home/redesign/CatchHeroVideoPlayer.tsx:7–8, 135`.

**Current behaviour**

- `videoMobile = front?.video_mobile?.trim() || videoDesktop` (`CatchHeroSection.tsx:52`). A missing mobile URL silently falls back to the desktop file.
- The live API currently returns the **same 1920 × 1080, 29.97 fps, 13.3 s MP4** for `video_desktop` and `video_mobile`.
- The mobile hero well is `aspect-[9/16]` (`CatchHeroSection.tsx:103`), and the video is `object-cover` (`CatchHeroVideoPlayer.tsx:135`).
- The mobile query is `(max-width: 767px)`; at 768 px the desktop cut is used (`CatchHeroVideoPlayer.tsx:7–8`).

**Why it matters**

A 16:9 frame in a 9:16 box keeps only about 31.6% of the width; about 68% is cropped. Faces, product and logo can be cut, and the phone downloads a 1920 px video for a 304–334 px wide hero.

**Suggested fix**

- Require a true 9:16 mobile cut and keep it in the CMS. The fallback is useful for resilience, but it should not be the normal path.
- Add a dashboard warning when `video_mobile` is empty or identical to `video_desktop`, or when the uploaded mobile file's aspect ratio is not close to 9:16. The backend/dashboard validation is unverified here.
- If a mobile cut cannot be supplied, consider `object-contain` with a branded background instead of `cover` for the mobile hero, so the full frame stays visible. That is a design decision, not a silent crop.

---

## 4. Detail pages break when the mobile image is missing, and switch art at 640 px

**Files:** `src/features/banners/components/BannerDetailPage.tsx:42–48`; `src/features/sliders/components/SliderDetailPage.tsx:41–48`; `src/features/promotions/components/PromotionDetailPage.tsx:42–48`.

**Current behaviour**

All three detail pages use:

```tsx
<picture>
  <source media="(min-width: 640px)" srcSet={image.desktop} />
  <img src={image.mobile} ... />
</picture>
```

- There is no fallback: if `image.mobile` is empty, the mobile `<img src>` is empty/broken. If `image.desktop` is empty, the `<source>` is invalid and the mobile image is used at all widths.
- The breakpoint is 640 px, while the homepage's art direction switches at 767 px (`CampaignImage.tsx:56–61`).
- The raw `<img>` has no `width`/`height`; only the fixed-height parent prevents layout shift. The slider parent has its own height bug (item 5).

**Why it matters**

The homepage components treat mobile art as optional (`image_mobile || image_desktop` in `CatchHeroSection.tsx:54`, `CatchCategory` etc.), so a CMS row can legitimately have only a desktop image. The detail pages then show a broken hero even though the homepage works. At 640–767 px the homepage shows mobile art while the detail page shows desktop art, so the same campaign can change composition when the shopper clicks it. The detail box is also narrow in that band: the desktop banner art shows only about 63% of its width, and the slider about 61%.

**Suggested fix**

- Use `src={image.mobile || image.desktop}` and `srcSet={image.desktop || image.mobile}`.
- Better, reuse `CampaignImage` (or a small shared `DetailHeroImage`) so fallbacks, the 767 px breakpoint and `priority`/`loading` are consistent.
- Add `width`/`height` or an explicit `aspect-ratio` wrapper to the `<img>` if the parent is not guaranteed to reserve space.
- Decide whether 640 or 767 is the intended detail breakpoint and use it consistently. The current mixed band is easy to miss in QA.

---

## 5. Slider detail's fixed height does not apply because `<picture>` is inline

**File:** `src/features/sliders/components/SliderDetailPage.tsx:41–48`.

**Current behaviour**

```tsx
<picture className="relative h-[220px] w-full overflow-hidden rounded-lg sm:h-[300px] lg:h-[380px]">
  <source media="(min-width: 640px)" srcSet={image.desktop} />
  <img src={image.mobile} alt={title} className="h-full w-full object-cover" />
</picture>
```

`<picture>` is a non-replaced inline element by default. CSS `height` does not apply to non-replaced inline elements, so the `h-[220px]` / `sm:h-[300px]` / `lg:h-[380px]` heights are not establishing the intended box. The `<img>` has `h-full` (100%) but its containing block has an auto height, so the percentage resolves to auto and the image follows its intrinsic ratio. Tailwind preflight sets `img { display: block; max-width: 100%; height: auto; }`, but it does not set `picture { display: block; }`.

By contrast:

- `BannerDetailPage.tsx:42` uses `<picture className="block h-full w-full">` inside a fixed-height `<div>`.
- `PromotionDetailPage.tsx:42` uses `<picture className="relative w-full block overflow-hidden ... aspect-[16/5]">`.

**Why it matters**

The slider detail hero is likely shorter or taller than intended, and the page can shift as the image loads. It also makes the documented 220/300/380 px crop guidance wrong. This is a concrete layout bug, not a subjective design issue.

**Suggested fix**

Add `block` to the `<picture>` (or wrap it in a `<div>` with the fixed height and `relative`):

```tsx
<picture className="relative block h-[220px] w-full overflow-hidden rounded-lg sm:h-[300px] lg:h-[380px]">
```

Then verify at 360, 768, 1280 and 1920 px. The same pattern is already correct on the banner and promotion detail pages.

---

## 6. Hero slider carousel is dropped when a slider lacks either image

**File:** `src/features/home/redesign/CatchHeroSliderSection.tsx:72–90`.

**Current behaviour**

```tsx
const validSliders = list.filter((s) => s.image?.desktop && s.image?.mobile);
if (validSliders.length > 1) {
  return <CatchHeroSlider sliders={validSliders} ... />;
}
```

A slider with only a desktop image is removed from the list. If that leaves zero or one slider, the carousel branch does not run; with zero it returns `null`. The single-slider/detail branch only checks `detail?.image?.desktop` (`CatchHeroSliderSection.tsx:90`), so a one-slider list with a desktop-only image also disappears before that branch.

**Why it matters**

The CMS allows separate desktop/mobile fields, and other homepage media already falls back to desktop when mobile is missing. The slider is the outlier: uploading only a desktop file makes the section vanish instead of rendering the desktop art. This is a content-loss bug, not just a polish issue.

**Suggested fix**

- Filter with `s.image?.desktop || s.image?.mobile`.
- Pass the available fields to `CampaignImage`; it already suppresses the mobile `<source>` when `mobile` is missing and uses the desktop file (`CampaignImage.tsx:51–61`).
- Optionally log a warning when a slider lacks mobile art, so the content team can fill it in.

---

## 7. Coupons ignore the mobile image and use the wrong `sizes` for full-width tiles

**Files:** `src/features/home/redesign/CatchCouponBanner.tsx:27, 46–64`; `src/features/home/redesign/CatchCouponsSection.tsx:29–53, 84–91`; `src/features/coupons/components/AvailableCoupons.tsx:92–99` (cart reuse, outside the homepage scope).

**Current behaviour**

- `const imageSrc = coupon.image?.desktop || coupon.image?.mobile;` (`CatchCouponBanner.tsx:27`). If a desktop image exists, the mobile file is never used, even on a 360 px screen.
- The tile is `object-cover` with fixed heights (`CatchCouponBanner.tsx:48, 62`): full 160/208/224 px, half 144/176/208 px.
- The `sizes` string is `"(max-width: 768px) 100vw, 50vw"` for both variants (`CatchCouponBanner.tsx:63`). A `full` coupon spans 100% of the grid at every width (`CatchCouponsSection.tsx:84–91`), so at 1280/1440 it is 1184 px wide but `sizes` declares 50vw (640 px); at 1920 it is 1376 px but declares 960 px. If optimization is enabled, the full-width coupon can be under-resolved. The `768px` query also includes the 768 px viewport where the grid is already two columns.
- The cart `AvailableCoupons` card has the same desktop-first choice (`AvailableCoupons.tsx:92–99`) and a 6:7 portrait crop, so it is a different reuse surface.

**Why it matters**

A desktop coupon is typically wide (the homepage well ranges from 1.9:1 on mobile to 6.1:1 on a full-width desktop row). Reusing it on mobile crops the sides; important code/offer text can be cut. The `sizes` error is latent today because `unoptimized` disables `srcset`, but it becomes a visible softness bug as soon as optimization or a CDN loader is enabled.

**Suggested fix**

- In `CatchCouponBanner`, use `CampaignImage` or a `<picture>` with `media="(max-width: 767px)"` so the mobile art is actually selected, with desktop fallback.
- Compute `sizes` from `variant`: full `"(min-width: 768px) 100vw, 100vw"`, half `"(min-width: 768px) 50vw, 100vw"`. Subtract the container gutter if the layout is capped; a safe overestimate is better than an undersized `full`.
- Change the `768px` media query to `767px` (or use `md` consistently) to avoid the exact-breakpoint mismatch.
- For the cart card, treat it as a separate portrait asset or accept a center-safe crop; do not assume the homepage landscape file will work at 6:7.

The live homepage currently has no active coupons section, so this path needs fixture data or a temporary section enablement to test.

---

## 8. Category images are sized and art-directed inconsistently

**Files:** `src/features/home/redesign/CatchCategoriesSection.tsx:79–86, 204–227`; `src/app/globals.css:312–398, 424–474`; `src/features/categories/components/CategoryGridCard.tsx:18, 26–33`; `src/features/categories/CategoriesPage.tsx:28–29, 36–43`; `src/features/navigation/components/catch/CatchCategoriesPanel.tsx:101–112`; `src/features/categories/components/CategorySidebar.tsx:59–66`.

**Current behaviour**

- The homepage `sizes` string is `ceil(100 / columns)vw` per breakpoint (`CatchCategoriesSection.tsx:79–86`). It does not subtract the app container gutters, the grid gap, the tile padding or the 1 px border, and it does not cap at the 1440 px page width. With the live 3 columns, it declares 34vw; the actual tile image is about 75 px at 360 (20.8vw), 209 px at 768 (27vw), 362 px at 1440 (25vw) and 426 px at 1920 (22vw). The hint overestimates, so an enabled optimizer would fetch larger files than needed.
- The component declares `width={320} height={320}` for every category image (`CatchCategoriesSection.tsx:216–226`), while the live square/card tile can render 426 × 426 at 1920. With the optimizer off, the original file is served, so this is only metadata today; but it tells editors that 320 px is enough. Require a 1024 px master so the declaration and the real source do not undercut the tile.
- The homepage prefers `desktop || mobile` (`CatchCategoriesSection.tsx:204, 217`). The categories page and `CategoryGridCard` prefer `mobile || desktop` even on desktop (`CategoriesPage.tsx:28–29`, `CategoryGridCard.tsx:18`). The same category can therefore show different art on the homepage and the categories page.
- The mega-menu promo uses `width={800} height={280}` with `h-auto w-full object-cover` (`CatchCategoriesPanel.tsx:105–110`). `h-auto` means the rendered height follows the file's intrinsic ratio; if the category master is square, the promo is ~398 px tall, not 139 px. The declared 800×280 ratio then misreserves space and can cause layout shift. The 24–28 px thumbnails use `object-cover` and are too small to show much detail.
- The live shape is `square`, which activates the `card` tile mode and removes the base 7rem image cap (`globals.css:424–474`). The `circle` shape keeps the base `max-width: 7rem` (`globals.css:344–355`), so circle tiles cap at 112 px on the homepage. That is a large visual difference between the two dashboard options.

**Why it matters**

Category images are the most reused artwork in the storefront. A single bad ratio or source preference produces different crops on the homepage, categories page, sidebar and mega-menu. The `sizes` mismatch is a performance bug waiting for optimization, and the 320 px declaration is below the largest rendered tile.

**Suggested fix**

- Centralize category image selection in one helper/component: desktop art on desktop, mobile art below 768 px, with a fallback to the other field. Use it on the homepage, categories page, sidebar and mega-menu.
- Use a 1024 × 1024 intrinsic size for the square master (or the real source size), and set `sizes` from the actual grid math: columns, gap, tile padding, border, container max. For the live 3-column layout, fixed hints such as `(min-width: 1024px) 430px, (min-width: 768px) 210px, 90px` are more accurate than `34vw`; if the dashboard changes columns, generate the hint from the config.
- Wrap the mega-menu promo in a fixed aspect ratio or use square `width`/`height` attributes when the master is square. Do not mix an 800×280 reservation with a square file and `h-auto`.
- Document the circle-vs-square size difference; if circle tiles should be larger than 112 px, remove/adjust the base `max-width` or add a circle-specific size.

---

## 9. The homepage is 1184 px wide at a 1440 px viewport, not 1376 px

**Files:** `src/app/[locale]/layout.tsx:168`; `src/features/home/HomePage.tsx:35`; `src/features/home/styles/home.css:60–68`; compiled Tailwind container rules (`.next/static/chunks/0ckf2lmh61pw4.css`); `src/features/home/redesign/CatchHeroSection.tsx:113`; `CatchBannerSection.tsx:124`; `CatchHeroSlider.tsx:104`; `CatchHeroSliderSection.tsx:113`; `CatchPromotionsSection.tsx:76–80`.

**Current behaviour**

The app layout wraps all pages in `container mx-auto ... px-4` (`layout.tsx:168`). Tailwind's `container` caps at 640, 768, 1024, 1280 and 1536 px at its breakpoints. The homepage then adds `max-w-[1440px]` and `px-3 / sm:px-4 / lg:px-8` (`HomePage.tsx:35`). The resulting content widths are:

| Viewport | Root container inner | Homepage content |
|---:|---:|---:|
| 360 | 328 | 304 |
| 390 | 358 | 334 |
| 768 | 736 | 704 |
| 1280 | 1248 | 1184 |
| 1440 | 1248 | 1184 |
| 1920 | 1504 | 1376 |

At 1440 px the root `container` is still capped at 1280 px, so the homepage cannot reach 1376 px until the viewport reaches 1536 px. The `home.css` comment calls it a “1440px editorial container” (`home.css:60–68`), but the actual content width is 1184 px at 1440.

**Why it matters**

Every `sizes="100vw"` or `1440px` hint overestimates the homepage at 1440. If the design is supposed to be a 1440 px content column, the layout is narrower than intended; if 1184 px is intended, the comment and hints are wrong. Either way, the discrepancy should be explicit because it changes the export math.

**Suggested fix**

- Decide the intended width. To get a 1440 px content column, move the homepage outside the global `container` (or give it a `max-w-[1504px] px-8` wrapper of its own) and keep the header/footer in the existing container.
- If 1184 px is intended at 1440, update `home.css` and use `sizes="(min-width: 1536px) 1376px, (min-width: 1024px) 1184px, 100vw"` for homepage images.
- Add a layout test at 1280, 1440 and 1920 that asserts the content width. This is easy to regress.

---

## 10. Hardcoded banner overrides bypass the CMS and diverge from the detail page

**Files:** `src/features/home/redesign/CatchBannerSection.tsx:18–44, 78–82`; `src/features/banners/components/BannerDetailPage.tsx:43–45`.

**Current behaviour**

`BANNER_ART_OVERRIDES` maps three slugs (`valentines-day-s2`, `black-friday-deals-s2`, `cyber-monday-s2`) to local JPGs:

```ts
const desktopArt = artOverride?.src ?? image.desktop;
const mobileArt = artOverride?.src ?? image.mobile;
```

- The homepage ignores the CMS image for those slugs and serves the local file.
- The mobile slot also gets the local desktop file, not the CMS `image.mobile`.
- The banner detail page does not know about the override; it uses `image.desktop` / `image.mobile` directly (`BannerDetailPage.tsx:43–45`). Clicking the banner can therefore show different artwork.

**Why it matters**

New uploads for those slugs will not appear on the homepage until the map is edited. The homepage and detail page can disagree, and mobile loses its art direction. The local files are a temporary content workaround, but the code has no expiry or warning.

**Suggested fix**

- Remove the override map once the CMS artwork is replaced, as the comment says (`CatchBannerSection.tsx:18–24`).
- If the override must stay, move it into the CMS/asset layer and use the same resolution on the detail page, including a mobile variant and the correct aspect ratio.
- Add a test that the homepage banner and its detail page resolve to the same asset for every slug.

---

## 11. `object-contain` wells letterbox wrong-ratio uploads; there is no visible ratio validation

**Files:** `src/features/home/redesign/CatchBannerSection.tsx:11–16, 115–126`; `src/features/home/redesign/CatchHeroSlider.tsx:24–27, 93–105`; `src/features/home/redesign/CatchPromotionsSection.tsx:18–21, 67–83`; `src/components/ui/CampaignImage.tsx:72–77`.

**Current behaviour**

- The homepage banner uses `--media-aspect: 1500 / 377` desktop and `2 / 1` mobile (`CatchBannerSection.tsx:11–16`), and `CampaignImage` defaults to `object-contain` when `fill` is used (`CampaignImage.tsx:72–77`).
- The hero slider and promotion tiles also use `object-contain` by default (`CatchHeroSlider` and `CatchPromotionsSection` do not pass `object-cover`).
- A 16:9 banner in a 3.98:1 well is scaled to fit the width and leaves large blank bands top and bottom; a square category image in a 5.32:1 promotion well leaves large side bands. The page looks broken, but there is no upload warning.

**Why it matters**

Editors and designers can upload a technically valid image that renders with large empty areas. The current code cannot distinguish “intentional contain” from “wrong ratio”. This is a content-quality issue that will recur with every campaign unless it is validated.

**Suggested fix**

- Add aspect-ratio validation and a crop preview to the dashboard uploader for each surface (hero, banner, coupon, category, promotion, slider). Show the target ratios and a safe-area overlay. Dashboard/backend work is required; not verifiable here.
- If letterboxing is never desired, switch the specific well to `object-cover` and document the safe area. If it is desired, add a background colour or branded pattern so the bands look intentional.
- Keep the exact ratios in one shared constant used by both the renderer and the upload guidance, so they cannot drift.

---

## 12. Category columns have no upper cap

**Files:** `src/features/home/redesign/categoryGrid.ts:80–92, 118–159`; `src/features/home/redesign/CatchCategoriesSection.tsx:159–165`; `src/app/globals.css:312–398`.

**Current behaviour**

`parseIntegerSetting` only enforces a minimum of 1:

```ts
if (parsed === null || parsed <= 0) return fallback;
return Math.max(1, Math.round(parsed));
```

The comment says there is intentionally no upper cap (`categoryGrid.ts:80–84`). `maxVisible` is `Math.max(desktop.slots, tablet.slots, mobile.slots)`, and the CSS uses `repeat(var(--cat-cols-*), minmax(0, 1fr))` (`globals.css:312–317, 384–398`). A dashboard value of 20 desktop columns or 8 mobile columns is accepted literally.

**Why it matters**

A typo or an optimistic merchandising setting can produce 40–60 px tiles, unreadable category names and a very large grid. The dashboard is the source of truth, so the frontend should at least warn or clamp to a safe range.

**Suggested fix**

- Clamp per breakpoint (for example desktop 8, tablet 6, mobile 4) or validate in the dashboard with a preview.
- If literal values must be preserved, add a warning when the computed tile image width falls below a minimum (e.g. 64 px) and cap `maxVisible` to a sane number.
- Add a test for 1, 3, 8 and 20 columns at 360/768/1440.

---

## 13. Smaller issues worth fixing in the same pass

- **No image fallback if the CMS is set to video but the video URL is missing.** `CatchHeroSection.tsx:56–59` sets `renderVideo = !renderImage && Boolean(videoDesktop)`. If `media_type` is `"video"` and `videoDesktop` is empty, the hero returns `null` even when `imageDesktop` exists. Fall back to the image, then to a poster/placeholder.
- **Muted autoplay is CMS-controlled.** `CatchHeroSection.tsx:49, 125` passes `muted` from the CMS. If an editor sets `muted: false`, browsers may block autoplay and the player has no controls (`CatchHeroVideoPlayer.tsx:128–136`). For a decorative hero, force `muted` or render a play control when audio is enabled.
- **Mobile hero has no CTA when `show_mobile_content` is false.** `CatchHeroSection.tsx:42, 158, 184, 197` hides the eyebrow, heading, subtitle and CTA on mobile unless the setting is enabled. The hero media itself is not a link. If the campaign needs an action on phones, enable `show_mobile_content` or wrap the media in a link; do not rely on baked-in buttons in the artwork.
- **Coupon `sizes` breakpoint is off by one.** `CatchCouponBanner.tsx:63` uses `(max-width: 768px) 100vw`; the grid switches at `md` (768 px). Use `767px` or the same `md` value to avoid the exact-breakpoint mismatch.
- **Hero slider source is small for the largest well.** `CatchHeroSlider.tsx:98–101` declares 1150 × 368, but the well can render 1376 × 440 at 1920. The source is upscaled by about 20% even with `unoptimized`. Upload a larger slider master (the brief recommends 2500 × 800) or change the layout cap.
- **`sizes` values for hero/banner/slider/promotion use viewport width, not the actual content width.** `CatchHeroSection.tsx:113`, `CatchBannerSection.tsx:124`, `CatchHeroSlider.tsx:104`, `CatchHeroSliderSection.tsx:113`, `CatchPromotionsSection.tsx:76–80`. This is mostly a performance issue once optimization is enabled; see item 9.
- **Category name size at 3 mobile columns.** `globals.css:363–371` sets 12 px names on 75 px tiles at 360 (the slider rail uses 11 px `text-2xs` at `CatchCategoriesSection.tsx:140`). If that is hard to read, reduce mobile columns or increase the tile size. This is a dashboard/design decision, not a code bug.

---

## What is already working

- `CampaignImage` does real `<picture>` art direction with a 767 px breakpoint and a desktop fallback when the mobile URL is absent (`CampaignImage.tsx:51–61`).
- Hero image mode passes `priority`, `loading="eager"` and `fetchPriority="high"` (`CatchHeroSection.tsx:105–116`, `CampaignImage.tsx:69–70`).
- The hero video pauses off-screen and when the tab is hidden, respects reduced motion, and uses `playsInline` (`CatchHeroVideoPlayer.tsx:64–121, 131`).
- Category images default to `loading="lazy"` and `decoding="async"` through `CampaignImage` (`CampaignImage.tsx:69–71`).
- The coupon layout planner handles 1, 2, 3, 4 and 5+ coupons without CSS gaps (`CatchCouponsSection.tsx:29–53`).
- The banner and promotion detail pages reserve a fixed-height/aspect box, so they avoid layout shift when the image loads (`BannerDetailPage.tsx:41`, `PromotionDetailPage.tsx:42`).
- The homepage banner, slider and promotion wells use `object-contain` intentionally, so the full creative stays visible when the ratio is correct.

---

## Verification matrix

Test these after any fix. Use a production build, not only `next dev`, and disable the browser cache. The detail column includes the route wrapper's `p-4` / `md:p-6` padding inside the app container.

| Viewport | Homepage content | Detail content | What to check |
|---:|---:|---:|---|
| 360 × 800 | 304 | 296 | Hero 9:16 crop, banner 2:1, coupons 1 column, categories 3 columns, detail mobile art |
| 390 × 844 | 334 | 326 | Same as 360; check DPR 2/3 image choice |
| 768 × 1024 | 704 | 688 | Hero desktop ratio, banner 3.98:1, coupons 2 columns, detail `sm` heights |
| 1280 × 800 | 1184 | 1200 | Desktop coupon full/half, categories 3 columns, banner detail 300 px |
| 1440 × 900 | 1184 | 1200 | Confirm homepage is 1184, not 1376; hero 538 px standard |
| 1920 × 1080 | 1376 | 1456 | Max widths, category 426 px, full coupon 1376 × 224 |

**Scenario checks**

- Hero with video; hero with image; hero with mobile URL missing; hero with video URL 404.
- Slider with 1, 2 and 3 slides; one slide missing mobile art; one slide missing desktop art.
- Coupons with 1, 2, 3, 4, 5 and 6 items; full and half variants.
- Categories with 3 columns (live), 8 columns (default), square and circle; 1/3/20 column values.
- Banner, slider and promotion detail pages at 360, 640, 768, 1280 and 1920.
- RTL Arabic and LTR English; hero text enabled and disabled.
- Reduced motion; slow 3G; tab hidden; scroll hero out of view.

**Useful browser checks**

```js
// Rendered image size vs downloaded candidate
const img = document.querySelector("img");
console.log(img.currentSrc, img.naturalWidth, img.getBoundingClientRect());

// Video source, poster and intrinsic size
const v = document.querySelector("video");
console.log(v.currentSrc, v.poster, v.videoWidth, v.videoHeight, v.readyState);
```

---

## Not verifiable from this repository

- Dashboard upload fields, accepted formats, size caps, crop UI and preview.
- Laravel validation rules, storage limits, CDN transforms and whether the media host resizes by URL.
- Whether production keeps `images.unoptimized: true`; the code says yes, but deployment configuration can differ.
- Actual device pixel ratios and network conditions.
- Current banner/category artwork dimensions. The user confirmed those are temporary placeholder art and should not be measured.

**No code changes were applied.** The fixes above are recommendations for a follow-up implementation task.
