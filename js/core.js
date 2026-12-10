/* ERASE CV — core: language, loader, page transitions, cursor, dock, palette, scroll effects.
   Plain script (no modules) so the site also works when opened straight from a folder. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement, body = doc.body;
  var PAGE = root.getAttribute("data-page");
  var I18N = window.ERASE_I18N, CONTACT = window.ERASE_CONTACT;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function sess(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; }
  }

  var ERASE = window.ERASE = {
    page: PAGE, reduce: reduce, fine: fine, lang: "ar",
    _langCbs: [], _readyCbs: [], _ticks: [], isReady: false,
    t: function (k) { var d = I18N[ERASE.lang]; return d[k] != null ? d[k] : k; },
    onLang: function (fn) { ERASE._langCbs.push(fn); },
    onReady: function (fn) { if (ERASE.isReady) fn(); else ERASE._readyCbs.push(fn); },
    tick: function (fn) { ERASE._ticks.push(fn); },
    $: $, $$: $$, clamp: clamp
  };

  /* ---------- language ---------- */
  function splitWords(el) {
    var txt = el.getAttribute("data-text") || el.textContent;
    el.setAttribute("data-text", txt);
    el.setAttribute("aria-label", txt);
    var toks = txt.split(/\s+/), groups = [];
    toks.forEach(function (t) {   // keep adjacent Latin words together so RTL doesn't reverse "Vibe Coding"
      var last = groups[groups.length - 1];
      if (last && /[A-Za-z0-9]$/.test(last) && /^[A-Za-z]/.test(t)) groups[groups.length - 1] = last + " " + t; else groups.push(t);
    });
    el.innerHTML = groups.map(function (w) { return '<span class="w" aria-hidden="true">' + w + "</span>"; }).join(" ");
    el._words = $$(".w", el);
  }
  /**
   * Cycles the hero roles with a "decrypt" effect: the old role scrambles into
   * random letters, then the new one resolves letter by letter. It fits the ERASE
   * idea (wipe what is there, write what comes next) without any library.
   */
  var GLYPHS = {
    ar: "ابتثجحخدذرزسشصضطظعغفقكلمنهوي",
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>"
  };
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function buildRotate(el) {
    var items = ERASE.t(el.getAttribute("data-t-src")).split("|");
    var pool = GLYPHS[ERASE.lang] || GLYPHS.en;
    clearInterval(el._timer); cancelAnimationFrame(el._raf);
    // screen readers get the full list once; the animated line is decoration
    el.innerHTML = '<span class="sr"></span><span class="dec" aria-hidden="true"></span>';
    $(".sr", el).textContent = items.join(" · ");
    var out = $(".dec", el), shown = "";
    function rnd() { return pool.charAt(Math.floor(Math.random() * pool.length)); }
    function decrypt(target) {
      var from = shown, len = Math.max(from.length, target.length), t0 = performance.now();
      var dur = 450 + target.length * 38, lastSwap = 0, noise = "";
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        // letters lock in reading order; the ones not locked yet keep flickering
        var locked = Math.floor(p * p * (target.length + 1));
        var size = Math.round(from.length + (target.length - from.length) * Math.min(1, p * 2));
        if (now - lastSwap > 55 || !noise) {
          lastSwap = now; noise = "";
          for (var i = 0; i < len; i++) noise += rnd();
        }
        var rest = "";
        for (var j = locked; j < size; j++) rest += target.charAt(j) === " " ? " " : noise.charAt(j);
        out.innerHTML = esc(target.slice(0, locked)) + (rest ? '<i class="dq">' + esc(rest) + "</i>" : "");
        if (p < 1) el._raf = requestAnimationFrame(step);
        else { out.textContent = target; shown = target; }
      })(t0);
    }
    el._i = 0;
    if (reduce) { out.textContent = items[0]; return; }
    decrypt(items[0]);
    el._timer = setInterval(function () {
      if (doc.hidden) return;
      el._i = (el._i + 1) % items.length;
      decrypt(items[el._i]);
    }, 3200);
  }
  function setLang(l, silent) {
    ERASE.lang = l;
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
    store("erase-lang", l);
    var d = I18N[l];
    $$("[data-t]").forEach(function (el) { var k = el.getAttribute("data-t"); if (d[k] != null) el.textContent = d[k]; });
    $$("[data-tp]").forEach(function (el) { el.placeholder = d[el.getAttribute("data-tp")] || ""; });
    $$("[data-list]").forEach(function (el) {
      el.innerHTML = (d[el.getAttribute("data-list")] || "").split("|").map(function (t) { return "<li>" + t + "</li>"; }).join("");
    });
    $$("[data-pc]").forEach(function (el) {
      var c = CONTACT[PAGE === "hub" ? "studio" : PAGE], k = el.getAttribute("data-pc");
      el.textContent = k === "whatsapp" ? "WhatsApp: +" + c.whatsapp : k === "instagram" ? "Instagram: @" + c.instagram : "Telegram: " + (c.telegram.charAt(0) === "+" ? "" : "@") + c.telegram;
    });
    $$("[data-words]").forEach(splitWords);
    $$("[data-rotate]").forEach(buildRotate);
    if (d["doc." + PAGE]) doc.title = d["doc." + PAGE];
    if (!silent) ERASE._langCbs.forEach(function (fn) { fn(l); });
    positionSwitch();
  }
  ERASE.setLang = setLang;

  /* ---------- contact links ---------- */
  (function () {
    var c = CONTACT[PAGE === "hub" ? "studio" : PAGE];
    $$("[data-contact]").forEach(function (a) {
      var k = a.getAttribute("data-contact");
      a.href = k === "whatsapp" ? "https://wa.me/" + c.whatsapp : k === "instagram" ? "https://instagram.com/" + c.instagram : "https://t.me/" + c.telegram;
    });
  })();

  /* ---------- header switch indicator ---------- */
  function positionSwitch() {
    var sw = $(".switch"); if (!sw) return;
    var cur = $('[data-page-link="' + PAGE + '"]', sw), ind = $(".switch-ind", sw);
    $$("a", sw).forEach(function (a) { a.classList.toggle("cur-page", a === cur); });
    if (!cur) return;
    /* offset* are layout pixels, so this stays right when the page is zoomed for 4K screens */
    ind.style.width = cur.offsetWidth + "px";
    ind.style.transform = "translateX(" + cur.offsetLeft + "px)";
  }
  window.addEventListener("resize", positionSwitch);
  if (doc.fonts) doc.fonts.ready.then(function () { positionSwitch(); });

  /* ---------- share + toast ----------
     Phones open the native share sheet (WhatsApp, Telegram...), so the visitor
     can pass the page on in one tap; elsewhere the link is copied instead. */
  var toastEl = null, toastT = 0;
  function toast(msg) {
    if (!toastEl) { toastEl = doc.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2400);
  }
  ERASE.toast = toast;
  doc.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-share]");
    if (!b) return;
    var url = location.href.split(/[?#]/)[0], data = { title: doc.title, text: (doc.querySelector('meta[name="description"]') || {}).content || doc.title, url: url };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    var done = function () { toast(ERASE.t("share.copied")); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt("", url); });
    else prompt("", url);
  });

  /* ---------- page transitions (curtain) ---------- */
  var curtain = $(".curtain");
  for (var ci = 0; ci < 7; ci++) { var ce = doc.createElement("i"); ce.style.setProperty("--i", ci); curtain.appendChild(ce); }
  var COLORS = { hub: "#0B0F2E", mustafa: "#2231FF", karar: "#FF4A24" };
  var leaving = false;
  function go(href, next) {
    if (leaving) return; // one page change at a time: extra taps can't restart the curtain
    leaving = true;
    if (reduce) { location.href = href; return; }
    curtain.style.setProperty("--cv", COLORS[next] || "#0B0F2E");
    curtain.className = "curtain on";
    sess("erase-nav", COLORS[next] || "#0B0F2E");
    setTimeout(function () { location.href = href; }, 950);
  }
  ERASE.go = go;
  doc.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-nav]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (a.getAttribute("data-next") === PAGE && !/print=1/.test(a.href)) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    e.preventDefault(); go(a.getAttribute("href"), a.getAttribute("data-next"));
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) { curtain.className = "curtain"; leaving = false; } });

  /* ---------- loader / ready ---------- */
  var fromNav = sess("erase-nav");
  var loader = $(".loader");
  function finishReady() {
    if (ERASE.isReady) return;
    ERASE.isReady = true;
    body.classList.remove("is-loading"); body.classList.add("ready");
    positionSwitch();
    ERASE._readyCbs.forEach(function (fn) { fn(); });
    var q = new URLSearchParams(location.search);
    if (q.get("print") === "1" && PAGE !== "hub") setTimeout(function () { window.print(); }, 1800);
  }
  /* the intro is a 3s piece: draw (0-1.1s), erase (1.1-1.85s), re-ink (1.85-2.3s),
     then the screen tears along the seam and the two halves leave (2.3-3s).
     The CSS plays the first part; this times the exit and the counter. */
  function runLoader() {
    ERASE.introOn = true;
    var num = $(".loader-num"), bar = $(".ld-bar i"), fontsOk = !doc.fonts, loadOk = doc.readyState === "complete", out = false;
    var HOLD = reduce ? 150 : 2300, t0 = null;
    doc.fonts && doc.fonts.ready.then(function () { fontsOk = true; });
    if (!loadOk) window.addEventListener("load", function () { loadOk = true; });
    setTimeout(function () { fontsOk = loadOk = true; }, 6000); // never trap a visitor behind the intro
    function leave() {
      if (out) return; out = true;
      bar.style.setProperty("--ld-p", 1); num.textContent = "100";
      ERASE.introOn = false;
      loader.classList.add("out");
      setTimeout(finishReady, 560);
      setTimeout(function () { loader.style.display = "none"; }, 900);
    }
    loader.addEventListener("click", function () { if (fontsOk) leave(); });
    (function step(now) {
      if (out) return;
      if (t0 === null) { if (window.__ldStart != null) t0 = window.__ldStart; else { requestAnimationFrame(step); return; } }
      var p = clamp((now - t0) / HOLD, 0, 1), e = 1 - Math.pow(1 - p, 2.2);
      var shown = (fontsOk && loadOk) ? e : Math.min(e, .94);
      bar.style.setProperty("--ld-p", shown.toFixed(4));
      num.textContent = shown >= 1 ? "100" : String(Math.round(shown * 100)).padStart(2, "0");
      if (shown >= 1) { leave(); return; }
      requestAnimationFrame(step);
    })(performance.now());
  }
  if (fromNav) {
    sess("erase-nav", null);
    loader.style.display = "none";
    curtain.style.setProperty("--cv", fromNav);
    curtain.className = "curtain hold";
    var uncover = function () {
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        curtain.className = "curtain off";
        root.classList.remove("from-nav");
        finishReady();
        setTimeout(function () { curtain.className = "curtain"; }, 1100);
      }); });
    };
    if (doc.fonts) doc.fonts.ready.then(function () { setTimeout(uncover, 120); }); else uncover();
  } else if (root.classList.contains("seen")) {
    // already saw the intro during this visit: no loader on reloads
    loader.style.display = "none";
    if (doc.fonts) doc.fonts.ready.then(finishReady); else finishReady();
  } else { sess("erase-seen", "1"); runLoader(); }

  /* ---------- init language (after DOM helpers exist) ---------- */
  var saved = store("erase-lang");
  setLang(saved === "en" || saved === "ar" ? saved : "ar", true);
  var langBtn = $("#lang");
  if (langBtn) langBtn.addEventListener("click", function () { setLang(ERASE.lang === "ar" ? "en" : "ar"); });

  /* ---------- cursor ---------- */
  if (fine && !reduce) {
    var cur = doc.createElement("div"); cur.className = "cur"; cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<i class="cur-dot"></i><i class="cur-ring"></i>';
    body.appendChild(cur); body.classList.add("has-cur");
    var dot = $(".cur-dot", cur), ring = $(".cur-ring", cur), mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY; cur.classList.add("show");
      var t = e.target.closest ? e.target.closest("a,button,[data-cursor],.ring,input,.tl-tracks,.grade,.curve svg") : null;
      ring.classList.toggle("big", !!(t && t.getAttribute("data-cursor") === "open"));
      ring.classList.toggle("mid", !!t && !(t.getAttribute("data-cursor") === "open"));
    }, { passive: true });
    doc.addEventListener("mouseleave", function () { cur.classList.remove("show"); });
    ERASE.tick(function () {
      rx += (mx - rx) * .2; ry += (my - ry) * .2;
      dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
    });
  }

  /* ---------- pointer effects: spotlight, tilt, magnet ---------- */
  doc.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var s = e.target.closest && e.target.closest("[data-spot]");
    if (s) { var r = s.getBoundingClientRect(), zx = r.width / (s.offsetWidth || r.width) || 1; s.style.setProperty("--mx", ((e.clientX - r.left) / zx) + "px"); s.style.setProperty("--my", ((e.clientY - r.top) / zx) + "px"); }
    var t = e.target.closest && e.target.closest("[data-tilt]");
    if (t && !reduce) {
      var b = t.getBoundingClientRect(), px = (e.clientX - b.left) / b.width - .5, py = (e.clientY - b.top) / b.height - .5;
      t.style.transform = "perspective(1200px) rotateX(" + (-py * 9).toFixed(2) + "deg) rotateY(" + (px * 11).toFixed(2) + "deg) translateZ(0)";
    }
    var m = e.target.closest && e.target.closest("[data-magnet]");
    if (m && !reduce) {
      var q = m.getBoundingClientRect();
      m.style.transform = "translate(" + ((e.clientX - q.left - q.width / 2) * .22).toFixed(1) + "px," + ((e.clientY - q.top - q.height / 2) * .3).toFixed(1) + "px)";
    }
  }, { passive: true });
  doc.addEventListener("pointerout", function (e) {
    var t = e.target.closest && e.target.closest("[data-tilt]");
    if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
    var m = e.target.closest && e.target.closest("[data-magnet]");
    if (m && !m.contains(e.relatedTarget)) m.style.transform = "";
  });

  /* ---------- reveal on scroll (headings wipe in, steps draw) ---------- */
  $$(".step").forEach(function (s, i) { s.style.setProperty("--si", i); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: .25, rootMargin: "0px 0px -8% 0px" });
    $$(".wipe,.step").forEach(function (el) { io.observe(el); });
  } else $$(".wipe,.step").forEach(function (el) { el.classList.add("in"); });

  /* ---------- portrait cards ----------
     Revealed once, the ERASE way: a window wipes across and a light bar rides its
     edge (transforms only). After that a mouse tilts the card with a glare that
     follows it; touch screens get a slow wallet-style sheen instead. */
  $$("[data-pcard]").forEach(function (card) {
    var img = card.querySelector("img"), shown = false;
    function show() { if (shown) return; shown = true; card.style.setProperty("--pcw", card.querySelector(".pc-media").offsetWidth + "px"); card.classList.add("in"); }
    if ("IntersectionObserver" in window && !reduce) {
      var pio = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { pio.disconnect(); if (img.complete) show(); else { img.addEventListener("load", show); img.addEventListener("error", show); setTimeout(show, 1500); } } });
      }, { threshold: .3 });
      pio.observe(card);
    } else show();
    if (!fine || reduce) return;
    var raf = 0, tx = 0, ty = 0;
    card.addEventListener("pointermove", function (e) {
      var b = card.getBoundingClientRect();
      tx = (e.clientX - b.left) / b.width - .5; ty = (e.clientY - b.top) / b.height - .5;
      if (!raf) raf = requestAnimationFrame(function () {
        raf = 0;
        card.style.setProperty("--rx", (-ty * 7).toFixed(2) + "deg"); card.style.setProperty("--ry", (tx * 9).toFixed(2) + "deg");
        card.style.setProperty("--gx", (50 + tx * 90).toFixed(1) + "%"); card.style.setProperty("--gy", (50 + ty * 90).toFixed(1) + "%");
      });
      card.classList.add("hov");
    });
    card.addEventListener("pointerleave", function () { card.classList.remove("hov"); card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
  });

  /* ---------- marquee with scroll-velocity ---------- */
  var marqs = $$("[data-marquee]").map(function (el, idx) {
    var items = el.getAttribute("data-items").split("|"), track = doc.createElement("div");
    track.className = "marq-track"; el.appendChild(track);
    var o = { el: el, track: track, items: items, pos: 0, W: 0, dir: el.classList.contains("rev") ? 1 : -1 };
    o.build = function () {
      var set = items.map(function (t) { return '<span class="marq-item">' + t + "</span>"; }).join("");
      track.innerHTML = set; o.W = track.scrollWidth || 1;
      track.innerHTML = new Array(Math.ceil((window.innerWidth + o.W) / o.W) + 1).join(set) + set;
    };
    o.build(); return o;
  });
  ERASE.onReady(function () { marqs.forEach(function (m) { m.build(); }); });
  window.addEventListener("resize", function () { marqs.forEach(function (m) { m.build(); }); });

  /* ---------- single rAF loop ---------- */
  var lastY = window.scrollY, vel = 0, lastT = performance.now(), wordEls = $$("[data-words]"), wordsY = -1;
  var dockLinks = $$(".dock a"), dockEl = $(".dock"), dockX = null;
  var pbar = $(".progress");
  function loop(now) {
    var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    var y = window.scrollY; vel += ((y - lastY) - vel) * .12; lastY = y;
    var h = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    if (pbar) pbar.style.setProperty("--p", clamp(y / h, 0, 1).toFixed(4));
    if (!reduce) marqs.forEach(function (m) {
      var inView = m.el.getBoundingClientRect(); if (inView.bottom < 0 || inView.top > window.innerHeight) return;
      m.pos += (m.dir * 70 + vel * 18 * (m.dir)) * dt * -1 * -1;
      var x = m.dir < 0 ? -(((m.pos * -1) % m.W + m.W) % m.W) : -(((m.pos) % m.W + m.W) % m.W);
      m.track.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
    });
    // scroll-linked word reveal: only recomputed when the page actually moved
    if (y !== wordsY) { wordsY = y; wordEls.forEach(function (el) {
      if (!el._words) return;
      var r = el.getBoundingClientRect(), vh = window.innerHeight;
      var p = clamp((vh * .82 - r.top) / (r.height + vh * .25), 0, 1), n = el._words.length;
      el._words.forEach(function (w, i) { w.style.setProperty("--o", clamp(p * (n + 6) - i, 0, 1).toFixed(2)); });
    }); }
    // dock magnification
    if (dockX !== null && fine) {
      dockLinks.forEach(function (a) {
        var b = a.getBoundingClientRect(), d = Math.abs(dockX - (b.left + b.width / 2));
        a.style.setProperty("--s", (1 + .5 * Math.max(0, 1 - d / 120)).toFixed(3));
      });
    }
    ERASE._ticks.forEach(function (fn) { fn(now, dt); });
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  if (dockEl) {
    dockEl.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") dockX = e.clientX; });
    dockEl.addEventListener("pointerleave", function () { dockX = null; dockLinks.forEach(function (a) { a.style.setProperty("--s", 1); }); });
  }
  if (!reduce) {
    // reduced-motion: leave words fully visible
  } else $$("[data-words]").forEach(function (el) { el.style.setProperty("--o", 1); (el._words || []).forEach(function (w) { w.style.setProperty("--o", 1); }); });

  /* ---------- dock: active section ---------- */
  var secs = dockLinks.map(function (a) { return doc.getElementById(a.getAttribute("data-dock")); });
  if ("IntersectionObserver" in window) {
    var dio = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        dockLinks.forEach(function (a) { a.classList.toggle("act", a.getAttribute("data-dock") === en.target.id); });
      });
    }, { threshold: .35 });
    secs.forEach(function (s) { if (s) dio.observe(s); });
  }

  /* ---------- print / CV ---------- */
  doc.addEventListener("click", function (e) {
    if (e.target.closest("[data-print]")) { e.preventDefault(); window.print(); }
  });

  /* ---------- command palette ---------- */
  var cmd = $("#cmd"), cin = $("#cmd-input"), clist = $("#cmd-list"), sel = 0, shown = [];
  function items() {
    var out = [], t = ERASE.t;
    out.push({ g: t("cmd.group.go"), label: t("nav.erase") + " — ERASE", icon: "home", run: function () { go("index.html", "hub"); } });
    out.push({ g: t("cmd.group.go"), label: t("nav.mustafa"), icon: "user", run: function () { go("mustafa.html", "mustafa"); } });
    out.push({ g: t("cmd.group.go"), label: t("nav.karar"), icon: "user", run: function () { go("karar.html", "karar"); } });
    dockLinks.forEach(function (a) {
      var id = a.getAttribute("data-dock"), ic = a.querySelector("use").getAttribute("href").slice(3);
      out.push({ g: t("cmd.group.go"), label: t("dock." + id), icon: ic, run: function () { var el = doc.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); } });
    });
    out.push({ g: t("cmd.group.do"), label: t("cmd.lang"), icon: "search", run: function () { setLang(ERASE.lang === "ar" ? "en" : "ar"); } });
    if (PAGE !== "hub") out.push({ g: t("cmd.group.do"), label: t("cmd.cv"), icon: "dl", run: function () { window.print(); } });
    var c = CONTACT[PAGE === "hub" ? "studio" : PAGE];
    out.push({ g: t("cmd.group.do"), label: t("contact.whatsapp"), icon: "wa", run: function () { window.open("https://wa.me/" + c.whatsapp, "_blank", "noopener"); } });
    out.push({ g: t("cmd.group.do"), label: t("contact.instagram"), icon: "ig", run: function () { window.open("https://instagram.com/" + c.instagram, "_blank", "noopener"); } });
    out.push({ g: t("cmd.group.do"), label: t("contact.telegram"), icon: "tg", run: function () { window.open("https://t.me/" + c.telegram, "_blank", "noopener"); } });
    return out;
  }
  function render() {
    var q = cin.value.trim().toLowerCase(), all = items(), last = "", html = "";
    shown = all.filter(function (i) { return !q || i.label.toLowerCase().indexOf(q) > -1; });
    sel = clamp(sel, 0, Math.max(0, shown.length - 1));
    shown.forEach(function (i, n) {
      if (i.g !== last) { html += '<li class="cmd-group">' + i.g + "</li>"; last = i.g; }
      html += '<li class="cmd-item' + (n === sel ? " sel" : "") + '" data-n="' + n + '"><svg class="ic"><use href="#i-' + i.icon + '"/></svg><span>' + i.label + "</span></li>";
    });
    clist.innerHTML = shown.length ? html : '<li class="cmd-empty">' + ERASE.t("cmd.empty") + "</li>";
    var s = $(".sel", clist); if (s) s.scrollIntoView({ block: "nearest" });
  }
  function openCmd() { cmd.hidden = false; cin.value = ""; sel = 0; render(); setTimeout(function () { cin.focus(); }, 30); }
  function closeCmd() { cmd.hidden = true; }
  function runSel() { var i = shown[sel]; if (i) { closeCmd(); setTimeout(i.run, 60); } }
  $("#cmd-open").addEventListener("click", openCmd);
  cmd.addEventListener("mousedown", function (e) { if (e.target === cmd) closeCmd(); });
  cin.addEventListener("input", function () { sel = 0; render(); });
  clist.addEventListener("click", function (e) { var li = e.target.closest(".cmd-item"); if (li) { sel = +li.getAttribute("data-n"); runSel(); } });
  doc.addEventListener("keydown", function (e) {
    var typing = /input|textarea/i.test((e.target.tagName || ""));
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); cmd.hidden ? openCmd() : closeCmd(); return; }
    if (cmd.hidden) return;
    if (e.key === "Escape") closeCmd();
    else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === "Enter") { e.preventDefault(); runSel(); }
  });
  ERASE.onLang(function () { if (!cmd.hidden) render(); });
})();
