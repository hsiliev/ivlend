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
- [x] Both HTML5 UP themes (Story, Multiverse) are gone: one hand-written stylesheet (`assets/css/site.css`) and plain
      HTML. The home page is light, the gallery pages dark.
- [ ] Pick one palette and typeface matching the logo (the light home page and dark gallery pages still differ).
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
- [x] Removed the themes and everything that only they used: Story / Multiverse CSS and SASS sources, poptrox, scrollex,
      scrolly, breakpoints, browser and util scripts, `noscript.css`. Left: jQuery, nanogallery2, Font Awesome and
      four small scripts (`gallery-a11y.js`, `gallery-center.js`, `gallery-close.js`, `map-embed.js`).
- [ ] Image weight: the lightbox loads full 3120×4160 JPGs (about 1 MB each; `images/gallery` is ~132 MB).
      A resized lightbox variant (WebP ~85–92, max 2000 px) would cut that a lot; an earlier `create-fulls.sh`
      is in git history. Note: WebP at quality 100 was larger than the originals.
- [x] Fonts: Font Awesome is cut down to the 15 icons the site uses (`assets/css/icons.css` + a 1.9 KB
      `assets/webfonts/fa-solid-subset.woff2`, was 59 KB CSS + 78 KB font + 2.8 MB of unused files); Source Sans Pro
      is requested only in the two weights in use (300, 400).
- [ ] Source Sans Pro still loads from Google Fonts. Self-hosting it (latin + cyrillic woff2) would remove the third-party
      request. jQuery (needed by nanogallery2) is the only other dependency.
- [ ] nanogallery2 is vendored in `assets/` (the CDN's 3.0.5 is an older build than the one used here).
      Keep it local, or switch to jsDelivr with a pinned version + integrity hash and retest the viewer.
- [ ] Licence: the vendored nanogallery2 header says "GPLv3 and commercial licence" and `package.json` says GPL-3.0,
      but the GitHub page was reported as LGPL-3.0. Confirm which applies.
- [ ] Viewer does not trap Tab while open (focus moves into it, arrows / Esc work).
- [ ] Other a11y items: skip link on the home page, `aria-disabled` / removal of the disabled Partners buttons.
- [ ] `LICENSE.txt` is the HTML5 UP Creative Commons text from the removed themes. Decide whether to keep or
      replace it with the licence you want for the site.
- [ ] Not tested: a real screen reader (NVDA / VoiceOver), real touch gestures, and the `(hover: none)` rule.
      Only the browser's accessibility tree was inspected.

## 5. Maintainability
- [x] Deleted the unused theme demo files (`story-demo.html`, `multiverse-index.html`, `assets/js/demo.js`,
      theme READMEs).
- [x] Gallery pages are generated: edit `galleries.conf` / `captions.txt`, run `./generate-galleries.sh`
      (creates missing WebP thumbnails, regenerates `gallery-*.html` and `sitemap.xml`).
      Do not edit `gallery-*.html` by hand.
- [ ] The materials / services galleries in `index.html` are edited by hand (one `<a>` per photo with its thumbnail
      size). Generate them from the image folders like the gallery pages.
