// nanogallery2 leaves an incomplete last row (or a gallery that fits in a single row)
// left-aligned. Center that row. Full rows are not touched.
//
// The script is idempotent: every shift it makes is remembered (data-cl0 = library position,
// data-cl1 = position we set). On each run it first undoes shifts the library has not replaced,
// recomputes which row is last and shifts only that one, and writes only what changed.
(function () {
	var galleries = document.querySelectorAll('[data-nanogallery2]');
	if (!galleries.length || !window.MutationObserver) return;

	function num(v) { return parseFloat(v); }

	function centerLastRow(gallery) {
		var sub = gallery.querySelector('.nGY2GallerySub');
		var thumbs = Array.prototype.slice.call(gallery.querySelectorAll('.nGY2GThumbnail'));
		if (!sub || !thumbs.length) return;

		// 1. position the library wants for each thumbnail (undoing our own stale shifts)
		var info = thumbs.map(function (t) {
			var current = num(t.style.left);
			var base = current;
			if (t.hasAttribute('data-cl1') && current === num(t.getAttribute('data-cl1'))) {
				base = num(t.getAttribute('data-cl0'));
			}
			return { t: t, top: num(t.style.top), width: num(t.style.width), height: num(t.style.height),
			         current: current, base: base, target: base };
		}).filter(function (i) { return !isNaN(i.top) && !isNaN(i.base); });
		if (!info.length) return;

		// 2. the last row: highest top, and it must reach the bottom of the gallery area
		//    (thumbnails render in chunks while scrolling, so a chunk end is not a last row)
		var lastTop = Math.max.apply(null, info.map(function (i) { return i.top; }));
		var row = info.filter(function (i) { return i.top === lastTop; });
		if (lastTop + row[0].height >= num(sub.style.height) - 4) {
			var left = Math.min.apply(null, row.map(function (i) { return i.base; }));
			var right = Math.max.apply(null, row.map(function (i) { return i.base + i.width; }));
			var shift = Math.round((sub.clientWidth - (right - left)) / 2 - left);
			if (Math.abs(shift) >= 2) row.forEach(function (i) { i.target = i.base + shift; });
		}

		// 3. write only what changed
		info.forEach(function (i) {
			if (i.target !== i.base) {
				i.t.setAttribute('data-cl0', i.base);
				i.t.setAttribute('data-cl1', i.target);
			} else {
				i.t.removeAttribute('data-cl0');
				i.t.removeAttribute('data-cl1');
			}
			if (i.target !== i.current) i.t.style.left = i.target + 'px';
		});
	}

	galleries.forEach(function (gallery) {
		var timer = null;
		function schedule() {
			clearTimeout(timer);
			timer = setTimeout(function () { centerLastRow(gallery); }, 150); // wait for the layout to settle
		}
		new MutationObserver(schedule).observe(gallery, {
			childList: true, subtree: true, attributes: true, attributeFilter: ['style']
		});
		window.addEventListener('resize', schedule);
		schedule();
	});
})();
