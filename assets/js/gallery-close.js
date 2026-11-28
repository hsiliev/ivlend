// Esc on a gallery page:
//  - photo viewer open: close the viewer (nanogallery2 does it on keyup);
//  - otherwise: leave the gallery and go back to the furniture gallery section of the home page.
//
// nanogallery2 ignores Esc (and its close button) for the first second after a photo opens,
// so a quick Esc used to "do nothing". We retry the library's own Esc until the viewer closes,
// and a second Esc while the first is still waiting leaves the gallery straight away.
//
// Listening on window (capture) means we run before anything on the page, and we deliberately
// ignore event.defaultPrevented: a browser extension or another script that already handled the
// key must not stop the gallery from closing.
(function () {
	var HOME = 'index.html#furniture';
	var waiting = false; // an Esc is waiting for the viewer to become closable

	function isEscape(e) {
		return e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27;
	}

	function viewerOpen() {
		return !!document.querySelector('.nGY2Viewer');
	}

	function leave() {
		window.location.href = HOME;
	}

	// replay the key the library listens for until the viewer is gone (at most ~4 s)
	function closeViewerWhenReady(triesLeft) {
		if (!viewerOpen()) { waiting = false; return; }
		if (triesLeft <= 0) { waiting = false; return; }
		document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', keyCode: 27, which: 27, bubbles: true }));
		setTimeout(function () { closeViewerWhenReady(triesLeft - 1); }, 200);
	}

	window.addEventListener('keydown', function (e) {
		if (!isEscape(e) || e.isComposing || e.repeat) return;

		if (viewerOpen()) {
			if (waiting) { leave(); return; } // second Esc: the visitor wants out
			waiting = true;
			// the library normally closes the viewer on keyup; if it is still open shortly
			// after, it is in its "just opened" phase and ignored the key
			setTimeout(function () { closeViewerWhenReady(20); }, 250);
			return;
		}

		leave();
	}, true);
})();
