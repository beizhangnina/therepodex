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

  /** r: { cat, owner, name, stars, growth (number|null), lang, note, picked, code }
      opts: { variant: "default"|"featured"|"dense", rising, catName } */
  function card(r, opts) {
    opts = opts || {};
    var variant = opts.variant || "default";
    var hasGrowth = typeof r.growth === "number";
    var rising = !!opts.rising && hasGrowth;
    var cls = "card" + (variant === "featured" ? " card-featured" : "") + (variant === "dense" ? " card-dense" : "");
    var full = r.owner + "/" + r.name;
    var label = full + ", " + r.code + ", " + nf.format(r.stars) + " stars" +
      (hasGrowth ? ", " + signed(r.growth) + " in 30 days" : "") + (r.picked ? ", featured" : "") + ", opens GitHub";

    var no = '<span class="card-no" aria-hidden="true">' + r.code + "</span>";
    var name = '<span class="card-name od-truncate" title="' + esc(full) + '">' + esc(r.name) + "</span>";
    var owner = '<span class="card-owner od-truncate">' + esc(r.owner) + "</span>";
    var head;
    if (variant === "featured") {
      head = '<span class="card-top"><span><span class="mark">Featured</span></span>' + no + "</span>" + name + owner;
    } else if (rising) {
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
    if (variant !== "featured" && r.picked) meta.push('<span class="mark mark-sm">Featured</span>');
    if (opts.catName) meta.push('<span class="in-cat">' + esc(opts.catName) + "</span>");

    return '<a class="' + cls + '" href="https://github.com/' + esc(full) + '" target="_blank" rel="noopener" aria-label="' + esc(label) + '">' +
      head + note + '<span class="card-meta">' + meta.join("") + "</span></a>";
  }

  root.RepodexCard = { card: card, esc: esc, nf: nf };
})(typeof window !== "undefined" ? window : globalThis);
