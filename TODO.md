# TODO – design improvements

Legend: `[x]` done, `[ ]` open.

## 1. Content and conversion
- [ ] Show work before text: featured strip of 6–8 best kitchen/wardrobe photos right under the hero.
- [ ] Persistent mobile call button (`tel:`), plus a short "Request a quote" prompt in the hero.
- [ ] Break up the long About / Materials / Services text into short icon cards
      (design → production → delivery → installation); make "one team handles everything" a headline.
- [ ] Fix the Partners section: both buttons are `disabled` and point to non-existent anchors
      (`#design`, `#repairs`). Remove the section or fill it in.

## 2. Gallery pages
- [x] nanogallery2 everywhere: the four gallery pages and the materials / services galleries on the home page
      (thumbnails render as you scroll, tag filter, keyboard support).
- [x] "Making of" pages merged into the kitchens / wardrobes galleries as an "Изработка" tag (old URLs redirect).
- [x] Cross button (top right) and Esc on gallery pages return to the "Галерия мебели" section of the home page;
      Esc closes an open photo first.
- [x] Hover / keyboard-focus border with an eye icon; borderless, tightly packed thumbnails;
      short last row centered on the home page.
- [ ] Write real captions (room type, material, year) in `images/gallery/<dir>/captions.txt`
      (the generator already supports it) and re-run `./generate-galleries.sh`.
- [ ] Prev/next gallery links or a category bar in the gallery header.
- [ ] Center the short last row on the gallery pages too (`assets/js/gallery-center.js` is only loaded on the home page).

## 3. Visual and brand consistency
- [ ] Unify the Story (light) and Multiverse (dark) themes: one palette and typeface matching the logo.
- [ ] Use the logo in the gallery headers too.
- [ ] Hero: full-bleed photo of a finished kitchen with an overlaid headline instead of the logo alone.
- [ ] The hero logo uses an absolute path (`/images/logo.png`), so it is missing when the page is opened
      from disk (`file://`). Make it relative.

## 4. Accessibility, SEO and technical quality
- [x] Remove `user-scalable=no` from the viewport meta tag (blocks pinch-zoom).
- [x] `lang="bg"` on every page.
- [x] Per-page titles, meta description, canonical, Open Graph tags.
- [x] `sitemap.xml` (generated) and `robots.txt`.
- [x] `LocalBusiness` structured data (JSON-LD) on the home page.
- [x] Favicon: correct MIME type, relative path, `apple-touch-icon`.
- [x] Google Maps iframe: click-to-load placeholder (speed + privacy), iframe `title`.
- [x] Footer year.
- [x] Thumbnails are WebP (400 px, `images/create-thumbs.sh`, run by the generator) with `width`/`height` and
      meaningful `alt`; the lightbox shows the untouched `originals/` JPGs.
- [x] Gallery keyboard support and ARIA (`assets/js/gallery-a11y.js`): thumbnails, filters and viewer controls are
      focusable buttons with Bulgarian labels, visible focus, the viewer is a modal `dialog` that receives focus,
      the shown photo has an `alt`, focus returns on close.
- [x] Checked on a phone-width screen (390 px): two thumbnails per row, no sideways overflow, the cross is above the
      theme header and the header link is hidden there.
- [x] Removed unused code: poptrox, `multiverse-main.js`, the Story gallery script and the matching CSS.
- [ ] Image weight: the lightbox loads full 3120×4160 JPGs (about 1 MB each; `images/gallery` is ~132 MB).
      A resized lightbox variant (WebP ~85–92, max 2000 px) would cut that a lot; an earlier `create-fulls.sh`
      is in git history. Note: WebP at quality 100 was larger than the originals.
- [ ] Dependencies: jQuery + 4 plugins and the full Font Awesome (all webfonts). Only ~12 icons are used;
      subset the font (e.g. `pyftsubset`) or switch to inline SVG.
- [ ] nanogallery2 is vendored in `assets/` (the CDN's 3.0.5 is an older build than the one used here).
      Keep it local, or switch to jsDelivr with a pinned version + integrity hash and retest the viewer.
- [ ] Licence: the vendored nanogallery2 header says "GPLv3 and commercial licence" and `package.json` says GPL-3.0,
      but the GitHub page was reported as LGPL-3.0. Confirm which applies.
- [ ] Viewer does not trap Tab while open (focus moves into it, arrows / Esc work).
- [ ] Other a11y items: skip link on the home page, `aria-disabled` / removal of the disabled Partners buttons.
- [ ] Not tested: a real screen reader (NVDA / VoiceOver), real touch gestures, and the `(hover: none)` rule.
      Only the browser's accessibility tree was inspected.

## 5. Maintainability
- [x] Deleted the unused theme demo files (`story-demo.html`, `multiverse-index.html`, `assets/js/demo.js`,
      theme READMEs).
- [x] Gallery pages are generated: edit `galleries.conf` / `captions.txt`, run `./generate-galleries.sh`
      (creates missing WebP thumbnails, regenerates `gallery-*.html` and `sitemap.xml`).
      Do not edit `gallery-*.html` by hand.
- [ ] `assets/story-sass` and `assets/multiverse-sass` still contain the old gallery / poptrox / thumbnail partials,
      so they no longer match the trimmed `story-main.css` / `multiverse-main.css`. Update or delete them if the CSS
      is ever rebuilt from SASS.
- [ ] The materials / services galleries in `index.html` are edited by hand (one `<a>` per photo with its thumbnail
      size). Generate them from the image folders like the gallery pages.
