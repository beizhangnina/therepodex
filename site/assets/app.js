/* TheRepodex — search, sort and copy for the landing and category pages.
   The pages are pre-rendered; this only re-renders when the reader searches or sorts. */
(function () {
  "use strict";

  var D = window.REPODEX;
  var C = window.RepodexCard;
  var esc = C.esc;
  var CAT = {};
  D.categories.forEach(function (c, i) { CAT[c.id] = Object.assign({ index: i }, c); });

  function pad2(n) { return String(n).padStart(2, "0"); }
  function byStars(a, b) { return b.stars - a.stars || byName(a, b); }
  function byTrend(a, b) { return b.trend - a.trend || b.stars - a.stars; }
  function byName(a, b) { return a.name.localeCompare(b.name, "en", { sensitivity: "base" }); }
  var SORTS = {
    hot:    { fn: byStars, note: "Most total stars first." },
    rising: { fn: byTrend, note: D.hasGrowth ? "Most stars gained in the last 30 days first." : "Fastest-growing first." },
    name:   { fn: byName,  note: "Alphabetical by repo name." }
  };
  function count(n) { return n + (n === 1 ? " repo" : " repos"); }

  D.repos.forEach(function (r) {
    r.hay = [r.owner, r.name, r.owner + "/" + r.name, r.note || "", r.lang || "", (r.tags || []).join(" "), CAT[r.cat].name, r.code]
      .join(" ").toLowerCase();
  });
  function matches(r, q) {
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (t) { return r.hay.indexOf(t) !== -1; });
  }
  function searchCard(r) { return C.card(r, { variant: "big", catName: CAT[r.cat].name }); }

  /* ---------- analytics events (GA4; no PII) ---------- */
  function track(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  }
  var BY_ID = {};
  D.repos.forEach(function (r) { BY_ID[(r.owner + "/" + r.name).toLowerCase()] = r; });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    var m = /^https:\/\/github\.com\/([^\/?#]+\/[^\/?#]+)/.exec(href);
    if (m) {
      var r = BY_ID[m[1].toLowerCase()];
      if (r) track("github_click", { repo: r.owner + "/" + r.name, category: CAT[r.cat].name, row: r.row || "catalog" });
      return;
    }
    var path = href.replace(/^https:\/\/therepodex\.com/, "");
    var target = { "/mcp": "mcp", "/llms.txt": "llms", "/llms-full.txt": "llms", "/repos.json": "repos_json" }[path];
    if (target) track("agent_link_click", { target: target });
  }, true);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".copy-btn[data-key]");
    if (b) track("agent_link_click", { target: "mcp" }); // the install command connects the MCP server
  }, true);
  var lastTerm = "", searchTimer = 0;
  function trackSearch(term, now) {
    clearTimeout(searchTimer);
    if (term.length < 2 || term === lastTerm) return;
    var send = function () { lastTerm = term; track("search", { search_term: term }); };
    if (now) send(); else searchTimer = setTimeout(send, 1500); // live search has no submit: count a pause in typing
  }

  /* ---------- shared search wiring ---------- */
  function wireSearch(input, clearBtn, onChange) {
    function sync() {
      clearBtn.hidden = !input.value;
      onChange(input.value.trim());
    }
    input.addEventListener("input", function () { sync(); trackSearch(input.value.trim(), false); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") trackSearch(input.value.trim(), true);
      if (e.key === "Escape") {
        if (input.value) { input.value = ""; sync(); } else { input.blur(); }
      }
    });
    clearBtn.addEventListener("click", function () { input.value = ""; sync(); input.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      e.preventDefault();
      input.focus();
      input.select();
    });
    return sync;
  }

  function resultsHTML(list, q, scopeText, emptyActions) {
    var head = '<div class="results-head"><div>' +
      "<h2>" + (list.length === 1 ? "1 result" : list.length + " results") + " for “" + esc(q) + "”</h2>" +
      '<p class="scope-note">' + scopeText + "</p></div>" +
      '<button type="button" class="text-btn" data-action="clear">Clear search</button></div>';
    if (!list.length) {
      return head + '<div class="empty"><p>Nothing here matches “' + esc(q) + "”. Try a shorter word, an owner name, or a language.</p>" +
        '<div class="actions">' + emptyActions + "</div></div>";
    }
    return head + '<div class="grid grid-big">' + list.slice(0, 120).map(searchCard).join("") + "</div>";
  }

  /* ---------- copy + toast ---------- */
  var toastTimer = 0;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.querySelector(".toast-msg").textContent = msg;
    clearTimeout(toastTimer);
    t.classList.remove("is-leaving");
    t.hidden = false;
    toastTimer = setTimeout(function () {
      t.classList.add("is-leaving");
      toastTimer = setTimeout(function () { t.hidden = true; t.classList.remove("is-leaving"); }, 140);
    }, 2200);
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function markDone(btn) {
    var label = btn.querySelector(".copy-label");
    btn.classList.add("is-done");
    label.textContent = "Copied";
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.classList.remove("is-done"); label.textContent = btn.dataset.label; }, 1800);
  }
  function copyFrom(btn) {
    var text = btn.dataset.copy;
    var done = function () { markDone(btn); toast(btn.dataset.toast || "Copied to clipboard"); };
    var fail = function () { toast("Couldn't copy here. Select the text and copy it instead."); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { if (legacyCopy(text)) done(); else fail(); });
    } else if (legacyCopy(text)) { done(); } else { fail(); }
  }
  function initCopy() {
    document.querySelectorAll(".copy-btn[data-copy]").forEach(function (b) {
      b.dataset.label = b.querySelector(".copy-label").textContent;
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".copy-btn[data-copy]");
      if (b) copyFrom(b);
    });
  }

  /* ================================================================ Landing */
  function initLanding() {
    var input = document.getElementById("q");
    var index = document.getElementById("index");
    var results = document.getElementById("results");

    function render(q) {
      index.hidden = !!q;
      results.hidden = !q;
      if (!q) { results.innerHTML = ""; return; }
      var list = D.repos.filter(function (r) { return matches(r, q); }).sort(byStars);
      results.innerHTML = resultsHTML(list, q, "Across all five categories, most stars first.",
        '<button type="button" class="text-btn" data-action="clear">Back to the categories</button>');
    }
    results.addEventListener("click", function (e) {
      if (e.target.closest("[data-action='clear']")) { input.value = ""; sync(); input.focus(); }
    });
    var sync = wireSearch(input, document.getElementById("q-clear"), render);
    initCopy();

    var p = new URLSearchParams(location.search);
    if (p.get("q")) input.value = p.get("q");
    sync();
  }

  /* ================================================================ Category */
  function initCategory() {
    var p = new URLSearchParams(location.search);
    var cat = CAT[document.body.dataset.cat];
    var state = { q: "", all: false, sort: SORTS[p.get("sort")] ? p.get("sort") : "hot", type: p.get("type") || "all" };
    var inCat = D.repos.filter(function (r) { return r.cat === cat.id; });

    var input = document.getElementById("q");
    var scope = document.getElementById("scope");
    var browse = document.getElementById("browse");
    var results = document.getElementById("results");
    var allShelf = document.getElementById("shelf-all");
    var sortGroup = document.querySelector(".ctl.sort .seg");
    var typeGroup = document.querySelector(".type-seg");
    if (!typeGroup || !typeGroup.querySelector('[data-type="' + state.type + '"]')) state.type = "all";
    function ofType(r) { return state.type === "all" || (r.type || "repo") === state.type; }

    function renderAll() {
      var rising = state.sort === "rising";
      var list = inCat.filter(ofType);
      allShelf.querySelector(".grid").innerHTML = list.sort(SORTS[state.sort].fn)
        .map(function (r) { return C.card(r, { variant: "big", rising: rising, catName: cat.name }); }).join("");
      allShelf.querySelector(".n-count").textContent = count(list.length);
      allShelf.querySelector(".sort-note").textContent = SORTS[state.sort].note;
      if (typeGroup) typeGroup.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.type === state.type));
      });
      sortGroup.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.sort === state.sort));
      });
    }

    function renderResults() {
      var q = state.q;
      browse.hidden = !!q;
      results.hidden = !q;
      if (!q) { results.innerHTML = ""; return; }
      var list = (state.all ? D.repos : inCat).filter(function (r) { return matches(r, q); }).sort(byStars);
      var scopeText = state.all ? "Across all five categories, most stars first." : "In " + esc(cat.name) + " only, most stars first.";
      var actions = state.all ? "" : '<button type="button" class="text-btn" data-action="all">Search all categories</button>';
      actions += '<button type="button" class="text-btn" data-action="clear">Clear search</button>';
      results.innerHTML = resultsHTML(list, q, scopeText, actions);
    }

    function setScope(all) {
      state.all = all;
      scope.setAttribute("aria-checked", String(all));
      input.placeholder = all ? "Find a repo" : "Find a repo in " + cat.name;
      renderResults();
    }

    scope.addEventListener("click", function () { setScope(!state.all); });
    results.addEventListener("click", function (e) {
      var b = e.target.closest("[data-action]");
      if (!b) return;
      if (b.dataset.action === "all") setScope(true);
      if (b.dataset.action === "clear") { input.value = ""; sync(); input.focus(); }
    });
    sortGroup.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-sort]");
      if (!b || b.dataset.sort === state.sort) return;
      state.sort = b.dataset.sort;
      var u = new URL(location.href);
      if (state.sort === "hot") u.searchParams.delete("sort"); else u.searchParams.set("sort", state.sort);
      history.replaceState(null, "", u);
      renderAll();
    });

    if (typeGroup) typeGroup.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-type]");
      if (!b || b.dataset.type === state.type) return;
      state.type = b.dataset.type;
      var u = new URL(location.href);
      if (state.type === "all") u.searchParams.delete("type"); else u.searchParams.set("type", state.type);
      history.replaceState(null, "", u);
      renderAll();
    });

    var sync = wireSearch(input, document.getElementById("q-clear"), function (q) { state.q = q; renderResults(); });

    if (state.sort !== "hot" || state.type !== "all") renderAll(); // the page ships pre-rendered in Hot order
    setScope(p.get("all") === "1");
    if (p.get("q")) input.value = p.get("q");
    sync();
  }

  var page = document.body.dataset.page;
  if (page === "landing") initLanding();
  if (page === "category") initCategory();
})();
