/* ==========================================================================
   Renders the page from window.SITE (js/content.js).
   You should not need to edit this file to update your content.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  if (!S) { return; }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  // escape first, then turn *word* into <em>word</em>
  function rich(v) { return esc(v).replace(/\*([^*]+)\*/g, "<em>$1</em>"); }
  function safeUrl(u) {
    u = String(u || "").trim();
    if (/^(https?:|mailto:|tel:|#)/i.test(u) || /^[\w./-]+$/.test(u)) { return esc(u); }
    return "#";
  }
  function isExternal(u) { return /^https?:/i.test(u || ""); }

  var ICON = {
    arrow:  '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 10h11M10.5 5.5 15 10l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    out:    '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M7 13 13 7M8 6h5v5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mail:   '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m3.5 6 6.5 5 6.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.8v1.54h.06c.53-1 1.82-2.06 3.75-2.06 4 0 4.74 2.63 4.74 6.05V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.32-1.96 2.69V21h-4V9.75z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    copy:   '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    file:   '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M6 2.5h5.5L15.5 6.5v10A1 1 0 0 1 14.5 17.5h-8.5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 2.5V7h4.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  function linkTag(l, cls) {
    var ext = isExternal(l.url);
    return '<a class="' + (cls || "textlink") + '" href="' + safeUrl(l.url) + '"' +
      (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" +
      esc(l.label) + (ext ? ICON.out : ICON.arrow) + "</a>";
  }

  function sectionHead(id, title, intro) {
    return '<div class="section__head reveal">' +
      '<h2 class="section__title" id="' + id + '">' + esc(title) + "</h2>" +
      (intro ? '<p class="section__intro">' + esc(intro) + "</p>" : "") +
      "</div>";
  }

  /* ---------- document meta ---------- */
  document.title = S.meta.title;
  var md = $('meta[name="description"]');
  if (md) { md.setAttribute("content", S.meta.description); }

  /* ---------- nav ---------- */
  var P = S.person, L = S.links;
  $("#navBrand").innerHTML = '<span class="brandmark" aria-hidden="true">MJ</span><span class="brandname">' + esc(P.shortName) + "</span>";
  var navItems = [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "about", label: "About" }
  ];
  $("#navLinks").innerHTML = navItems.map(function (n) {
    return '<a href="#' + n.id + '" data-nav="' + n.id + '">' + esc(n.label) + "</a>";
  }).join("");

  /* ---------- hero ---------- */
  var H = S.hero, T = S.trace;
  var linksRow = '<li><a class="iconlink" href="' + safeUrl(L.linkedin) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + "LinkedIn</a></li>" +
                 '<li><a class="iconlink" href="' + safeUrl(L.github) + '" target="_blank" rel="noopener noreferrer">' + ICON.github + "GitHub</a></li>" +
                 (P.resume ? '<li><a class="iconlink" href="' + safeUrl(P.resume) + '" target="_blank" rel="noopener">' + ICON.file + "Résumé (PDF)</a></li>" : "");

  /* ---------- trace component (used in the hero and in the KMC card) ---------- */
  var PERSON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" fill="currentColor"/><path d="M4.8 20c.6-3.7 3.5-5.9 7.2-5.9s6.6 2.2 7.2 5.9z" fill="currentColor"/></svg>';

  function traceHtml(cfg, uid, extraClass) {
    var steps = cfg.steps.map(function (s, i) {
      var node = s.isHuman
        ? '<span class="step__node step__node--human" aria-hidden="true">' + PERSON + "</span>"
        : '<span class="step__node" aria-hidden="true"></span>';
      return '<li class="step' + (s.isHuman ? " step--human" : "") + '">' +
        '<button type="button" class="step__btn" data-step="' + i + '">' + node +
        '<span class="step__text"><span class="step__label">' + esc(s.label) + '</span><span class="step__title">' + esc(s.title) + "</span></span>" +
        "</button></li>";
    }).join("");
    var logs = cfg.steps.map(function (s, i) {
      return '<li data-log="' + i + '"><span class="log__t">' + esc(s.t || "00:0" + i) + "</span> " + esc(s.log) + "</li>";
    }).join("");
    return '<aside class="trace ' + (extraClass || "") + '" data-trace aria-labelledby="' + uid + '">' +
      '<header class="trace__head"><h3 class="trace__title" id="' + uid + '">' + esc(cfg.heading) + "</h3>" +
        (cfg.tag ? '<span class="trace__tag">' + esc(cfg.tag) + "</span>" : "") + "</header>" +
      '<ol class="trace__steps">' + steps + "</ol>" +
      '<p class="trace__detail" aria-live="polite"></p>' +
      '<ol class="trace__log" aria-hidden="true">' + logs + "</ol>" +
      (cfg.caption ? '<p class="trace__caption">' + esc(cfg.caption) + "</p>" : "") +
      "</aside>";
  }

  function initTrace(root, cfg) {
    var steps = $$(".step", root);
    var logs = $$("[data-log]", root);
    var detail = $(".trace__detail", root);
    var active = 0, timer = null, pinned = false, hovering = false, visible = true;

    function show(i) {
      active = i;
      steps.forEach(function (el, k) {
        el.classList.toggle("is-active", k === i);
        el.classList.toggle("is-done", k < i);
        $(".step__btn", el).setAttribute("aria-current", k === i ? "step" : "false");
      });
      logs.forEach(function (el, k) {
        el.classList.toggle("is-on", k <= i);
        el.classList.toggle("is-current", k === i);
      });
      detail.textContent = cfg.steps[i].detail;
    }
    function tick() {
      if (!hovering && !pinned && visible && !document.hidden) { show((active + 1) % steps.length); }
    }
    steps.forEach(function (el, i) {
      var btn = $(".step__btn", el);
      btn.addEventListener("click", function () { pinned = true; show(i); });
      btn.addEventListener("mouseenter", function () { hovering = true; if (!pinned) { show(i); } });
      btn.addEventListener("focus", function () { hovering = true; if (!pinned) { show(i); } });
    });
    var list = $(".trace__steps", root);
    list.addEventListener("mouseleave", function () { hovering = false; });
    list.addEventListener("focusout", function () { hovering = false; });

    show(0);
    if (!reduceMotion) {
      timer = setInterval(tick, 2800);
      if ("IntersectionObserver" in window) {   // only animate while on screen
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(root);
      }
    }
  }

  $("#top").innerHTML =
    '<div class="wrap hero__grid">' +
      '<div class="hero__copy">' +
        '<p class="eyebrow hero__in"><span class="eyebrow__dot" aria-hidden="true"></span>' + esc(H.eyebrow) + "</p>" +
        '<h1 class="hero__title hero__in" id="heroTitle">' + rich(H.headline) + "</h1>" +
        '<p class="hero__lead hero__in">' + esc(H.lead) + "</p>" +
        '<div class="hero__cta hero__in">' +
          '<a class="btn btn--primary" href="#work">' + esc(H.primaryCta) + ICON.arrow + "</a>" +
          '<a class="btn btn--ghost" href="mailto:' + esc(P.email) + '">' + ICON.mail + esc(H.secondaryCta) + "</a>" +
        "</div>" +
        '<ul class="hero__links hero__in">' + linksRow + "</ul>" +
        '<p class="hero__employers hero__in">' + esc(H.employers) + "</p>" +
      "</div>" +

      traceHtml(T, "heroTrace", "hero__in hero__in--late") +
    "</div>";
  initTrace($("[data-trace]", $("#top")), T);

  /* ---------- work ---------- */
  var W = S.work, F = W.featured;
  var specsHtml = F.specs.map(function (s) {
    return "<div><dt>" + esc(s.k) + "</dt><dd>" + esc(s.v) + "</dd></div>";
  }).join("");
  var otherHtml = W.others.map(function (o) {
    return '<article class="card reveal">' +
      '<p class="kicker">' + esc(o.kicker) + "</p>" +
      '<h3 class="card__title">' + esc(o.title) + "</h3>" +
      '<p class="card__text">' + esc(o.summary) + "</p>" +
      (o.tags && o.tags.length ? '<ul class="tags">' + o.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
      (o.links && o.links.length ? '<div class="card__links">' + o.links.map(function (l) { return linkTag(l); }).join("") + "</div>" : "") +
      "</article>";
  }).join("");

  $("#work").innerHTML = '<div class="wrap">' +
    sectionHead("workTitle", W.heading, W.intro) +
    '<article class="feature reveal">' +
      '<div class="feature__main">' +
        '<p class="kicker">' + esc(F.kicker) + "</p>" +
        '<h3 class="feature__title">' + esc(F.title) + "</h3>" +
        '<p class="feature__summary">' + esc(F.summary) + "</p>" +
        '<div class="card__links">' + F.links.map(function (l) { return linkTag(l); }).join("") + "</div>" +
        '<dl class="feature__specs">' + specsHtml + "</dl>" +
      "</div>" +
      '<div class="feature__trace">' + traceHtml(F.trace, "kmcTrace", "trace--inset") + "</div>" +
    "</article>" +
    '<div class="cards">' + otherHtml + "</div>" +
  "</div>";
  initTrace($("[data-trace]", $("#work")), F.trace);

  /* ---------- experience ---------- */
  var E = S.experience;
  $("#experience").innerHTML = '<div class="wrap">' +
    sectionHead("experienceTitle", E.heading, E.intro) +
    '<ol class="timeline">' + E.jobs.map(function (j, i) {
      return '<li class="job reveal' + (i === 0 ? " job--now" : "") + '">' +
        '<div class="job__when"><span class="job__period">' + esc(j.period) + "</span></div>" +
        '<div class="job__body">' +
          '<h3 class="job__role">' + esc(j.role) + "</h3>" +
          '<p class="job__company">' + esc(j.company) + "</p>" +
          '<p class="job__summary">' + esc(j.summary) + "</p>" +
          '<ul class="job__points">' + j.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        "</div></li>";
    }).join("") + "</ol></div>";

  /* ---------- skills ---------- */
  var K = S.skills;
  $("#skills").innerHTML = '<div class="wrap">' +
    sectionHead("skillsTitle", K.heading, K.intro) +
    '<div class="skills">' + K.groups.map(function (g) {
      return '<div class="skillgroup reveal"><h3 class="skillgroup__title">' + esc(g.title) + "</h3><ul>" +
        g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
    }).join("") + "</div></div>";

  /* ---------- about ---------- */
  var A = S.about, ED = A.education;
  $("#about").innerHTML = '<div class="wrap about">' +
    '<aside class="badge reveal" aria-label="Profile">' +
      '<span class="badge__slot" aria-hidden="true"></span>' +
      '<img class="badge__photo" src="' + safeUrl(P.photo) + '" alt="Portrait of ' + esc(P.name) + '" width="400" height="400" loading="lazy">' +
      '<p class="badge__name">' + esc(P.name) + "</p>" +
      '<p class="badge__role">' + esc(P.role) + " · " + esc(P.company) + "</p>" +
      '<p class="badge__meta">' + esc(P.location) + "</p>" +
    "</aside>" +
    '<div class="about__body">' +
      sectionHead("aboutTitle", A.heading) +
      A.paragraphs.map(function (p) { return '<p class="about__p reveal">' + esc(p) + "</p>"; }).join("") +
      '<dl class="principles">' + A.principles.map(function (p) {
        return '<div class="reveal"><dt>' + esc(p.title) + "</dt><dd>" + esc(p.text) + "</dd></div>";
      }).join("") + "</dl>" +
      '<div class="edu reveal">' +
        '<p class="kicker">Education</p>' +
        '<p class="edu__school">' + esc(ED.school) + "</p>" +
        '<p class="edu__degree">' + esc(ED.degree) + "</p>" +
        '<ul class="edu__notes">' + ED.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" +
      "</div>" +
    "</div></div>";

  /* ---------- contact + footer ---------- */
  var C = S.contact;
  $("#contact").innerHTML = '<div class="wrap contact__inner">' +
    '<h2 class="contact__title" id="contactTitle">' + esc(C.heading) + "</h2>" +
    '<p class="contact__text">' + esc(C.text) + "</p>" +
    '<div class="contact__mail">' +
      '<a class="contact__email" href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a>" +
      '<button type="button" class="copy" id="copyEmail" aria-label="Copy email address">' + ICON.copy + "<span>Copy</span></button>" +
    "</div>" +
    '<ul class="contact__links">' +
      '<li><a class="btn btn--light" href="' + safeUrl(L.linkedin) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + "LinkedIn</a></li>" +
      '<li><a class="btn btn--light" href="' + safeUrl(L.github) + '" target="_blank" rel="noopener noreferrer">' + ICON.github + "GitHub</a></li>" +
      (P.phone ? '<li><a class="btn btn--light" href="tel:' + esc(P.phone.replace(/[^+\d]/g, "")) + '">' + esc(P.phone) + "</a></li>" : "") +
      (P.resume ? '<li><a class="btn btn--light" href="' + safeUrl(P.resume) + '" target="_blank" rel="noopener">' + ICON.file + "Résumé (PDF)</a></li>" : "") +
    "</ul></div>";

  $("#footer").innerHTML = '<div class="wrap footer__inner"><p>© ' + new Date().getFullYear() + " " + esc(P.name) + "</p><p>" + esc(C.footerNote) + "</p></div>";
  $("#navCta").setAttribute("href", "#contact");

  var toast = $("#toast"), toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }
  $("#copyEmail").addEventListener("click", function () {
    function done() { showToast("Email address copied"); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = P.email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { showToast("Copy failed. Select the address instead."); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(P.email).then(done, fallback);
    } else { fallback(); }
  });

  /* ---------- scroll behaviour ---------- */
  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    // current section in nav
    var linkFor = {};
    $$("[data-nav]").forEach(function (a) { linkFor[a.getAttribute("data-nav")] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(linkFor).forEach(function (k) { linkFor[k].classList.toggle("is-current", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navItems.forEach(function (n) { var s = document.getElementById(n.id); if (s) { spy.observe(s); } });

    // reveal on scroll
    if (!reduceMotion) {
      document.documentElement.classList.add("js-reveal");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    }
  }
})();
