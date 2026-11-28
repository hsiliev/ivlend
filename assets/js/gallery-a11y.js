// Keyboard and screen-reader support on top of nanogallery2:
// makes thumbnails, filters and the viewer controls focusable
// buttons (Enter/Space), labels them in Bulgarian, and restores focus after the viewer closes.
(function () {
	var ACTIONS = {
		close: 'Затвори', next: 'Следваща снимка', previous: 'Предишна снимка',
		fullscreen: 'Цял екран', rotateLeft: 'Завърти наляво', rotateRight: 'Завърти надясно',
		playPause: 'Слайдшоу', info: 'Информация', download: 'Изтегляне', share: 'Споделяне'
	};
	var BUTTONS = '.nGY2GThumbnail, .nGY2NavFilterUnselected, .nGY2NavFilterSelected, ' +
		'.nGY2NavFilterSelectAll, [data-ngy2action]';
	var opener = null;

	function label(el) {
		var action = el.getAttribute('data-ngy2action');
		if (action) return ACTIONS[action] || action;
		if (el.classList.contains('nGY2NavFilterSelectAll')) return 'Покажи всички';
		var img = el.querySelector('img');
		return (img && img.getAttribute('alt')) || el.textContent.trim() || null;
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
		}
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
