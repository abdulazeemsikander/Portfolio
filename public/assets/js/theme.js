/* Light / dark mode.
   Loaded in <head> (not deferred) so data-theme is set before the first paint: no flash.
   Order of preference: ?theme=dark|light in the URL (for testing, not saved) >
   the visitor's saved choice > their operating system setting. */
(function () {
	'use strict';

	var KEY = 'portfolio-theme';
	var root = document.documentElement;
	var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

	function saved() {
		try { return localStorage.getItem(KEY); } catch (e) { return null; }
	}

	function fromUrl() {
		try {
			var t = new URLSearchParams(location.search).get('theme');
			return t === 'dark' || t === 'light' ? t : null;
		} catch (e) { return null; }
	}

	function system() {
		return mq && mq.matches ? 'dark' : 'light';
	}

	function set(theme) {
		root.setAttribute('data-theme', theme);
		var btn = document.querySelector('.theme-toggle');
		if (btn) {
			var label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
			btn.setAttribute('aria-label', label);
			btn.setAttribute('title', label);
		}
	}

	set(fromUrl() || saved() || system());

	// Follow OS changes live, unless the visitor picked a mode themselves.
	if (mq && mq.addEventListener) {
		mq.addEventListener('change', function (e) {
			if (!saved()) set(e.matches ? 'dark' : 'light');
		});
	}

	function bind() {
		var btn = document.querySelector('.theme-toggle');
		if (!btn) return;
		set(root.getAttribute('data-theme'));
		btn.addEventListener('click', function () {
			var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
			set(next);
			try { localStorage.setItem(KEY, next); } catch (e) {}
		});
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
	else bind();
})();
