/* ERASE CV — hero: a raymarched glass object that refracts the page's own headline.
   1) a 2D canvas paints the coloured world + the huge name (this is the "texture")
   2) a WebGL fragment shader raymarches a glass shape and refracts that texture
   3) a paper layer sits on top and gets erased (scripted, then by the pointer) */
(function () {
  "use strict";
  var E = window.ERASE, hero = E.$(".hero");
  if (!hero) return;
  var page = hero.getAttribute("data-hero");
  var glc = E.$(".hero-gl", hero), paper = E.$(".hero-paper", hero);
  var HERO = window.ERASE_HERO;
  var MODE = { hub: 0, mustafa: 1, karar: 2 }[page];

  var bgc = document.createElement("canvas"), bctx = bgc.getContext("2d");
  var W = 0, H = 0, scale = 1, gl = null, prog = null, tex = null, U = {};
  var drawn = false, minScale = 1, visible = true, mouse = { x: 0, y: 0, tx: 0, ty: 0 }, slow = 0, frames = 0;

  /* ---------- shader ---------- */
  var VS = "attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  var FS = [
    "precision highp float;",
    "varying vec2 vUv;",
    "uniform vec2 uRes,uMouse;uniform float uTime,uMode,uFit,uScroll,uOff;",
    "uniform sampler2D uTex;",
    "uniform vec3 uLo,uHi,uAcc,uAbs;",
    "mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}",
    "float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}",
    "float sdBox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}",
    "float sdTorus(vec3 p,vec2 t){vec2 q=vec2(length(p.xy)-t.x,p.z);return length(q)-t.y;}",
    "vec3 xf(vec3 p){",
    "  float k=uMode<.5?.55:1.;",
    "  float yaw=uMouse.x*.9*k+uTime*(uMode<.5?.08:.2)+uScroll*1.4;",
    "  float pit=-uMouse.y*.5*k+.15*sin(uTime*.4);",
    "  p.xz=rot(yaw)*p.xz;p.yz=rot(pit)*p.yz;return p;}",
    "float map(vec3 p0){",
    "  vec3 p=xf(p0);",
    "  if(uMode<.5){",
    "    float s=.55+.5*sin(uTime*.6);",
    "    vec3 a=vec3(-s,.08*sin(uTime*1.3),0.),b=vec3(s,-.08*sin(uTime*1.1),0.);",
    "    return smin(length(p-a)-.72,length(p-b)-.66,.6);",
    "  } else if(uMode<1.5){",
    "    float d1=sdBox(p,vec3(.7),.1);",
    "    vec3 q=p;q.xz=rot(.7854)*q.xz;q.xy=rot(.6155)*q.xy;",
    "    return max(d1,sdBox(q,vec3(.7),.1));",
    "  }",
    "  float ring=sdTorus(p,vec2(.8,.2));",
    "  float lens=max(length(p-vec3(0.,0.,-.9))-1.05,length(p-vec3(0.,0.,.9))-1.05);",
    "  return smin(ring,lens,.12);",
    "}",
    "vec3 nrm(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}",
    "vec3 env(vec3 d){",
    "  float h=d.y*.5+.5;",
    "  vec3 base=mix(uLo,uHi,h);",
    "  if(uMode<.5)base=mix(vec3(.13,.19,1.),vec3(1.,.29,.14),smoothstep(-.35,.35,d.x))*(.55+.55*h);",
    "  float k1=smoothstep(.35,.0,abs(d.x-.55))*smoothstep(.9,.2,abs(d.y-.1));",
    "  float k2=smoothstep(.5,.0,length(d.xy-vec2(-.5,.55)));",
    "  return base+vec3(1.)*k1*1.1+uAcc*k2*1.3;}",
    "vec3 bgAt(vec3 o,vec2 uv,float k,float asp){",
    "  vec2 u=uv+o.xy*k*vec2(1./asp,1.)*.5;",
    "  return texture2D(uTex,clamp(u,.002,.998)).rgb;}",
    "float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}",
    "void main(){",
    "  vec2 uv=vUv;float asp=uRes.x/uRes.y;",
    "  vec2 q=(uv*2.-1.-vec2(0.,uOff))*vec2(asp,1.);",
    "  q*=max(1.,1.5/asp)/(uFit*(1.+uScroll*.35));",
    "  vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(q,-3.));",
    "  vec3 col=texture2D(uTex,uv+vec2(uMouse.x*.012,uMouse.y*.008)).rgb;",
    "  float t=0.,hit=-1.;",
    "  for(int i=0;i<72;i++){float d=map(ro+rd*t);if(d<.0012){hit=t;break;}t+=d;if(t>9.)break;}",
    "  if(hit>0.){",
    "    vec3 p=ro+rd*hit,n=nrm(p);",
    "    float fres=pow(1.-clamp(dot(-rd,n),0.,1.),3.);",
    "    vec3 inD=refract(rd,n,1./1.5);",
    "    vec3 pi=p-n*.02;float ti=.01;",
    "    for(int i=0;i<40;i++){float d=-map(pi+inD*ti);if(d<.002)break;ti+=max(d,.01);}",
    "    vec3 pe=pi+inD*ti,ne=-nrm(pe);",
    "    vec3 o1=refract(inD,ne,1.5),o2=refract(inD,ne,1.55),o3=refract(inD,ne,1.62);",
    "    if(dot(o1,o1)<.01)o1=reflect(inD,ne);if(dot(o2,o2)<.01)o2=reflect(inD,ne);if(dot(o3,o3)<.01)o3=reflect(inD,ne);",
    "    float k=.3+.16*ti;",
    "    vec3 res=vec3(bgAt(o1,uv,k,asp).r,bgAt(o2,uv,k*1.04,asp).g,bgAt(o3,uv,k*1.08,asp).b);",
    "    vec3 ab=uAbs;",
    "    if(uMode<.5){vec3 pp=xf(pe);float s=.55+.5*sin(uTime*.6);float w=clamp(.5+(pp.x)/(2.*s+1.6)*1.1,0.,1.);ab=mix(vec3(.55,.45,.0),vec3(.0,.35,.8),w);}",
    "    res*=exp(-ab*ti*.9);",
    "    vec3 rf=reflect(rd,n);",
    "    float sp=pow(max(dot(rf,normalize(vec3(.5,.7,.6))),0.),90.)*1.3+pow(max(dot(rf,normalize(vec3(-.6,.2,.7))),0.),60.)*.6;",
    "    col=res*(1.-fres*.4)+env(rf)*fres*.7+vec3(sp);",
    "  }",
    "  col+=(hash(gl_FragCoord.xy+uTime)-.5)*.012;",
    "  gl_FragColor=vec4(col,1.);",
    "}"
  ].join("\n");

  var PAL = {
    hub:     { lo: [.1, .12, .5],  hi: [.9, .9, 1],   acc: [1, .4, .2],  abs: [.3, .3, .3] },
    mustafa: { lo: [.05, .08, .55], hi: [.5, .6, 1],  acc: [1, .35, .15], abs: [.5, .3, .02] },
    karar:   { lo: [.5, .1, .04],  hi: [1, .65, .45], acc: [.2, .9, .8], abs: [.02, .25, .5] }
  }[page];

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  function initGL() {
    try { gl = glc.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" }) || glc.getContext("experimental-webgl"); } catch (e) { gl = null; }
    if (!gl) return false;
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS);
    if (!v || !f) { gl = null; return false; }
    prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl = null; return false; }
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["uRes", "uMouse", "uTime", "uMode", "uFit", "uScroll", "uOff", "uTex", "uLo", "uHi", "uAcc", "uAbs"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(U.uTex, 0); gl.uniform1f(U.uMode, MODE);
    gl.uniform3fv(U.uLo, PAL.lo); gl.uniform3fv(U.uHi, PAL.hi); gl.uniform3fv(U.uAcc, PAL.acc); gl.uniform3fv(U.uAbs, PAL.abs);
    return true;
  }

  /* ---------- 2D texture: world + giant name ---------- */
  function wordInfo() {
    var ar = E.lang === "ar", word = HERO[page][ar ? "ar" : "en"];
    var kufi = ar && page !== "hub";
    return { word: word, kufi: kufi };
  }
  function fitFont(c, info, w, h) {
    var base = 200; c.font = (info.kufi ? "700 " : "900 ") + base + "px " + (info.kufi ? "Reem" : "Cine");
    var mw = c.measureText(info.word).width || 1;
    var target = w * (page === "hub" ? .78 : .72);
    return Math.min(base * target / mw, h * band.a * (info.kufi ? 1.25 : 1.2));
  }
  function drawWorld(c, w, h) {
    if (page === "hub") {
      var g = c.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "#2231FF"); g.addColorStop(.4995, "#2231FF"); g.addColorStop(.5005, "#FF4A24"); g.addColorStop(1, "#FF4A24");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    } else {
      var v = c.createLinearGradient(0, 0, 0, h);
      if (page === "mustafa") { v.addColorStop(0, "#2A3BFF"); v.addColorStop(1, "#1520B8"); } else { v.addColorStop(0, "#FF5A33"); v.addColorStop(1, "#D93612"); }
      c.fillStyle = v; c.fillRect(0, 0, w, h);
    }
    var r = c.createRadialGradient(w * .5, h * .18, 0, w * .5, h * .18, w * .7);
    r.addColorStop(0, "rgba(255,255,255,.22)"); r.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = r; c.fillRect(0, 0, w, h);
  }
  /* free band for the word: below the header, above the copy card / buttons */
  var band = { c: .4, a: .5 };
  function measureBand() {
    var hb = hero.getBoundingClientRect(), hh = Math.max(1, hb.height), top = 84, bot = hh * .62, lo = hh;
    [".hero-copy", ".hero-ctas"].forEach(function (sel) {
      var el = hero.querySelector(sel); if (!el) return;
      var r = el.getBoundingClientRect(); if (r.height) lo = Math.min(lo, r.top - hb.top);
    });
    if (lo < hh) bot = lo - 18;
    if (bot - top < hh * .18) bot = top + hh * .18;
    band = { c: (top + bot) / 2 / hh, a: (bot - top) / hh };
  }
  function wordPos(info, size, h) { return h * band.c + size * (info.kufi ? .24 : .36); }
  function drawBg() {
    var w = bgc.width, h = bgc.height, c = bctx, info = wordInfo();
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
    drawWorld(c, w, h);
    var size = fitFont(c, info, w, h);
    c.font = (info.kufi ? "700 " : "900 ") + size + "px " + (info.kufi ? "Reem" : "Cine");
    c.textAlign = "center"; c.textBaseline = "alphabetic"; c.direction = info.kufi ? "rtl" : "ltr";
    var y = wordPos(info, size, h);
    c.lineJoin = "round"; c.lineWidth = Math.max(2, size * .012);
    c.strokeStyle = "rgba(255,255,255,.28)"; c.strokeText(info.word, w / 2 + size * .02, y + size * .02);
    c.fillStyle = "#FFF1E3"; c.fillText(info.word, w / 2, y);
    if (gl) { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgc); }
    else { var c2 = glc.getContext("2d"); if (c2) c2.drawImage(bgc, 0, 0, glc.width, glc.height); }
  }

  /* ---------- paper (the thing that gets erased) ---------- */
  var pctx = paper.getContext("2d"), pdone = false, auto = null, last = null;
  function drawPaper() {
    var w = paper.width, h = paper.height, c = pctx, info = wordInfo();
    c.globalCompositeOperation = "source-over"; c.shadowBlur = 0; c.clearRect(0, 0, w, h);
    c.fillStyle = "#E8E3D6"; c.fillRect(0, 0, w, h);
    for (var i = 0; i < 2600; i++) {
      c.fillStyle = "rgba(" + (90 + (i % 40)) + ",80,60," + (Math.random() * .07).toFixed(3) + ")";
      c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    var size = fitFont(c, info, w, h);
    c.font = (info.kufi ? "700 " : "900 ") + size + "px " + (info.kufi ? "Reem" : "Cine");
    c.textAlign = "center"; c.direction = info.kufi ? "rtl" : "ltr"; c.lineJoin = "round";
    c.lineWidth = Math.max(1.5, size * .006); c.strokeStyle = "rgba(34,34,34,.7)";
    var y = wordPos(info, size, h);
    c.strokeText(info.word, w / 2, y);
    c.strokeStyle = "rgba(34,34,34,.18)";
    for (var k = 1; k < 4; k++) c.strokeText(info.word, w / 2 + k * size * .012, y + k * size * .012);
  }
  function stroke(x0, y0, x1, y1, r) {
    var c = pctx; c.globalCompositeOperation = "destination-out"; c.lineCap = "round"; c.lineJoin = "round";
    c.shadowColor = "#000"; c.shadowBlur = r * .5; c.lineWidth = r * 2; c.strokeStyle = "#000";
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  }
  function finishPaper() {
    if (pdone) return; pdone = true; paper.classList.add("gone");
    setTimeout(function () { paper.style.display = "none"; }, 1000);
  }
  function startAuto() {
    if (E.reduce) { finishPaper(); return; }
    var rows = 5, dur = 1700, t0 = performance.now(); auto = true; last = null;
    (function step(now) {
      var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      var f = e * rows, r = Math.min(rows - 1, Math.floor(f)), v = f - r;
      var w = paper.width, h = paper.height;
      var x = (r % 2 === 0 ? v : 1 - v) * (w * 1.16) - w * .08, y = (r + .5) / rows * h;
      var rad = h / rows * .78;
      if (last) stroke(last.x, last.y, x, y, rad);
      else stroke(x, y, x, y, rad);
      last = { x: x, y: y, auto: true };
      if (u < 1) requestAnimationFrame(step); else { auto = false; last = null; finishPaper(); }
    })(t0);
  }
  /* a mouse may scrub the paper only before the scripted erase starts; once it runs,
     nothing (a tap, a finger, a stray move) can break its path, so it always plays through */
  var lastP = null;
  hero.addEventListener("pointermove", function (e) {
    if (pdone || auto || e.pointerType !== "mouse" || !E.isReady) { lastP = null; return; }
    var b = hero.getBoundingClientRect(), s = paper.width / b.width;
    var x = (e.clientX - b.left) * s, y = (e.clientY - b.top) * s, rad = Math.min(paper.width, paper.height) * .07;
    if (lastP) stroke(lastP.x, lastP.y, x, y, rad); else stroke(x, y, x, y, rad);
    lastP = { x: x, y: y };
  }, { passive: true });

  /* ---------- sizing + loop ---------- */
  function draw() { if (gl) gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function resize() {
    W = hero.clientWidth; H = hero.clientHeight; measureBand();
    /* render at the screen's real resolution (up to 4K); the frame loop drops it if the GPU struggles */
    var zm = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    /* phones render at 2x: sharp on retina screens without the cost of a full 3x buffer */
    var dpr = Math.min((window.devicePixelRatio || 1) * zm, W < 700 ? 2 : 2.5);
    var px = W * H * dpr * dpr; if (px > 8.3e6) dpr *= Math.sqrt(8.3e6 / px);
    scale = dpr; minScale = Math.min(dpr, W < 700 ? 1.6 : 1);
    glc.width = bgc.width = Math.max(2, Math.round(W * dpr)); glc.height = bgc.height = Math.max(2, Math.round(H * dpr));
    if (!pdone) { paper.width = Math.round(W * Math.min(dpr, 2)); paper.height = Math.round(H * Math.min(dpr, 2)); drawPaper(); }
    if (gl) { gl.viewport(0, 0, glc.width, glc.height); gl.uniform2f(U.uRes, glc.width, glc.height); }
    drawBg(); draw();
  }
  var rto; window.addEventListener("resize", function () { clearTimeout(rto); rto = setTimeout(resize, 160); });
  window.addEventListener("pointermove", function (e) {
    var b = hero.getBoundingClientRect();
    mouse.tx = E.clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1.2, 1.2); mouse.ty = E.clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1.2, 1.2);
  }, { passive: true });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);

  var T0 = performance.now();
  function frame(now, dt) {
    if (!visible || document.hidden) return;
    if (E.introOn && drawn) return; // hidden behind the intro: one frame is enough
    drawn = true;
    mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    if (gl) {
      var sc = E.clamp(window.scrollY / Math.max(1, H), 0, 1);
      var aspect = W / H, fit = aspect < .9 ? (page === "hub" ? .72 : .85) * E.clamp(band.a / .3, .85, 1.1) : (page === "hub" ? .66 : .72) * E.clamp(band.a / .5, .55, 1.15);
      gl.uniform1f(U.uTime, E.reduce ? 3 : (now - T0) / 1000);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.uniform1f(U.uScroll, sc); gl.uniform1f(U.uFit, fit); gl.uniform1f(U.uOff, 1 - 2 * band.c);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // adaptive resolution: if the GPU struggles, render fewer pixels
      frames++; if (dt > .034) slow++; else slow = Math.max(0, slow - .5);
      if (slow > 40 && scale * .85 >= minScale) { slow = 0; var f = .85; glc.width = Math.round(glc.width * f); glc.height = Math.round(glc.height * f); bgc.width = glc.width; bgc.height = glc.height; scale *= f; gl.viewport(0, 0, glc.width, glc.height); gl.uniform2f(U.uRes, glc.width, glc.height); drawBg(); draw(); }
    }
  }

  function start() {
    var ok = initGL();
    if (!ok) hero.classList.add("no-gl");
    resize();
    E.tick(frame);
    E.onLang(function () { measureBand(); drawBg(); if (!pdone) drawPaper(); });
    E.onReady(function () { setTimeout(startAuto, 250); });
    requestAnimationFrame(function () { window.dispatchEvent(new Event("erase-hero")); });
  }
  var fontsP = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("900 100px Cine", "ERASEMUSTAFAKARar"), document.fonts.load("700 100px Reem", "مصطفى كرار")]) : Promise.resolve();
  fontsP.then(start, start);
})();
