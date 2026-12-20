/* DYFI Tamil Nadu — இளைஞர் முழக்கம்: ticker, featured stories, headlines, filterable feed, Read More dialog, sharing (data: assets/js/magazine-data.js) */
(function () {
  "use strict";
  var d = document, items = window.DYFI_MAGAZINE || [], $ = function (i) { return d.getElementById(i); };
  var lead = $("mgLead"), sub = $("mgSub"), hl = $("mgHL"), tk = $("mgTicker"), feed = $("mgFeed"), chips = $("mgChips"), dlg = $("mgDlg");
  if (!feed || !dlg) return;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(t, c, x) { var e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function by(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
  function pageUrl(it) { return location.href.split("#")[0] + "#" + it.id; }
  function dateOf(it) { return it.date || (it.demo ? "மாதிரி உள்ளடக்கம்" : ""); }
  function meta(it) {
    var m = el("div", "mg-meta"); m.appendChild(el("span", "mg-cat", it.cat || "")); var dt = dateOf(it);
    if (dt) { var s = el("span", "mg-dt" + (it.date ? "" : " is-demo"), dt); m.appendChild(s); } return m;
  }
  function pic(it, eager) {
    if (!it.img) return null; var f = el("div", "mg-pic"), i = new Image();
    i.src = it.img; i.alt = ""; i.decoding = "async"; i.loading = eager ? "eager" : "lazy"; i.width = 800; i.height = 500; f.appendChild(i); return f;
  }
  function more(it, label) { var b = el("button", "mg-more", label || "மேலும் படிக்க"); b.type = "button"; b.setAttribute("aria-label", it.title + " - மேலும் படிக்க"); b.addEventListener("click", function () { openIt(it); }); return b; }
  function shares(it) {
    var u = pageUrl(it), tx = it.title + " - இளைஞர் முழக்கம் | DYFI தமிழ்நாடு", e = encodeURIComponent, row = el("div", "mg-share");
    row.setAttribute("role", "group"); row.setAttribute("aria-label", "பகிர");
    [["WhatsApp", "fa-whatsapp", "fab", "https://wa.me/?text=" + e(tx + " " + u)], ["Facebook", "fa-facebook-f", "fab", "https://www.facebook.com/sharer/sharer.php?u=" + e(u)],
     ["X", "fa-x-twitter", "fab", "https://twitter.com/intent/tweet?text=" + e(tx) + "&url=" + e(u)], ["Telegram", "fa-telegram", "fab", "https://t.me/share/url?url=" + e(u) + "&text=" + e(tx)]].forEach(function (s) {
      var a = el("a", "mg-sh"); a.href = s[3]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.title = s[0] + "-இல் பகிர"; a.setAttribute("aria-label", s[0] + "-இல் பகிர"); a.innerHTML = '<i class="' + s[2] + " " + s[1] + '" aria-hidden="true"></i>'; row.appendChild(a);
    });
    var c = el("button", "mg-sh"); c.type = "button"; c.title = "இணைப்பை நகலெடு"; c.setAttribute("aria-label", "இணைப்பை நகலெடு / பகிர"); c.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>';
    c.addEventListener("click", function () {
      if (navigator.share) { navigator.share({ title: it.title, url: u }).catch(function () {}); return; }
      var done = function () { c.classList.add("ok"); c.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>'; setTimeout(function () { c.classList.remove("ok"); c.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, function () {}); else { var t = el("textarea"); t.value = u; d.body.appendChild(t); t.select(); try { d.execCommand("copy"); done(); } catch (x) {} t.remove(); }
    });
    row.appendChild(c); return row;
  }
  function demoTag(it) { return it.demo ? el("span", "mg-demo-tag", "மாதிரி") : null; }

  /* ---- Read More dialog ---- */
  var lastFocus = null;
  function openIt(it) {
    lastFocus = d.activeElement;
    $("mgdT").textContent = it.title; var m = $("mgdM"); m.textContent = ""; m.appendChild(meta(it));
    var im = $("mgdI"); im.textContent = ""; var p = pic(it, true); if (p) im.appendChild(p);
    var b = $("mgdB"); b.textContent = ""; (it.body && it.body.length ? it.body : [it.desc]).forEach(function (t) { b.appendChild(el("p", "", t)); });
    if (it.demo) b.appendChild(el("p", "mg-demo-note", "இது வடிவமைப்புக் காட்சிக்கான மாதிரி உள்ளடக்கம்; இணையதளத்தில் ஏற்கனவே உள்ள தகவல்களிலிருந்து உருவாக்கப்பட்டது."));
    var l = $("mgdL"); l.textContent = ""; if (it.link && it.link.href) { var a = el("a", "mg-go", it.link.label || "மேலும்"); a.href = it.link.href; l.appendChild(a); }
    var s = $("mgdS"); s.textContent = ""; s.appendChild(shares(it));
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    try { history.replaceState(null, "", "#" + it.id); } catch (e) {}
  }
  $("mgdX").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", function () { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  /* ---- ticker (continuous marquee, pauses on hover/focus) ---- */
  function fillTicker() {
    function run(hidden) {
      var r = el("div", "mg-tk-run");
      items.forEach(function (it) {
        var b = el("button", "mg-tk-i", it.title); b.type = "button"; if (hidden) b.tabIndex = -1; b.addEventListener("click", function () { openIt(it); });
        var s = el("i", "fa-solid fa-star mg-tk-s"); s.setAttribute("aria-hidden", "true"); r.appendChild(b); r.appendChild(s);
      });
      if (hidden) r.setAttribute("aria-hidden", "true"); return r;
    }
    tk.appendChild(run(false));
    if (!calm) { tk.appendChild(run(true)); tk.style.setProperty("--mg-tk-t", Math.max(30, items.length * 7) + "s"); tk.classList.add("run"); }
  }

  /* ---- featured ---- */
  function leadCard(it) {
    var a = el("article", "mg-lead"), p = pic(it, true); if (p) a.appendChild(p);
    var b = el("div", "mg-lead-b"); b.appendChild(meta(it)); var h = el("h2", "", it.title); b.appendChild(h); b.appendChild(el("p", "", it.desc));
    var r = el("div", "mg-row"); r.appendChild(more(it)); r.appendChild(shares(it)); b.appendChild(r); var t = demoTag(it); if (t) a.appendChild(t); a.appendChild(b); return a;
  }
  function card(it, small) {
    var a = el("article", "mg-card" + (small ? " is-sm" : "")), p = pic(it, false); if (p) a.appendChild(p);
    var b = el("div", "mg-card-b"); b.appendChild(meta(it)); b.appendChild(el("h3", "", it.title)); b.appendChild(el("p", "", it.desc));
    var r = el("div", "mg-row"); r.appendChild(more(it)); r.appendChild(shares(it)); b.appendChild(r); var t = demoTag(it); if (t) a.appendChild(t); a.appendChild(b); a.id = "s-" + it.id; return a;
  }
  function fillFeatured() {
    if (items[0]) lead.appendChild(leadCard(items[0]));
    items.slice(1, 3).forEach(function (it) { sub.appendChild(card(it, true)); });
    var ul = hl, list = items.slice();
    function add(it) { var li = el("li"), b = el("button", "mg-hl-i"); b.type = "button"; b.appendChild(el("span", "mg-hl-c", it.cat || "")); b.appendChild(el("span", "", it.title)); b.addEventListener("click", function () { openIt(it); }); li.appendChild(b); ul.appendChild(li); }
    list.forEach(add);
    if (!calm) { list.forEach(function (it) { add(it); ul.lastChild.setAttribute("aria-hidden", "true"); ul.lastChild.firstChild.tabIndex = -1; }); ul.parentNode.classList.add("run"); ul.parentNode.style.setProperty("--mg-hl-t", Math.max(30, items.length * 6) + "s"); }
  }

  /* ---- latest feed with category chips ---- */
  var rest = items.slice(3), cur = "";
  function drawFeed() {
    feed.textContent = ""; var n = 0;
    rest.forEach(function (it) { if (cur && it.cat !== cur) return; feed.appendChild(card(it)); n++; });
    if (!n) feed.appendChild(el("p", "mg-empty", "இந்த வகையில் செய்திகள் இல்லை."));
  }
  function fillChips() {
    var cats = []; rest.forEach(function (it) { if (it.cat && cats.indexOf(it.cat) < 0) cats.push(it.cat); });
    ["" ].concat(cats).forEach(function (c) {
      var b = el("button", "mg-chip" + (c === cur ? " on" : ""), c || "அனைத்தும்"); b.type = "button"; b.setAttribute("aria-pressed", c === cur ? "true" : "false");
      b.addEventListener("click", function () { cur = c; [].forEach.call(chips.children, function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); }); drawFeed(); });
      chips.appendChild(b);
    });
  }

  var today = $("mgToday"); if (today) { try { var n = new Date(); today.textContent = n.toLocaleDateString("ta-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }); today.setAttribute("datetime", n.toISOString().slice(0, 10)); } catch (e) {} }
  if (!items.length) { feed.appendChild(el("p", "mg-empty", "செய்திகள் விரைவில் சேர்க்கப்படும்.")); return; }
  fillTicker(); fillFeatured(); fillChips(); drawFeed();
  var h = (location.hash || "").slice(1); if (h && by(h)) openIt(by(h));
})();
