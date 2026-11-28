// Keyboard and screen-reader support on top of nanogallery2:
// makes thumbnails, filters and the viewer controls focusable
// buttons (Enter/Space), labels them in Bulgarian, and restores focus after the viewer closes.
(function () {
	var ACTIONS = {
		close: 'Затвори', next: 'Следваща снимка', previous: 'Предишна снимка',
		fullscreen: 'Цял екран', minimize: 'Излез от цял екран',
		rotateLeft: 'Завърти наляво', rotateRight: 'Завърти надясно',
		playPause: 'Слайдшоу', info: 'Информация', download: 'Изтегляне', share: 'Споделяне'
	};
	var ACTIONS_LC = {};
	Object.keys(ACTIONS).forEach(function (k) { ACTIONS_LC[k.toLowerCase()] = ACTIONS[k]; });
	var BUTTONS = '.nGY2GThumbnail, .nGY2NavFilterUnselected, .nGY2NavFilterSelected, ' +
		'.nGY2NavFilterSelectAll, [data-ngy2action]';
	var opener = null;

	function label(el) {
		var action = el.getAttribute('data-ngy2action');
		if (action) return ACTIONS_LC[action.toLowerCase()] || action;
		if (el.classList.contains('nGY2NavFilterSelectAll')) return 'Покажи всички';
		var img = el.querySelector('img');
		return (img && img.getAttribute('alt')) || el.textContent.trim() || null;
	}

	// The photo in the viewer has an empty alt. Reuse the label of the matching thumbnail.
	function describeViewerImages(viewer) {
		viewer.querySelectorAll('img').forEach(function (img) {
			if ((img.getAttribute('alt') || '').trim()) return;
			var m = /gallery\/([^/]+)\/originals\/(\d+)\.jpg/.exec(img.src);
			if (!m) return;
			var thumbs = document.querySelectorAll('.nGY2GThumbnail .nGY2TnImg');
			for (var i = 0; i < thumbs.length; i++) {
				if ((thumbs[i].style.backgroundImage || '').indexOf('/' + m[1] + '/thumbs/' + m[2] + '.webp') !== -1) {
					var name = thumbs[i].closest('.nGY2GThumbnail').getAttribute('aria-label');
					if (name) img.setAttribute('alt', name);
					return;
				}
			}
		});
	}

	function enhance() {
		document.querySelectorAll(BUTTONS).forEach(function (el) {
			if (el.hasAttribute('data-a11y')) return;
			el.setAttribute('data-a11y', '');
			el.setAttribute('role', 'button');
			el.setAttribute('tabindex', '0');
			var text = label(el);
			if (text) el.setAttribute('aria-label', text);
		});
		var viewer = document.querySelector('.nGY2Viewer');
		if (viewer && !viewer.hasAttribute('data-a11y')) {
			viewer.setAttribute('data-a11y', '');
			viewer.setAttribute('role', 'dialog');
			viewer.setAttribute('aria-modal', 'true');
			viewer.setAttribute('aria-label', 'Галерия');
			// move focus into the dialog so screen readers announce it (arrows and Esc still work)
			viewer.setAttribute('tabindex', '-1');
			viewer.focus({ preventScroll: true });
		}
		if (viewer) describeViewerImages(viewer);
		if (!viewer && opener) { // viewer closed: give focus back
			var o = opener; opener = null;
			if (document.body.contains(o)) o.focus();
		}
	}

	// the library listens for mouse events, so replay them for the keyboard
	function press(el) {
		var target = el.querySelector('.nGY2GThumbnailIconsFullThumbnail') || el;
		['mousedown', 'mouseup', 'click'].forEach(function (type) {
			target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
		});
	}

	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		var el = e.target.closest && e.target.closest('[data-a11y]');
		if (!el || el.classList.contains('nGY2Viewer')) return;
		e.preventDefault();
		if (el.classList.contains('nGY2GThumbnail')) opener = el;
		press(el);
	});

	new MutationObserver(enhance).observe(document.body, { childList: true, subtree: true });
	enhance();
})();
