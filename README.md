# ivlend
ivlend.net

## Testing
```sh
# Start node.js-based "serve" with nice logs
npx serve

# or use Linux built-in but more limited Python server
python3 -m http.server
```

## Adding images
Layout per gallery: `images/gallery/<dir>/originals/NNN.jpg` (untouched source) -> `fulls/NNN.webp`
(max 2000px, lightbox) -> `thumbs/NNN.webp` (height 400).

1. Copy the original JPGs to `images/gallery/<dir>/originals/` named `001.jpg`, `002.jpg`, ...
   (`images/rename-sequential-numbers.sh` can help)
2. Register new galleries in `galleries.conf`; optionally add captions in
   `images/gallery/<dir>/captions.txt` (`NNN|Title|Description` per line)
3. Run `./generate-galleries.sh`: it creates the missing `fulls` and `thumbs`, regenerates the
   `gallery-*.html` pages and `sitemap.xml` (do not edit the generated pages by hand)
