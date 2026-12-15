/* Top navigation: mobile toggle + highlight the section in view. Vanilla JS, no jQuery. */
(function () {
	'use strict';

	var nav = document.getElementById('topnav');
	if (!nav) return;

	var toggle = nav.querySelector('.nav-toggle');
	var links = Array.prototype.slice.call(nav.querySelectorAll('#nav-links a'));

	function setOpen(open) {
		nav.classList.toggle('open', open);
		if (toggle) {
			toggle.setAttribute('aria-expanded', String(open));
			toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
		}
	}

	// 1. Hamburger button opens/closes the menu.
	if (toggle) {
		toggle.addEventListener('click', function () {
			setOpen(!nav.classList.contains('open'));
		});
	}

	// 2. Picking a link closes the menu (matters on mobile).
	links.forEach(function (link) {
		link.addEventListener('click', function () { setOpen(false); });
	});

	// 3. Glass "lens": a pill that slides under the active link (desktop; hidden by CSS on mobile).
	var list = document.getElementById('nav-links');
	var lens = document.createElement('li');
	lens.className = 'nav-lens';
	lens.setAttribute('aria-hidden', 'true');
	list.appendChild(lens);

	function moveLens(animate) {
		var active = list.querySelector('a.active');
		if (!active) { lens.classList.remove('is-on'); return; }
		if (!animate) lens.style.transition = 'none';
		lens.style.width = active.offsetWidth + 'px';
		lens.style.height = active.offsetHeight + 'px';
		lens.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
		lens.classList.add('is-on');
		if (!animate) { void lens.offsetWidth; lens.style.transition = ''; }
	}

	function setActive(link) {
		if (link.classList.contains('active')) return;
		var first = !list.querySelector('a.active');
		links.forEach(function (l) { l.classList.remove('active'); });
		link.classList.add('active');
		moveLens(!first);
	}

	window.addEventListener('resize', function () { moveLens(false); });
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveLens(false); });

	// 4. Scroll spy: mark the link whose section crosses a band ~40-45% down the viewport.
	if (!('IntersectionObserver' in window)) return;

	var byId = {};
	var sections = [];
	links.forEach(function (link) {
		var id = link.getAttribute('href').slice(1);
		var section = document.getElementById(id);
		if (section) {
			byId[id] = link;
			sections.push(section);
		}
	});

	var observer = new IntersectionObserver(function (entries) {
		entries.forEach(function (entry) {
			if (!entry.isIntersecting) return;
			setActive(byId[entry.target.id]);
		});
	}, { rootMargin: '-40% 0px -55% 0px' });

	sections.forEach(function (section) { observer.observe(section); });
})();
