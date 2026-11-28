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
- [ ] Write real captions (room type, material, year) in `images/gallery/<dir>/captions.txt`
      (the generator already supports it) and re-run `./generate-galleries.sh`.
- [x] Merged the "making of" pages into the kitchens / wardrobes galleries as an "Изработка" tag filter (old URLs redirect).
- [x] Galleries use nanogallery2 (thumbnails render as you scroll, no "more" button) with a tag filter.
- [ ] Prev/next gallery links or a category bar in the gallery header.

## 3. Visual and brand consistency
- [ ] Unify the Story (light) and Multiverse (dark) themes: one palette and typeface matching the logo.
- [ ] Use the logo in the gallery headers too.
- [ ] Hero: full-bleed photo of a finished kitchen with an overlaid headline instead of the logo alone.

## 4. Accessibility, SEO and technical quality
- [x] Remove `user-scalable=no` from the viewport meta tag (blocks pinch-zoom).
- [x] `lang="bg"` on every page.
- [x] Per-page titles, meta description, canonical, Open Graph tags.
- [x] `sitemap.xml` (generated) and `robots.txt`.
- [x] `LocalBusiness` structured data (JSON-LD) on the home page.
- [x] Favicon: correct MIME type, relative path, `apple-touch-icon`.
- [x] Google Maps iframe: click-to-load placeholder (speed + privacy), iframe `title`.
- [x] Footer year.
- [x] Gallery thumbnails: `loading="lazy"`, `width`/`height`, meaningful `alt` (via generator).
- [x] Thumbnails are WebP (`images/create-thumbs.sh`, run by the generator).
- [x] Thumbnails are WebP (400 px, built by `images/create-thumbs.sh` via the generator); the lightbox shows the
      untouched `originals/` JPGs (about 1 MB each).
- [ ] Image weight: the lightbox loads full 3120x4160 JPGs. A resized lightbox variant (WebP ~85-92, max 2000 px)
      would cut that a lot; `git history` has an earlier `create-fulls.sh` for it.
- [ ] Dependencies: jQuery + 5 plugins and the full Font Awesome (all webfonts). Only ~12 icons are used;
      subset the font (e.g. `pyftsubset`) or switch to inline SVG.
- [x] Gallery keyboard support and ARIA (`assets/js/gallery-a11y.js`): thumbnails, filters and viewer controls are focusable
      buttons with Bulgarian labels, visible focus outline, viewer is a `dialog`, focus returns on close.
- [ ] Viewer does not move focus into the dialog or trap Tab while open (arrows / Esc work).
- [ ] Other a11y items: skip link on the home page, `aria-disabled` / removal of the disabled Partners buttons,
      screen-reader pass (NVDA / VoiceOver).

- [x] Home-page galleries (materials, services) also use nanogallery2 (Esc, close button, arrows, keyboard);
      the Story theme lightbox is no longer used.

## 5. Maintainability
- [x] Delete unused files: `story-demo.html`, `multiverse-index.html`, `assets/js/demo.js`,
      `story-README.txt`, `multiverse-README.txt`.
- [x] Gallery pages are generated: edit `galleries.conf` / `captions.txt`, run `./generate-galleries.sh`
      (also regenerates `sitemap.xml`). Do not edit `gallery-*.html` by hand.
- [ ] Optionally fold thumbnail creation into the generator (currently `images/create-thumbs.sh`).
