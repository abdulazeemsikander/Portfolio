/* Customize panel (owner preview only).
   Visitors never see it. Open the site with ?customize to show it on this browser (remembered);
   ?customize=0 hides it again. In customize mode the TODO placeholders are shown too.
   The gradient picked here is saved only in this browser; ?bg=<id> also works.
   The public default (Aurora) is defined in glass.css and needs no JS. */
(function () {
	'use strict';

	function mesh(a, b, c, base) {
		return 'radial-gradient(circle at 80% 15%, ' + a + ', transparent 60%), ' +
			'radial-gradient(circle at 20% 90%, ' + b + ', transparent 60%), ' +
			'radial-gradient(circle at 95% 85%, ' + c + ', transparent 60%), ' + base;
	}

	var GROUP = {
		key: 'bg', label: 'Background gradient', store: 'portfolio-bg-gradient', fallback: 'aurora',
		options: [
			{ id: 'aurora',   name: 'Aurora',      sw: mesh('#a6e6cf', '#b3d2f6', '#d8c8f4', '#f3f2ee') },
			{ id: 'sunset',   name: 'Sunset',      sw: mesh('#ffcaa9', '#f7b0c1', '#d2bff2', '#fbf2ec') },
			{ id: 'ocean',    name: 'Ocean',       sw: mesh('#a3d4f6', '#9cb8f2', '#aeeceb', '#eef4f8') },
			{ id: 'lavender', name: 'Lavender',    sw: mesh('#dccaf6', '#f5c8e2', '#c4ccf8', '#f6f2fa') },
			{ id: 'mint',     name: 'Mint',        sw: mesh('#bfecd9', '#dbf2cc', '#ade3e1', '#f1f6f1') },
			{ id: 'dune',     name: 'Dune',        sw: mesh('#f3d8b0', '#efc6a5', '#e8dcc2', '#f5f1ea') },
			{ id: 'dusk',     name: 'Berlin dusk', sw: mesh('#f8bcaa', '#cab8ec', '#a6bcee', '#f3eff5') },
			{ id: 'graphite', name: 'Graphite',    sw: mesh('#d9dbe0', '#cbced6', '#e7e5e2', '#f2f2f3') },
			{ id: 'plain',    name: 'Plain sand',  sw: 'linear-gradient(#f4f1ea, #f4f1ea)' }
		]
	};

	var root = document.documentElement;
	var buttons = [];
	var params = null;
	try { params = new URLSearchParams(location.search); } catch (e) {}

	function get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
	function set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

	function valid(id) {
		for (var i = 0; i < GROUP.options.length; i++) if (GROUP.options[i].id === id) return id;
		return GROUP.fallback;
	}

	function apply(id, save) {
		id = valid(id);
		if (id === GROUP.fallback) root.removeAttribute('data-bg');
		else root.setAttribute('data-bg', id);
		if (save) set(GROUP.store, id);
		buttons.forEach(function (b) {
			b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === id));
		});
	}

	// Gradient: URL first, then this browser's saved pick (only ever set from the panel).
	apply((params && params.get('bg')) || get(GROUP.store), false);

	// Customize mode is opt-in per browser.
	var mode = params && params.get('customize');
	if (mode !== null) set('portfolio-customize', mode === '0' ? '0' : '1');
	if (get('portfolio-customize') !== '1') return;
	root.classList.add('show-todo');

	function build() {
		var panel = document.createElement('div');
		panel.className = 'cz';
		panel.setAttribute('role', 'region');
		panel.setAttribute('aria-label', 'Customize preview');

		var top = document.createElement('div');
		top.className = 'cz__top';
		var title = document.createElement('span');
		title.className = 'cz__title';
		title.textContent = 'Customize (only you see this)';
		var toggle = document.createElement('button');
		toggle.type = 'button';
		toggle.className = 'cz__toggle';
		toggle.textContent = 'Hide';
		toggle.addEventListener('click', function () {
			var collapsed = panel.classList.toggle('is-collapsed');
			toggle.textContent = collapsed ? 'Customize' : 'Hide';
		});
		top.appendChild(title);
		top.appendChild(toggle);
		panel.appendChild(top);

		var wrap = document.createElement('div');
		wrap.className = 'cz__group';
		var label = document.createElement('span');
		label.className = 'cz__label';
		label.textContent = GROUP.label;
		var opts = document.createElement('div');
		opts.className = 'cz__opts';
		GROUP.options.forEach(function (o) {
			var b = document.createElement('button');
			b.type = 'button';
			b.setAttribute('data-id', o.id);
			var sw = document.createElement('span');
			sw.className = 'sw';
			sw.style.background = o.sw;
			b.appendChild(sw);
			b.appendChild(document.createTextNode(o.name));
			b.addEventListener('click', function () { apply(o.id, true); });
			buttons.push(b);
			opts.appendChild(b);
		});
		wrap.appendChild(label);
		wrap.appendChild(opts);
		panel.appendChild(wrap);
		apply(root.getAttribute('data-bg') || GROUP.fallback, false);

		document.body.appendChild(panel);
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
	else build();
})();
