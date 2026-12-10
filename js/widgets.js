/* ERASE CV — widgets: live mini-demos inside the bento tiles, the 3D ring, portal art. */
(function () {
  "use strict";
  var E = window.ERASE, $ = E.$, $$ = E.$$, clamp = E.clamp, reduce = E.reduce;
  var live = [];                       // stop() callbacks of the currently mounted demos
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function inView(el) { var b = el.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight; }

  /* a loop helper that pauses while its element is off screen and stops on unmount */
  function loop(el, fn) {
    var alive = true;
    (async function () { while (alive) { if (inView(el) && !document.hidden) await fn(); else await wait(400); } })();
    return function () { alive = false; };
  }

  /* ---------- portal art (hub) ---------- */
  function portalArt() {
    $$("[data-art=code]").forEach(function (el) {
      var L = ['<span class="c"># mustafa.py</span>', '<span class="k">import</span> erase', 'bot = erase.<span class="s">telegram</span>(token)', '<span class="k">@bot</span>.on(<span class="s">"/start"</span>)', '<span class="k">async def</span> hello(msg):', '    <span class="k">await</span> msg.reply(<span class="s">"..."</span>)', '', 'ai = erase.<span class="s">agent</span>(model)', 'bot.run(ai)'];
      el.innerHTML = '<div class="art-code">' + L.map(function (l, i) { return '<span style="--i:' + i + '">' + l + "</span>"; }).join("") + "</div>";
    });
    $$("[data-art=lens]").forEach(function (el) {
      var blades = "";
      for (var i = 0; i < 6; i++) { var a = i * 60; blades += '<path d="M100 100 L' + (100 + 40 * Math.cos((a - 90) * Math.PI / 180)).toFixed(1) + " " + (100 + 40 * Math.sin((a - 90) * Math.PI / 180)).toFixed(1) + " L" + (100 + 92 * Math.cos((a - 60) * Math.PI / 180)).toFixed(1) + " " + (100 + 92 * Math.sin((a - 60) * Math.PI / 180)).toFixed(1) + '" stroke="rgba(255,255,255,.5)" stroke-width="1.5" fill="none"/>'; }
      el.innerHTML = '<div class="art-lens"><svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="96" stroke="rgba(255,255,255,.7)" stroke-width="2"/><circle cx="100" cy="100" r="84" stroke="rgba(255,255,255,.35)" stroke-width="1"/>' + blades + '<polygon points="100,60 134.6,80 134.6,120 100,140 65.4,120 65.4,80" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="2"/></svg></div>';
    });
  }

  /* ---------- demos ---------- */
  var D = {};

  D.python = function (el) {
    var lines = [
      '<span class="c"># agent.py</span>',
      '<span class="k">from</span> erase <span class="k">import</span> ai',
      'agent = ai.<span class="f">Agent</span>(<span class="s">"assistant"</span>)',
      '',
      '<span class="k">@agent.tool</span>',
      '<span class="k">def</span> <span class="f">solve</span>(task):',
      '    plan = agent.<span class="f">think</span>(task)',
      '    <span class="k">return</span> agent.<span class="f">run</span>(plan)'
    ];
    el.innerHTML = '<div class="code"><div class="dots"><i></i><i></i><i></i></div><div class="cl"></div></div>';
    var box = $(".cl", el);
    return loop(el, async function () {
      var html = "";
      for (var i = 0; i < lines.length; i++) { html += lines[i] + "\n"; box.innerHTML = html + '<span class="caret"></span>'; await wait(reduce ? 0 : 420); }
      await wait(2800); box.innerHTML = ""; await wait(500);
    });
  };

  D.bots = function (el) {
    el.innerHTML = '<div class="chat"></div>'; var chat = $(".chat", el);
    function add(cls, html) { var m = document.createElement("div"); m.className = "msg " + cls; m.innerHTML = html; chat.appendChild(m); return m; }
    function typing() { var m = add("bot", '<div class="typing"><i></i><i></i><i></i></div>'); return m; }
    var t = E.t;
    return loop(el, async function () {
      chat.innerHTML = "";
      await wait(500); add("me", '<bdi dir="ltr">' + t("m.demo.bot.user") + "</bdi>");
      await wait(500); var ty = typing(); await wait(900); ty.remove();
      add("bot", t("m.demo.bot.reply") + '<div class="kb"><b>' + t("m.demo.bot.b1") + "</b><b>" + t("m.demo.bot.b2") + "</b></div>");
      await wait(1200); add("me", t("m.demo.bot.user2"));
      await wait(500); ty = typing(); await wait(900); ty.remove();
      add("bot", t("m.demo.bot.reply2")); await wait(3200);
    });
  };

  D.web = function (el) {
    var s = '<div class="web"><div class="web-bar"><i></i><i></i><i></i><b></b></div><div class="web-body"><i class="h" style="--i:0"></i>';
    for (var i = 1; i <= 4; i++) s += '<i class="b" style="--i:' + i + '"></i>';
    s += '<i style="--i:5"></i><i style="--i:6"></i></div><span class="web-cursor"></span></div>';
    el.innerHTML = s; return function () {};
  };

  D.prompt = function (el) {
    el.innerHTML = '<div class="prompt"><div class="pbox"><small></small><span class="pt"></span></div><div class="pbox out"><small></small><div class="bars"><i style="--w:1"></i><i style="--w:.82"></i><i style="--w:.6"></i></div></div></div>';
    var sm = $$("small", el), pt = $(".pt", el), bars = $$(".bars i", el);
    sm[0].textContent = E.t("m.demo.prompt.label"); sm[1].textContent = E.t("m.demo.prompt.out");
    var txt = E.t("m.demo.prompt.text");
    return loop(el, async function () {
      bars.forEach(function (b) { b.classList.remove("on"); }); pt.textContent = "";
      for (var i = 1; i <= txt.length; i++) { pt.textContent = txt.slice(0, i); await wait(reduce ? 0 : 38); }
      await wait(300);
      for (var j = 0; j < bars.length; j++) { bars[j].classList.add("on"); await wait(350); }
      await wait(2600);
    });
  };

  D.vibe = function (el) {
    el.innerHTML = '<div class="vibe"><div class="vibe-card"><small></small><span>ERASE</span></div><input class="vibe-range" type="range" min="0" max="100" value="12" aria-label="vibe"><div class="vibe-label"></div></div>';
    var card = $(".vibe-card", el), range = $(".vibe-range", el), label = $(".vibe-label", el), small = $("small", el);
    var P = [{ h: 225, r: 26, b: 12, a: .5, bd: .45 }, { h: 12, r: 3, b: 0, a: .95, bd: .9 }, { h: 160, r: 44, b: 18, a: .42, bd: .3 }];
    function apply(v) {
      var x = v / 50, i = Math.min(1, Math.floor(x)), f = x - i, a = P[i], b = P[i + 1] || P[2];
      function m(k) { return a[k] + (b[k] - a[k]) * f; }
      card.style.setProperty("--vh", m("h")); card.style.setProperty("--vr", m("r") + "px"); card.style.setProperty("--vb", m("b") + "px");
      card.style.setProperty("--va", m("a")); card.style.setProperty("--vbd", m("bd"));
      var idx = v < 25 ? 1 : v < 75 ? 2 : 3; label.textContent = E.t("m.demo.vibe." + idx); small.textContent = E.t("m.demo.vibe.label");
    }
    range.addEventListener("input", function () { apply(+range.value); touched = true; });
    var touched = false; apply(12);
    return loop(el, async function () {
      if (touched) { await wait(1000); return; }
      for (var v = 12; v <= 88 && !touched; v += 1) { range.value = v; apply(v); await wait(38); }
      for (var u = 88; u >= 12 && !touched; u -= 1) { range.value = u; apply(u); await wait(38); }
    });
  };

  D.net = function (el) {
    var cv = document.createElement("canvas"); cv.className = "net"; el.appendChild(cv); var c = cv.getContext("2d");
    var W, H, nodes = [], edges = [], pulses = [], mx = -999, my = -999, alive = true, raf;
    function layout() {
      var b = el.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.width = b.width * d; H = cv.height = b.height * d; c.setTransform(d, 0, 0, d, 0, 0); W /= d; H /= d;
      var L = [4, 6, 7, 6, 3]; nodes = []; edges = [];
      L.forEach(function (n, li) { for (var i = 0; i < n; i++) nodes.push({ l: li, x: W * (.1 + li * .8 / (L.length - 1)), y: H * (.14 + (i + .5) * .72 / n), p: 0 }); });
      nodes.forEach(function (a, i) { nodes.forEach(function (b, j) { if (b.l === a.l + 1) edges.push([i, j]); }); });
    }
    layout(); var ro = new ResizeObserver(layout); ro.observe(el);
    el.addEventListener("pointermove", function (e) { var b = el.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
    el.addEventListener("pointerleave", function () { mx = my = -999; });
    function draw() {
      if (!alive) return; raf = requestAnimationFrame(draw);
      if (!inView(el)) return;
      c.clearRect(0, 0, W, H);
      c.lineWidth = 1;
      edges.forEach(function (e) { var a = nodes[e[0]], b = nodes[e[1]]; c.strokeStyle = "rgba(255,255,255,.12)"; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); });
      if (Math.random() < (reduce ? 0 : .12)) { var e0 = edges[(Math.random() * edges.length) | 0]; pulses.push({ e: e0, t: 0 }); }
      pulses = pulses.filter(function (p) {
        p.t += .018; var a = nodes[p.e[0]], b = nodes[p.e[1]];
        var x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        c.fillStyle = "rgba(255,255,255,.95)"; c.beginPath(); c.arc(x, y, 2.6, 0, 6.3); c.fill();
        if (p.t >= 1) { nodes[p.e[1]].p = 1; var nx = edges.filter(function (q) { return q[0] === p.e[1]; }); if (nx.length && Math.random() < .8) pulses.push({ e: nx[(Math.random() * nx.length) | 0], t: 0 }); return false; }
        return true;
      });
      nodes.forEach(function (n) {
        var dx = n.x - mx, dy = n.y - my, near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 90);
        n.p *= .94; var g = Math.max(n.p, near);
        c.fillStyle = "rgba(255,255,255," + (.35 + g * .65) + ")"; c.beginPath(); c.arc(n.x, n.y, 4 + g * 5, 0, 6.3); c.fill();
        if (g > .05) { c.strokeStyle = "rgba(255,255,255," + (g * .5) + ")"; c.beginPath(); c.arc(n.x, n.y, 9 + g * 10, 0, 6.3); c.stroke(); }
      });
    }
    draw();
    return function () { alive = false; cancelAnimationFrame(raf); ro.disconnect(); cv.remove(); };
  };

  D.timeline = function (el) {
    var rows = [
      [[.02, .26, "#35E3C0", "#0FA88A"], [.3, .22, "#FFC247", "#E08A10"], [.56, .4, "#FF8A5C", "#D93A18"]],
      [[.08, .34, "#FFF1E6", "#C9B9A8"], [.46, .3, "#FF8A5C", "#9B1D08"], [.8, .16, "#35E3C0", "#0FA88A"]],
      [[.0, .5, "#FFC247", "#B8730A"], [.54, .44, "#FFF1E6", "#C9B9A8"]],
      [[.12, .18, "#35E3C0", "#0FA88A"], [.34, .24, "#FF8A5C", "#D93A18"], [.62, .3, "#FFC247", "#E08A10"]]
    ];
    var s = '<div class="tl"><div class="tl-head"><span>00:00:00</span><span>00:00:24</span></div><div class="tl-tracks">';
    rows.forEach(function (r) { s += '<div class="tl-row">' + r.map(function (c) { return '<i class="tl-clip" style="inset-inline-start:' + c[0] * 100 + "%;width:" + c[1] * 100 + "%;--c1:" + c[2] + ";--c2:" + c[3] + '"></i>'; }).join("") + "</div>"; });
    s += '<i class="tl-play"></i></div></div>'; el.innerHTML = s;
    var tr = $(".tl-tracks", el), ph = $(".tl-play", el), head = $(".tl-head span", el), p = 0, drag = false, alive = true, raf, t0 = performance.now();
    // the clips use inset-inline-start; the whole timeline is LTR so this is the left edge
    // playhead moves by transform and the timecode only rewrites when the frame number changes: no layout work per frame
    var tw = 0, lastF = -1;
    window.addEventListener("resize", function () { tw = 0; });
    function set(v) {
      p = clamp(v, 0, 1); tw = tw || tr.clientWidth;
      ph.style.transform = "translate3d(" + (p * tw).toFixed(1) + "px,0,0)";
      var f = Math.round(p * 24 * 25); if (f === lastF) return; lastF = f;
      head.textContent = "00:00:" + String(Math.floor(f / 25)).padStart(2, "0") + ":" + String(f % 25).padStart(2, "0");
    }
    function scrub(e) { var b = tr.getBoundingClientRect(); set((e.clientX - b.left) / b.width); }
    tr.addEventListener("pointerdown", function (e) { drag = true; tr.setPointerCapture(e.pointerId); scrub(e); });
    tr.addEventListener("pointermove", function (e) { if (drag) scrub(e); });
    tr.addEventListener("pointerup", function () { drag = false; });
    (function step(now) { if (!alive) return; raf = requestAnimationFrame(step); if (!drag && inView(el) && !reduce) set(((now - t0) / 7000) % 1); })(t0);
    return function () { alive = false; cancelAnimationFrame(raf); };
  };

  D.curve = function (el) {
    el.innerHTML = '<div class="curve"><svg viewBox="-20 -20 240 240"><rect x="0" y="0" width="200" height="200" rx="14" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.25)"/><path class="cp" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line class="l1" stroke="rgba(255,255,255,.5)"/><line class="l2" stroke="rgba(255,255,255,.5)"/><circle class="h1" r="9" fill="#FFC247" stroke="#fff" stroke-width="2" style="cursor:grab"/><circle class="h2" r="9" fill="#35E3C0" stroke="#fff" stroke-width="2" style="cursor:grab"/></svg><div class="track"><i class="ball"></i></div><div class="hint"></div></div>';
    $(".hint", el).textContent = E.t("k.demo.motion.hint");
    var svg = $("svg", el), ball = $(".ball", el), track = $(".track", el);
    var H = [{ x: .65, y: 0 }, { x: .25, y: 1.45 }], el1 = $(".h1", el), el2 = $(".h2", el), cp = $(".cp", el), l1 = $(".l1", el), l2 = $(".l2", el);
    function X(x) { return x * 200; } function Y(y) { return 200 - y * 200; }
    function draw() {
      cp.setAttribute("d", "M0 200 C" + X(H[0].x) + " " + Y(H[0].y) + " " + X(H[1].x) + " " + Y(H[1].y) + " 200 0");
      el1.setAttribute("cx", X(H[0].x)); el1.setAttribute("cy", Y(H[0].y)); el2.setAttribute("cx", X(H[1].x)); el2.setAttribute("cy", Y(H[1].y));
      l1.setAttribute("x1", 0); l1.setAttribute("y1", 200); l1.setAttribute("x2", X(H[0].x)); l1.setAttribute("y2", Y(H[0].y));
      l2.setAttribute("x1", 200); l2.setAttribute("y1", 0); l2.setAttribute("x2", X(H[1].x)); l2.setAttribute("y2", Y(H[1].y));
    }
    function drag(node, i) {
      node.addEventListener("pointerdown", function (e) {
        node.setPointerCapture(e.pointerId); e.preventDefault();
        function mv(ev) { var b = svg.getBoundingClientRect(), k = 240 / b.width; var x = (ev.clientX - b.left) * k - 20, y = (ev.clientY - b.top) * k - 20; H[i].x = clamp(x / 200, 0, 1); H[i].y = clamp((200 - y) / 200, -.6, 1.6); draw(); }
        function up() { node.removeEventListener("pointermove", mv); node.removeEventListener("pointerup", up); }
        node.addEventListener("pointermove", mv); node.addEventListener("pointerup", up);
      });
    }
    drag(el1, 0); drag(el2, 1); draw();
    var alive = true, to = false;
    (async function run() {
      while (alive) {
        if (!inView(el) || document.hidden) { await wait(400); continue; }
        var max = track.clientWidth - 20;
        ball.style.transition = "left 1.5s cubic-bezier(" + H[0].x + "," + H[0].y + "," + H[1].x + "," + H[1].y + ")";
        ball.style.left = (to ? 0 : max) + "px"; to = !to; await wait(1900);
      }
    })();
    return function () { alive = false; };
  };

  D.aperture = function (el) {
    var blades = "";
    for (var i = 0; i < 6; i++) blades += '<line class="bl" data-i="' + i + '" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>';
    el.innerHTML = '<div class="aperture"><svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="96" stroke="#fff" stroke-width="2.5"/><circle cx="100" cy="100" r="86" stroke="rgba(255,255,255,.3)"/>' + blades + '<polygon class="hx" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="2.5"/></svg><div class="ro"><span>f/<b class="fs">1.4</b></span><span>ISO <b class="iso">100</b></span><span>1/<b class="ss">500</b></span></div><i class="shut"></i></div>';
    var hx = $(".hx", el), bl = $$(".bl", el), fs = $(".fs", el), iso = $(".iso", el), ss = $(".ss", el), shut = $(".shut", el);
    var stops = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16], r = 60, tgt = 60, alive = true, raf, idx = 0, last = 0;
    function draw(rad, rot) {
      var pts = [], i;
      for (i = 0; i < 6; i++) { var a = (i * 60 - 90 + rot) * Math.PI / 180; pts.push([100 + rad * Math.cos(a), 100 + rad * Math.sin(a)]); }
      hx.setAttribute("points", pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "));
      bl.forEach(function (l, k) { var a2 = (k * 60 - 60 + rot) * Math.PI / 180; l.setAttribute("x1", pts[k][0].toFixed(1)); l.setAttribute("y1", pts[k][1].toFixed(1)); l.setAttribute("x2", (100 + 86 * Math.cos(a2)).toFixed(1)); l.setAttribute("y2", (100 + 86 * Math.sin(a2)).toFixed(1)); });
    }
    function next(manual) {
      idx = (idx + 1) % stops.length; var f = stops[idx]; tgt = 62 - idx * 6.4;
      fs.textContent = f; ss.textContent = [500, 500, 250, 250, 125, 125, 60, 60][idx]; iso.textContent = 100 * Math.pow(2, Math.floor(idx / 2));
      if (manual) { shut.classList.remove("go"); void shut.offsetWidth; shut.classList.add("go"); }
    }
    el.addEventListener("click", function () { next(true); });
    (function step(now) { if (!alive) return; raf = requestAnimationFrame(step); if (!inView(el)) return; if (!reduce && now - last > 2200) { last = now; next(false); } r += (tgt - r) * .08; draw(r, (now / 60) % 360 * .15); })(0);
    return function () { alive = false; cancelAnimationFrame(raf); };
  };

  D.grade = function (el) {
    el.innerHTML = '<div class="grade"><div class="img"></div><div class="after"><div class="img"></div></div><i class="bar"></i><span class="tag l"></span><span class="tag r"></span></div>';
    var g = $(".grade", el), tl = $(".tag.l", el), tr = $(".tag.r", el), alive = true, raf, user = false, d = false;
    tl.textContent = E.t("k.demo.grade.before"); tr.textContent = E.t("k.demo.grade.after");
    var after = $(".after", el), afterImg = $(".after .img", el), bar = $(".bar", el), gw = 0;
    function setX(p) {
      gw = gw || g.clientWidth; var x = (clamp(p, 0, 1) * gw).toFixed(1);
      after.style.transform = "translate3d(" + x + "px,0,0)";
      afterImg.style.transform = "translate3d(" + (-x) + "px,0,0)";
      bar.style.transform = "translate3d(" + x + "px,0,0)";
    }
    window.addEventListener("resize", function () { gw = 0; });
    function mv(e) { var b = g.getBoundingClientRect(); setX((e.clientX - b.left) / b.width); }
    g.addEventListener("pointerdown", function (e) { d = user = true; g.setPointerCapture(e.pointerId); mv(e); });
    g.addEventListener("pointermove", function (e) { if (d) mv(e); });
    g.addEventListener("pointerup", function () { d = false; });
    setX(.5);
    (function step(now) { if (!alive) return; raf = requestAnimationFrame(step); if (!user && inView(el) && !reduce) setX(.5 + .38 * Math.sin(now / 1400)); })(0);
    return function () { alive = false; cancelAnimationFrame(raf); };
  };

  function mountDemos() {
    live.forEach(function (s) { try { s(); } catch (e) {} }); live = [];
    $$("[data-demo]").forEach(function (el) {
      var k = el.getAttribute("data-demo"); el.innerHTML = "";
      if (D[k]) live.push(D[k](el));
    });
  }

  /* ---------- 3D ring ---------- */
  function mountRings() {
    $$("[data-ring]").forEach(function (ring) {
      var kind = ring.getAttribute("data-ring"), track = $(".ring-track", ring), items = [];
      track.innerHTML = "";
      if (kind === "tools") {
        window.ERASE_TOOLS.forEach(function (t) { var d = document.createElement("div"); d.className = "ring-item glass"; d.textContent = t; items.push(d); });
      } else {
        var works = window.ERASE_WORKS && window.ERASE_WORKS.length ? window.ERASE_WORKS : null;
        var fr = ["linear-gradient(160deg,#FF8A5C,#7A1608)", "linear-gradient(160deg,#35E3C0,#0B4F45)", "linear-gradient(160deg,#FFC247,#9B1D08)", "linear-gradient(160deg,#FF4A24,#2E0B07)", "linear-gradient(160deg,#FFF1E6,#C25A3A)", "linear-gradient(160deg,#35E3C0,#FF4A24)"];
        var kinds = ["photo", "edit", "motion", "photo", "edit", "motion"], tc = ["f/2.8  1/250", "REC 00:00:12", "24 fps", "f/1.8  1/500", "REC 00:01:04", "60 fps"];
        var n = works ? works.length : 6;
        for (var i = 0; i < n; i++) {
          var w = works ? works[i] : null, kd = w ? (w.kind || "photo") : kinds[i], d = document.createElement("div");
          d.className = "ring-item glass"; d.style.setProperty("--fr", fr[i % fr.length]);
          var media = "";
          if (w && w.type === "video") media = '<video src="' + w.src + '" poster="' + (w.poster || "") + '" muted loop playsinline></video>';
          else if (w) media = '<img src="' + w.src + '" alt="" loading="lazy">';
          d.innerHTML = '<div class="frame">' + media + "<b>" + (w ? "" : tc[i]) + "</b><span>" + E.t("k.work.kind." + kd) + "</span></div>";
          if (w && w.type === "video") { (function (dd) { dd.addEventListener("pointerenter", function () { var v = dd.querySelector("video"); v && v.play(); }); dd.addEventListener("pointerleave", function () { var v = dd.querySelector("video"); v && v.pause(); }); })(d); }
          items.push(d);
        }
      }
      items.forEach(function (d) { track.appendChild(d); });
      var n2 = items.length, ry = 0, vel = 0, drag = false, lastX = 0, R = 0;
      function layout() {
        var w = track.clientWidth; R = Math.round((w / 2 + 14) / Math.tan(Math.PI / n2));
        items.forEach(function (d, i) { d.style.transform = "rotateY(" + (i * 360 / n2) + "deg) translateZ(" + R + "px)"; d.style.backfaceVisibility = "hidden"; });
      }
      layout(); window.addEventListener("resize", layout);
      ring.addEventListener("pointerdown", function (e) { drag = true; lastX = e.clientX; ring.classList.add("drag"); ring.setPointerCapture(e.pointerId); });
      ring.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - lastX; lastX = e.clientX; vel = dx * .35; ry += vel; });
      function up() { drag = false; ring.classList.remove("drag"); }
      ring.addEventListener("pointerup", up); ring.addEventListener("pointercancel", up);
      var dirSign = document.documentElement.dir === "rtl" ? -1 : 1;
      E.tick(function (now, dt) {
        if (!inView(ring)) return;
        if (!drag) { ry += vel; vel *= .94; if (Math.abs(vel) < .02) ry += (reduce ? 0 : 7 * dt) * dirSign; }
        track.style.transform = "translateZ(" + (-R) + "px) rotateY(" + ry.toFixed(2) + "deg)";
      });
    });
  }

  function mountAll() { portalArt(); mountDemos(); }
  E.onReady(function () { mountAll(); mountRings(); });
  E.onLang(function () { portalArt(); mountDemos(); $$("[data-ring=works]").forEach(function () {}); rebuildWorksLabels(); });
  function rebuildWorksLabels() {
    $$("[data-ring=works] .ring-item").forEach(function (d, i) {
      var kinds = ["photo", "edit", "motion", "photo", "edit", "motion"], w = window.ERASE_WORKS && window.ERASE_WORKS[i], kd = w ? (w.kind || "photo") : kinds[i % 6];
      var s = d.querySelector(".frame span"); if (s) s.textContent = E.t("k.work.kind." + kd);
    });
  }
})();
