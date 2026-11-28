// Esc closes the gallery page and returns to the furniture gallery section of the home page.
// If a photo is open in the nanogallery2 viewer, Esc only closes the viewer (the library handles
// that); we check in the capture phase, before the library removes the viewer.
(function () {
	var HOME = 'index.html#furniture';

	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape' || e.defaultPrevented) return;
		if (document.querySelector('.nGY2Viewer')) return; // viewer open: let it close first
		window.location.href = HOME;
	}, true);
})();
