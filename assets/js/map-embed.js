// Loads the Google Maps iframe only after the visitor asks for it
// (faster page load, no third-party requests/cookies until then).
(function () {
	document.querySelectorAll('.map-embed').forEach(function (box) {
		var button = box.querySelector('button');
		if (!button) return;
		button.addEventListener('click', function () {
			var frame = document.createElement('iframe');
			frame.src = box.getAttribute('data-src');
			frame.title = 'Карта с адреса на Ивленд ООД';
			frame.width = 600;
			frame.height = 450;
			frame.style.border = '0';
			frame.setAttribute('allowfullscreen', '');
			frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
			box.replaceChildren(frame);
		});
	});
})();
