/* TheRepodex — one repo card. Shared by the static build (Node) and the browser. */
(function (root) {
  "use strict";
  var nf = new Intl.NumberFormat("en-US");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function hasCJK(s) { return /[㐀-鿿]/.test(s || ""); }
  function signed(n) { return (n < 0 ? "−" : "+") + nf.format(Math.abs(n)); }

  /* ---------- v2 cover: icons in circles, the entry itself as a solid ink disc ----------
     dg: { l: "io"|"pipeline"|"stack"|"hub"|"single", c: core index, n: [[label, icon], ...] }.
     Icons and the dot grid come from the page's hidden sprite (#i-<icon>, #cv-dots). */
  function r1(v) { return Math.round(v * 10) / 10; }
  // Colours and stroke widths live in styles.css (.cv-*), which keeps each cover small.
  function useIcon(name, cx, cy, size) {
    return '<use href="#i-' + esc(name) + '" x="' + (cx - size / 2) + '" y="' + (cy - size / 2) + '" width="' + size + '" height="' + size + '"/>';
  }
  function label(text, x, y, bold, anchor) {
    anchor = anchor || "middle";
    var open = '<text class="cv-t' + (bold ? " cv-b" : "") + '" text-anchor="' + anchor + '"';
    if (text.length <= 12 || anchor !== "middle" || text.indexOf(" ") < 0) return open + ' x="' + x + '" y="' + y + '">' + esc(text) + "</text>";
    var mid = text.length / 2, cut = -1;
    for (var i = 0; i < text.length; i++) if (text[i] === " " && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
    return open + '><tspan x="' + x + '" y="' + y + '">' + esc(text.slice(0, cut)) + '</tspan><tspan x="' + x + '" y="' + (y + 14) + '">' + esc(text.slice(cut + 1)) + "</tspan></text>";
  }
  function cover(dg) {
    var s = '<svg class="cv" viewBox="0 0 320 180" aria-hidden="true" focusable="false"><rect class="cv-bg" width="320" height="180"/>';
    if (dg.l === "single") {
      return s + '<g class="cv-c"><circle cx="160" cy="80" r="28"/>' + useIcon(dg.n[0][1], 160, 80, 26) + "</g>" + label(dg.n[0][0], 160, 126, true) + "</svg>";
    }
    var hub = dg.l === "hub";
    var P = hub ? [[160, 62], [64, 116], [160, 128], [256, 116]] : [[64, 84], [160, 84], [256, 84]];
    var E = hub ? [[0, 1], [0, 2], [0, 3]] : [[0, 1], [1, 2]];
    function R(i) { return i === dg.c ? 26 : 19; }
    E.forEach(function (e) {
      var a = P[e[0]], b = P[e[1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
      s += '<line class="cv-l" x1="' + r1(a[0] + ux * (R(e[0]) + 4)) + '" y1="' + r1(a[1] + uy * (R(e[0]) + 4)) + '" x2="' + r1(b[0] - ux * (R(e[1]) + 4)) +
        '" y2="' + r1(b[1] - uy * (R(e[1]) + 4)) + '"/>';
    });
    dg.n.forEach(function (nd, i) {
      var cx = P[i][0], cy = P[i][1], rr = R(i), core = i === dg.c;
      s += '<g class="' + (core ? "cv-c" : "cv-n") + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '"/>' + useIcon(nd[1], cx, cy, core ? 24 : 18) + "</g>";
      s += hub && core ? label(nd[0], cx + rr + 10, cy, true, "start") : label(nd[0], cx, cy + rr + 14, core);
    });
    return s + "</svg>";
  }
  var TYPE = { repo: "Repo", skill: "Skill", guide: "Guide" };
  function fmtK(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n); }

  /** v2 big card: cover, short name, tagline, then category · author · metric. Nothing is truncated. */
  function bigCard(r, opts) {
    opts = opts || {};
    var full = r.owner + "/" + r.name, type = r.type || "repo";
    var short = r.short || r.name;
    var rising = !!opts.rising && typeof r.growth === "number";
    var metric = '<span class="metric"><span class="num">' + fmtK(r.stars) + "</span> stars</span>" +
      (rising && r.growth !== 0 ? ' <span class="metric growth"><span class="num">' + signed(r.growth) + "</span> 30d</span>" : "");
    var label = short + ", " + TYPE[type] + ", " + r.code + ", by " + r.owner + ", " + nf.format(r.stars) + " stars, opens GitHub";
    return '<a class="card card-big" href="https://github.com/' + esc(full) + '" target="_blank" rel="noopener" aria-label="' + esc(label) + '" data-type="' + type + '">' +
      '<span class="cover">' + (r.dg ? cover(r.dg) : "") + '<span class="cover-no" aria-hidden="true">' + esc(r.code) + "</span>" +
      '<span class="type-badge" aria-hidden="true">' + TYPE[type] + "</span></span>" +
      '<span class="card-body"><span class="card-name">' + esc(short) + "</span>" +
      (r.note ? '<span class="card-note"' + (hasCJK(r.note) ? ' lang="zh"' : "") + ">" + esc(r.note) + "</span>" : "") + "</span>" +
      '<span class="card-foot">' + (opts.catName ? esc(opts.catName) : esc(r.catName || "")) + " · " + esc(r.owner) + " · " + metric + "</span></a>";
  }

  /** r: { cat, owner, name, stars, growth (number|null), lang, note, code }
      opts: { variant: "default"|"dense"|"big", rising, catName } */
  function card(r, opts) {
    opts = opts || {};
    if (opts.variant === "big") return bigCard(r, opts);
    var variant = opts.variant || "default";
    var hasGrowth = typeof r.growth === "number";
    var rising = !!opts.rising && hasGrowth;
    var cls = "card" + (variant === "featured" ? " card-featured" : "") + (variant === "dense" ? " card-dense" : "");
    var full = r.owner + "/" + r.name;
    var label = full + ", " + r.code + ", " + nf.format(r.stars) + " stars" +
      (hasGrowth ? ", " + signed(r.growth) + " in 30 days" : "") + ", opens GitHub";

    var no = '<span class="card-no" aria-hidden="true">' + r.code + "</span>";
    var name = '<span class="card-name od-truncate" title="' + esc(full) + '">' + esc(r.name) + "</span>";
    var owner = '<span class="card-owner od-truncate">' + esc(r.owner) + "</span>";
    var head;
    if (rising) {
      head = '<span class="card-head"><span class="card-id">' + name + owner + "</span>" +
        '<span class="card-rise">' + no + '<span class="num rise-num od-nowrap">' + signed(r.growth) + "</span>" +
        '<span class="rise-unit">stars, 30 days</span></span></span>';
    } else {
      head = '<span class="card-top">' + name + no + "</span>" + owner;
    }
    var note = r.note
      ? '<span class="card-note ' + (variant === "dense" ? "od-clamp-2" : "od-clamp-3") + '"' +
        (hasCJK(r.note) ? ' lang="zh"' : "") + ">" + esc(r.note) + "</span>"
      : "";

    var meta = ['<span class="stars od-nowrap"><span class="num">' + nf.format(r.stars) + '</span><span class="unit">stars</span></span>'];
    if (!rising && hasGrowth && r.growth !== 0) meta.push('<span class="growth od-nowrap"><span class="num">' + signed(r.growth) + '</span><span class="unit">30d</span></span>');
    if (r.lang) meta.push('<span class="lang">' + esc(r.lang) + "</span>");
    if (opts.catName) meta.push('<span class="in-cat">' + esc(opts.catName) + "</span>");

    return '<a class="' + cls + '" href="https://github.com/' + esc(full) + '" target="_blank" rel="noopener" aria-label="' + esc(label) + '">' +
      head + note + '<span class="card-meta">' + meta.join("") + "</span></a>";
  }

  root.RepodexCard = { card: card, cover: cover, esc: esc, nf: nf };
})(typeof window !== "undefined" ? window : globalThis);
