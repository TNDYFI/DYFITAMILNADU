/* DYFI Tamil Nadu — homepage Instagram / Facebook gallery.
   Each Instagram tile starts as a light link card and is upgraded to the official Instagram embed
   only when it scrolls near the viewport (embed.js is fetched once, on demand).
   If Instagram blocks the embed, the link card simply stays. Facebook share links cannot be embedded, so they stay as preview cards. */
(function () {
  "use strict";
  var tiles = [].slice.call(document.querySelectorAll(".so-t[data-ig]"));
  if (!tiles.length) return;
  var state = 0, queue = [];                       // 0 = idle, 1 = loading, 2 = ready, 3 = failed
  function ready(cb) {
    if (state === 2 || window.instgrm) { state = 2; cb(); return; }
    if (state === 3) return;
    queue.push(cb);
    if (state === 1) return;
    state = 1;
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.instagram.com/embed.js";
    s.onload = function () { state = 2; var q = queue.splice(0); q.forEach(function (f) { f(); }); };
    s.onerror = function () { state = 3; queue = []; };
    document.head.appendChild(s);
  }
  function mount(t) {
    if (t.dataset.done) return; t.dataset.done = "1";
    var bq = document.createElement("blockquote"), fb = t.firstElementChild;
    bq.className = "instagram-media";
    bq.setAttribute("data-instgrm-permalink", t.dataset.ig + "?utm_source=ig_embed&utm_campaign=loading");
    bq.setAttribute("data-instgrm-version", "14");
    if (fb) bq.appendChild(fb);                    // link card stays inside as the fallback
    t.appendChild(bq);
    ready(function () { try { window.instgrm.Embeds.process(); t.classList.add("is-embed"); } catch (e) {} });
  }
  if (!("IntersectionObserver" in window)) { tiles.forEach(mount); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } });
  }, { rootMargin: "500px 0px" });
  tiles.forEach(function (t) { io.observe(t); });
})();
