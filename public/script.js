(function () {
  "use strict";

  var data = window.PORTFOLIO || {};
  var $ = function (id) { return document.getElementById(id); };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // **bold** -> <strong>, after escaping
  function rich(str) {
    return esc(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function safeUrl(url) {
    var u = String(url || "").trim();
    return /^(https?:|mailto:)/i.test(u) ? u : "";
  }

  var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>';

  function emptyState(title, text) {
    return (
      '<div class="empty">' +
        '<span class="empty-mark mono">In progress</span>' +
        '<p class="empty-title">' + esc(title) + "</p>" +
        '<p class="empty-text">' + esc(text) + "</p>" +
      "</div>"
    );
  }

  function count(n, el) {
    if (!el) return;
    el.textContent = n ? (n < 10 ? "0" + n : String(n)) + " items" : "";
  }

  /* ---------- Hero ---------- */
  if (data.role) $("fact-role").textContent = data.role;
  if (data.university) $("fact-uni").textContent = data.university;

  var bio = Array.isArray(data.bio) ? data.bio : data.bio ? [data.bio] : [];
  $("bio").innerHTML = bio.map(function (p) { return "<p>" + rich(p) + "</p>"; }).join("");

  var highlights = data.highlights || [];
  if (highlights.length) {
    var hl = $("highlights");
    hl.innerHTML = highlights.map(function (h) { return "<li>" + rich(h) + "</li>"; }).join("");
    hl.hidden = false;
  }

  if (data.photo) {
    var img = new Image();
    img.alt = "Portrait of " + (data.name || "the author");
    img.onload = function () { $("portrait").classList.add("has-photo"); };
    img.src = data.photo;
    $("portrait").appendChild(img);
  }

  /* ---------- Skills ---------- */
  var skills = data.skills || [];
  count(skills.length, $("skills-count"));
  if (skills.length) {
    $("skills-list").innerHTML =
      '<ul class="skill-cloud">' +
      skills.map(function (s, i) {
        return '<li style="--i:' + i + '"><span>' + esc(s) + "</span></li>";
      }).join("") +
      "</ul>";
  } else {
    $("skills-list").innerHTML = emptyState(
      "The toolkit is being written down.",
      "Languages, frameworks and tools will be listed here shortly."
    );
  }

  /* ---------- Projects ---------- */
  var projects = data.projects || [];
  count(projects.length, $("projects-count"));
  if (projects.length) {
    $("projects-list").innerHTML = projects.map(function (p, i) {
      var link = safeUrl(p.link);
      var tags = (p.tags || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
      var inner =
        '<span class="p-index mono">' + (i + 1 < 10 ? "0" : "") + (i + 1) + "</span>" +
        '<div class="p-main">' +
          '<h3 class="p-title">' + esc(p.title) + "</h3>" +
          (p.description ? '<p class="p-desc">' + rich(p.description) + "</p>" : "") +
        "</div>" +
        (tags ? '<ul class="p-tags mono">' + tags + "</ul>" : "<span></span>") +
        '<span class="p-arrow">' + (link ? arrow : "") + "</span>";
      return link
        ? '<li class="project"><a href="' + esc(link) + '" target="_blank" rel="noopener">' + inner + "</a></li>"
        : '<li class="project"><div class="p-row">' + inner + "</div></li>";
    }).join("");
  } else {
    $("projects-list").innerHTML =
      '<li class="project ghost" aria-hidden="true"><div class="p-row"><span class="p-index mono">01</span><span class="bar w60"></span></div></li>' +
      '<li class="project ghost" aria-hidden="true"><div class="p-row"><span class="p-index mono">02</span><span class="bar w45"></span></div></li>' +
      '<li class="project ghost" aria-hidden="true"><div class="p-row"><span class="p-index mono">03</span><span class="bar w70"></span></div></li>' +
      "<li>" + emptyState(
        "Case notes in progress.",
        "Selected projects, with short write-ups and links, are on their way."
      ) + "</li>";
  }

  /* ---------- Certifications ---------- */
  var certs = data.certifications || [];
  count(certs.length, $("certs-count"));
  if (certs.length) {
    $("certs-list").innerHTML = certs.map(function (c) {
      var link = safeUrl(c.link);
      var title = link
        ? '<a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(c.title) + arrow + "</a>"
        : esc(c.title);
      return (
        '<li class="cert">' +
          '<span class="c-year mono">' + esc(c.year || "") + "</span>" +
          '<span class="c-title">' + title + "</span>" +
          '<span class="c-issuer mono">' + esc(c.issuer || "") + "</span>" +
        "</li>"
      );
    }).join("");
  } else {
    $("certs-list").innerHTML = "<li>" + emptyState(
      "Credentials being collected.",
      "Certificates, honours and awards will appear here soon."
    ) + "</li>";
  }

  /* ---------- Contact ---------- */
  var c = data.contact || {};
  var email = String(c.email || "").trim();
  var channels = [
    {
      label: "Email",
      href: email ? "mailto:" + email : "",
      shown: email,
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
    },
    {
      label: "GitHub",
      href: safeUrl(c.github),
      shown: String(c.github || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0012 2z"/></svg>',
    },
    {
      label: "LinkedIn",
      href: safeUrl(c.linkedin),
      shown: String(c.linkedin || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4v11H3v-11zm6.5 0h3.83v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.43h-4v-4.82c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.9h-4v-11z"/></svg>',
    },
  ];

  $("contact-list").innerHTML = channels.map(function (ch) {
    var body =
      '<span class="ch-icon">' + ch.icon + "</span>" +
      '<span class="ch-label">' + ch.label + "</span>" +
      '<span class="ch-value mono">' + (ch.href ? esc(ch.shown) : "link coming soon") + "</span>" +
      '<span class="ch-arrow">' + (ch.href ? arrow : "") + "</span>";
    if (!ch.href) return '<li class="channel is-pending"><div class="ch-row">' + body + "</div></li>";
    var ext = ch.label === "Email" ? "" : ' target="_blank" rel="noopener me"';
    return '<li class="channel"><a class="ch-row" href="' + esc(ch.href) + '"' + ext + ">" + body + "</a></li>";
  }).join("");

  /* ---------- Year + local time ---------- */
  var year = String(new Date().getFullYear());
  $("footer-year").textContent = year;
  $("year-label").textContent = year;

  var timeEl = $("local-time");
  function tick() {
    try {
      timeEl.textContent = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin", timeZoneName: "short",
      }).format(new Date());
    } catch (e) { timeEl.textContent = "CET"; }
  }
  tick();
  setInterval(tick, 30000);

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var navList = $("nav-list");
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    navList.classList.toggle("open", !open);
  });
  navList.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      toggle.setAttribute("aria-expanded", "false");
      navList.classList.remove("open");
    }
  });

  /* ---------- Active nav + reveal on scroll ---------- */
  var links = Array.prototype.slice.call(navList.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* header shadow after scrolling */
  var bar = document.querySelector(".topbar");
  function onScroll() { bar.classList.toggle("scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.documentElement.classList.add("ready");
})();
