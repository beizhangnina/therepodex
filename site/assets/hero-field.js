/* TheRepodex — hero field: "noise becomes an index".
   Hundreds of ink dots (one per repo, size ~ stars) drift like scattered type.
   A lens follows the cursor (or wanders on its own on touch / narrow screens)
   and pulls nearby dots into an ordered, baseline-aligned grid with mono labels.
   Hand-picked repos turn rust inside the lens. Canvas 2D, no libraries.
   Play: press on empty field and drag to carry the lens and stir the dots;
   let go mid-move to fling it. Stirred dots spring back to their drift. */
(function () {
  "use strict";

  var canvas = document.querySelector(".hero-canvas");
  if (!canvas || !canvas.getContext) return;
  var hero = canvas.closest(".hero");
  var ctx = canvas.getContext("2d");
  var D = window.REPODEX;

  var INK = [23, 21, 15];
  var RUST = [180, 67, 26];
  var LENS = [249, 247, 241];
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hoverMQ = window.matchMedia("(hover: hover) and (pointer: fine)");

  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")"; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t].map(Math.round); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  // deterministic RNG so the field reads the same on every load
  var seed = 20261204;
  function rand() {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /* ---------- the pool of repos the dots stand for ---------- */
  var pool = D.repos.map(function (r) {
    return { label: r.owner + "/" + r.name, stars: r.stars, picked: !!r.picked };
  });
  D.fieldNames.forEach(function (n) {
    pool.push({ label: n, stars: Math.round(Math.exp(5 + rand() * 7.2)), picked: false });
  });
  for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }

  /* ---------- state ---------- */
  var W = 0, H = 0, dpr = 1, L = {};
  var dots = [];
  var gridCanvas = document.createElement("canvas");
  var gctx = gridCanvas.getContext("2d");
  var lens = { x: 0, y: 0, vx: 0, vy: 0, fling: false, ret: 1, grip: 0 };
  var pointer = { active: false, x: 0, y: 0 };
  var drag = { on: false, id: null, x: 0, y: 0, vx: 0, vy: 0, t: 0 };
  var slotOwner = new Map();
  var running = false, visible = true, raf = 0, last = 0, clock = 0;

  function layout() {
    var r = hero.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    var mobile = W < 768;
    var pad = mobile ? 20 : W < 1280 ? 48 : 80;
    var content = Math.min(W - pad * 2, 1280);
    L = {
      mobile: mobile,
      auto: mobile || !hoverMQ.matches,
      left: (W - content) / 2,
      content: content,
      cols: mobile ? 4 : 12,
      R: mobile ? 116 : 180,
      rowH: mobile ? 22 : 24,
      font: (mobile ? 9.5 : 10.5) + 'px "JetBrains Mono", Menlo, monospace'
    };
    L.colW = content / L.cols;
    L.cellW = L.colW * 2;

    // where the lens wanders when nobody steers it
    var copy = hero.querySelector(".hero-copy");
    var tabs = hero.querySelector(".index-section");
    var win = hero.querySelector(".hero-window");
    var zone;
    if (win && win.offsetHeight > 0) {
      var wr = win.getBoundingClientRect();
      zone = { x0: L.left + L.R * 0.7, x1: L.left + content - L.R * 0.7, y0: wr.top - r.top + L.R * 0.55, y1: wr.bottom - r.top - L.R * 0.45 };
    } else {
      var cr = copy ? copy.getBoundingClientRect() : { right: W * 0.5, top: r.top + 120 };
      var bottom = tabs && !tabs.hidden ? tabs.getBoundingClientRect().top - r.top : H * 0.7;
      zone = {
        x0: Math.max(cr.right - r.left + L.R * 0.6, W * 0.55),
        x1: L.left + content - L.R * 0.5,
        y0: cr.top - r.top + L.R * 0.5,
        y1: bottom - L.R * 0.35
      };
    }
    if (zone.x1 < zone.x0) zone.x1 = zone.x0 = (zone.x0 + zone.x1) / 2;
    if (zone.y1 < zone.y0) zone.y1 = zone.y0 = (zone.y0 + zone.y1) / 2;
    L.zone = zone;
    // where a thrown lens can travel: the open field, not under the copy column
    var m = L.R * 0.35;
    L.box = mobile
      ? { x0: m, x1: W - m, y0: m, y1: Math.max(m, zone.y1 + L.R * 0.5) }
      : { x0: Math.min(zone.x0 - L.R * 0.4, W - m), x1: W - m, y0: m, y1: H - m };

    // label text, truncated to the cell once per layout
    ctx.font = L.font;
    var maxW = L.cellW - 26;
    pool.forEach(function (p) {
      var s = p.label;
      if (ctx.measureText(s).width > maxW) {
        while (s.length > 4 && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1);
        s += "…";
      }
      p.text = s;
    });

    var target = clamp(Math.round((W * H) / (mobile ? 2300 : 2500)), 160, 560);
    if (Math.abs(target - dots.length) > target * 0.2) makeDots(target);
    else dots.forEach(function (d) { d.x = ((d.x % W) + W) % W; d.y = ((d.y % H) + H) % H; });

    slotOwner.forEach(function (d) { d.slot = null; });
    slotOwner.clear();
    buildGrid();
    if (!lens.x && !lens.y) { lens.x = (zone.x0 + zone.x1) / 2; lens.y = (zone.y0 + zone.y1) / 2; }
  }

  function makeDots(n) {
    dots = [];
    for (var k = 0; k < n; k++) {
      var p = pool[k % pool.length];
      var ang = rand() * Math.PI * 2;
      var sp = 1.2 + rand() * 3; // px / second
      var r = 0.7 + Math.log10(Math.max(10, p.stars)) * 0.48;
      dots.push({
        p: p, x: rand() * W, y: rand() * H,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        ph: rand() * Math.PI * 2, wob: 1 + rand() * 2,
        r: r, a: 0.08 + clamp((r - 1.6) / 1.6, 0, 1) * 0.1,
        t: 0, slot: null, sx: 0, sy: 0, ox: 0, oy: 0,
        dx: 0, dy: 0, dvx: 0, dvy: 0 // stir offset, springs back to 0
      });
    }
  }

  // the page's own column grid, drawn once per resize
  function buildGrid() {
    gridCanvas.width = canvas.width;
    gridCanvas.height = canvas.height;
    gctx.setTransform(1, 0, 0, 1, 0, 0);
    gctx.clearRect(0, 0, gridCanvas.width, gridCanvas.height);
    gctx.lineWidth = 1;
    gctx.strokeStyle = rgba(INK, 0.04);
    gctx.beginPath();
    for (var c = 0; c <= L.cols; c++) {
      var x = Math.round((L.left + c * L.colW) * dpr) + 0.5;
      gctx.moveTo(x, 0); gctx.lineTo(x, gridCanvas.height);
    }
    gctx.stroke();
    gctx.strokeStyle = rgba(INK, 0.022);
    gctx.beginPath();
    for (var y = L.rowH * 4; y < H; y += L.rowH * 4) {
      var yy = Math.round(y * dpr) + 0.5;
      gctx.moveTo(0, yy); gctx.lineTo(gridCanvas.width, yy);
    }
    gctx.stroke();
  }

  /* ---------- lens slots: grid cells (world-aligned) inside the circle ---------- */
  function slotsFor(lx, ly) {
    var R = L.R, out = [];
    var j0 = Math.floor((ly - R) / L.rowH), j1 = Math.ceil((ly + R) / L.rowH);
    var k0 = Math.floor((lx - R - L.left) / L.cellW) - 1, k1 = Math.ceil((lx + R - L.left) / L.cellW);
    for (var j = j0; j <= j1; j++) {
      var y = j * L.rowH;
      for (var k = k0; k <= k1; k++) {
        var x = L.left + k * L.cellW + 10;
        var dx = x - lx, dy = y - ly, dd = Math.sqrt(dx * dx + dy * dy);
        if (dd < R * 0.86) out.push({ key: k + ":" + j, x: x, y: y, d: dd });
      }
    }
    out.sort(function (a, b) { return a.d - b.d; });
    return out;
  }

  function assign() {
    var R = L.R, lx = lens.x, ly = lens.y;
    var slots = slotsFor(lx, ly);
    var valid = new Set();
    slots.forEach(function (s) { valid.add(s.key); });
    slotOwner.forEach(function (d, key) {
      var dx = d.x - lx, dy = d.y - ly;
      if (!valid.has(key) || dx * dx + dy * dy > R * R * 1.9) { d.slot = null; slotOwner.delete(key); }
    });
    var cands = [];
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      if (d.slot) continue;
      var dx = d.x - lx, dy = d.y - ly;
      if (dx * dx + dy * dy < R * R * 1.1) cands.push(d);
    }
    for (var s = 0; s < slots.length && cands.length; s++) {
      var sl = slots[s];
      if (slotOwner.has(sl.key)) continue;
      var best = -1, bd = Infinity;
      for (var c = 0; c < cands.length; c++) {
        var ex = cands[c].x - sl.x, ey = cands[c].y - sl.y, e2 = ex * ex + ey * ey;
        if (e2 < bd) { bd = e2; best = c; }
      }
      var dot = cands.splice(best, 1)[0];
      dot.slot = sl.key; dot.sx = sl.x; dot.sy = sl.y;
      slotOwner.set(sl.key, dot);
    }
  }

  /* ---------- simulation ---------- */
  function step(dt) {
    clock += dt;
    var tx, ty, k;
    if (drag.on) {
      // held: the lens sits under the finger, a touch behind
      k = 1 - Math.exp(-dt * 20);
      lens.x += (drag.x - lens.x) * k;
      lens.y += (drag.y - lens.y) * k;
      if (performance.now() - drag.t > 90) { drag.vx *= 0.8; drag.vy *= 0.8; } // held still
    } else if (lens.fling) {
      // thrown: coast with friction, bounce softly off the hero's edges
      lens.x += lens.vx * dt; lens.y += lens.vy * dt;
      var f = Math.exp(-dt * 1.5);
      lens.vx *= f; lens.vy *= f;
      var bx = L.box;
      if (lens.x < bx.x0 && lens.vx < 0) lens.vx = -lens.vx * 0.55;
      else if (lens.x > bx.x1 && lens.vx > 0) lens.vx = -lens.vx * 0.55;
      if (lens.y < bx.y0 && lens.vy < 0) lens.vy = -lens.vy * 0.55;
      else if (lens.y > bx.y1 && lens.vy > 0) lens.vy = -lens.vy * 0.55;
      if (lens.vx * lens.vx + lens.vy * lens.vy < 900) { lens.fling = false; lens.ret = 0; }
    } else {
      if (pointer.active && !L.auto) { tx = pointer.x; ty = pointer.y; }
      else {
        var z = L.zone;
        tx = (z.x0 + z.x1) / 2 + ((z.x1 - z.x0) / 2) * Math.sin(clock * 0.055);
        ty = (z.y0 + z.y1) / 2 + ((z.y1 - z.y0) / 2) * Math.sin(clock * 0.085 + 1.2);
      }
      // after a throw, drift home slowly before following again
      lens.ret = Math.min(1, lens.ret + dt / 1.6);
      k = 1 - Math.exp(-dt * (pointer.active ? 3.5 : 1.5) * (0.12 + 0.88 * lens.ret * lens.ret));
      lens.x += (tx - lens.x) * k;
      lens.y += (ty - lens.y) * k;
    }

    var SR = L.mobile ? 72 : 104, SR2 = SR * SR;
    var mix9 = Math.min(1, dt * 9);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < -8) d.x += W + 16; else if (d.x > W + 8) d.x -= W + 16;
      if (d.y < -8) d.y += H + 16; else if (d.y > H + 8) d.y -= H + 16;
      d.ox = Math.sin(clock * 0.3 + d.ph) * d.wob;
      d.oy = Math.cos(clock * 0.25 + d.ph * 1.3) * d.wob * 0.6;

      // stir: dots under a dragging finger get swept along and nudged aside
      if (drag.on) {
        var qx = d.x + d.ox + d.dx - drag.x, qy = d.y + d.oy + d.dy - drag.y, q2 = qx * qx + qy * qy;
        if (q2 < SR2) {
          var q = Math.sqrt(q2) || 1, w = 1 - q / SR;
          d.dvx += (drag.vx * 0.7 - d.dvx) * w * mix9 + (qx / q) * w * 260 * dt;
          d.dvy += (drag.vy * 0.7 - d.dvy) * w * mix9 + (qy / q) * w * 260 * dt;
        }
      }
      // spring back (slightly under-damped, so they settle with a small wobble)
      if (d.dx || d.dy || d.dvx || d.dvy) {
        d.dvx += (-26 * d.dx - 4.2 * d.dvx) * dt;
        d.dvy += (-26 * d.dy - 4.2 * d.dvy) * dt;
        d.dx = clamp(d.dx + d.dvx * dt, -110, 110);
        d.dy = clamp(d.dy + d.dvy * dt, -110, 110);
        if (Math.abs(d.dx) + Math.abs(d.dy) < 0.05 && Math.abs(d.dvx) + Math.abs(d.dvy) < 0.5) { d.dx = d.dy = d.dvx = d.dvy = 0; }
      }
    }
    assign();
    lens.grip += ((drag.on ? 1 : 0) - lens.grip) * (1 - Math.exp(-dt * 10));
    var tk = 1 - Math.exp(-dt * 2.6);
    for (var n = 0; n < dots.length; n++) {
      var dd = dots[n];
      dd.t += ((dd.slot ? 1 : 0) - dd.t) * tk;
      if (dd.t < 0.001) dd.t = 0;
    }
  }

  /* ---------- drawing ---------- */
  function draw() {
    var R = L.R, lx = lens.x, ly = lens.y;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(gridCanvas, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // lens: a calmer patch of paper with its own baselines
    var g = ctx.createRadialGradient(lx, ly, 0, lx, ly, R);
    g.addColorStop(0, rgba(LENS, 0.6));
    g.addColorStop(0.8, rgba(LENS, 0.45));
    g.addColorStop(1, rgba(LENS, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.fill();

    ctx.save();
    ctx.beginPath(); ctx.arc(lx, ly, R * 0.97, 0, Math.PI * 2); ctx.clip();
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(INK, 0.05);
    ctx.beginPath();
    for (var y = Math.floor((ly - R) / L.rowH) * L.rowH; y < ly + R; y += L.rowH) {
      ctx.moveTo(lx - R, Math.round(y + 7) + 0.5); ctx.lineTo(lx + R, Math.round(y + 7) + 0.5);
    }
    ctx.stroke();
    ctx.strokeStyle = rgba(INK, 0.07);
    ctx.beginPath();
    for (var x = L.left + Math.floor((lx - R - L.left) / L.cellW) * L.cellW; x < lx + R; x += L.cellW) {
      ctx.moveTo(Math.round(x) + 0.5, ly - R); ctx.lineTo(Math.round(x) + 0.5, ly + R);
    }
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = rgba(INK, 0.08 + 0.1 * lens.grip);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(lx, ly, R, 0, Math.PI * 2); ctx.stroke();

    // dots
    var labels = [];
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var bx = d.x + d.ox, by = d.y + d.oy;
      var e = ease(d.t);
      var px = bx + (d.sx - bx) * e + d.dx, py = by + (d.sy - by) * e + d.dy;
      var a = d.a, col = INK;
      if (e > 0) {
        a = d.a + (0.5 - d.a) * e;
        if (d.p.picked) col = mix(INK, RUST, e * 0.85);
        if (e > 0.04) labels.push({ d: d, x: px, y: py, e: e });
      } else {
        var dx = bx - lx, dy = by - ly, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < R) a *= 0.4 + 0.6 * clamp((dist - R * 0.7) / (R * 0.3), 0, 1); // the lens clears the noise
      }
      ctx.fillStyle = rgba(col, a);
      ctx.beginPath();
      ctx.arc(px, py, e > 0 ? d.r * (1 + 0.15 * e) : d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // labels, only inside the lens
    if (labels.length) {
      ctx.save();
      ctx.beginPath(); ctx.arc(lx, ly, R * 0.98, 0, Math.PI * 2); ctx.clip();
      ctx.font = L.font;
      ctx.textBaseline = "middle";
      for (var n = 0; n < labels.length; n++) {
        var lb = labels[n];
        ctx.fillStyle = rgba(INK, 0.48 * lb.e);
        ctx.fillText(lb.d.p.text, lb.x + 9, lb.y + 0.5);
      }
      ctx.restore();
    }
  }

  /* ---------- loop, pause, reduced motion ---------- */
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    step(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduceMQ.matches || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function renderStatic() {
    var z = L.zone;
    lens.x = z.x0 + (z.x1 - z.x0) * 0.55;
    lens.y = (z.y0 + z.y1) / 2;
    dots.forEach(function (d) { d.ox = 0; d.oy = 0; });
    assign();
    dots.forEach(function (d) { d.t = d.slot ? 1 : 0; });
    draw();
  }

  function refresh() {
    layout();
    if (reduceMQ.matches) { stop(); renderStatic(); } else { draw(); start(); }
  }

  hero.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || L.auto) return;
    var r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.active = true;
  });
  hero.addEventListener("pointerleave", function () { pointer.active = false; });

  /* ---------- drag and fling ---------- */
  // only the empty field is grabbable: text, links, search and tabs keep working as before
  var NOGRAB = "a,button,input,textarea,select,label,summary,kbd,[contenteditable],h1,h2,h3,p,li,.hero-copy,.hero-bar,.index-section,.hero-results";
  function grabbable(t) { return !reduceMQ.matches && t && t.closest && !t.closest(NOGRAB); }
  function local(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

  hero.addEventListener("pointerdown", function (e) {
    if (drag.on || (e.pointerType === "mouse" && e.button !== 0) || !grabbable(e.target)) return;
    var p = local(e);
    drag.on = true; drag.id = e.pointerId;
    drag.x = p.x; drag.y = p.y; drag.vx = drag.vy = 0; drag.t = performance.now();
    lens.fling = false; lens.ret = 1;
    try { hero.setPointerCapture(e.pointerId); } catch (_) {}
    hero.classList.add("is-dragging");
    e.preventDefault();
    start();
  });
  hero.addEventListener("pointermove", function (e) {
    if (!drag.on) {
      if (e.pointerType === "mouse") hero.classList.toggle("is-grab", !!grabbable(e.target));
      return;
    }
    if (e.pointerId !== drag.id) return;
    var p = local(e), now = performance.now(), dt = Math.max(4, now - drag.t) / 1000;
    drag.vx = drag.vx * 0.5 + ((p.x - drag.x) / dt) * 0.5;
    drag.vy = drag.vy * 0.5 + ((p.y - drag.y) / dt) * 0.5;
    drag.x = p.x; drag.y = p.y; drag.t = now;
    pointer.x = p.x; pointer.y = p.y;
  });
  function release(e) {
    if (!drag.on || e.pointerId !== drag.id) return;
    drag.on = false;
    hero.classList.remove("is-dragging");
    var vx = drag.vx, vy = drag.vy;
    if (performance.now() - drag.t > 90) vx = vy = 0; // held still before letting go
    var sp = Math.sqrt(vx * vx + vy * vy), cap = 2600;
    if (sp > cap) { vx *= cap / sp; vy *= cap / sp; sp = cap; }
    if (sp > 120) { lens.vx = vx; lens.vy = vy; lens.fling = true; }
    else { lens.ret = 0.4; }
    if (e.pointerType !== "mouse") pointer.active = false;
  }
  hero.addEventListener("pointerup", release);
  hero.addEventListener("pointercancel", release);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
  var onMQ = function () { refresh(); };
  if (reduceMQ.addEventListener) { reduceMQ.addEventListener("change", onMQ); hoverMQ.addEventListener("change", onMQ); }

  var resizeTimer = 0;
  if ("ResizeObserver" in window) {
    new ResizeObserver(function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refresh, 60);
    }).observe(hero);
  } else {
    window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(refresh, 60); });
  }

  refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
})();
