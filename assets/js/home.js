/* DYFI Tamil Nadu — home page YouTube cards + Bhagat Singh video players (data: assets/js/videos-data.js) */
(function () {
  "use strict";
  var g = document.getElementById("ytGrid"), V = window.DYFI_VIDEOS || [];
  function vid(u) {
    try {
      var x = new URL(u), h = x.hostname.replace(/^(www|m)\./, ""), id = "";
      if (h === "youtu.be") id = x.pathname.slice(1).split("/")[0];
      else if (h.indexOf("youtube") > -1) id = x.searchParams.get("v") || (x.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/) || [])[1] || "";
      return /^[\w-]{11}$/.test(id) ? id : "";
    } catch (e) { return ""; }
  }
  window.DYFI_ytId = vid;

  /* Bhagat Singh section: two responsive 16:9 players; the YouTube iframe loads only after a click (lightweight). */
  var vg = document.getElementById("vgGrid"), IV = (window.DYFI_INSPIRATION_VIDEOS || []).slice(0, 2);
  while (IV.length < 2) IV.push({ url: "", title: "" });
  if (vg) IV.forEach(function (v, n) {
    var id = vid(v.url || ""), box = document.createElement("figure"), fr = document.createElement("div"), cap = document.createElement("figcaption");
    box.className = "vg-item"; fr.className = "vg-fr";
    cap.textContent = v.title || "பகத்சிங் - காணொளி " + (n + 1);
    if (id) {
      var b = document.createElement("button"), im = new Image(), pl = document.createElement("span");
      b.type = "button"; b.className = "vg-play"; b.setAttribute("aria-label", cap.textContent + " - இயக்கு");
      im.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; im.alt = ""; im.loading = "lazy"; im.decoding = "async"; im.width = 480; im.height = 360;
      pl.className = "yt-play"; pl.setAttribute("aria-hidden", "true");
      b.appendChild(im); b.appendChild(pl);
      b.addEventListener("click", function () {
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1";
        f.title = cap.textContent; f.loading = "lazy"; f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
        fr.textContent = ""; fr.appendChild(f);
      });
      fr.appendChild(b);
    } else {
      fr.className += " vg-ph";
      fr.innerHTML = "<i class=\"fab fa-youtube\" aria-hidden=\"true\"></i><b>YouTube வீடியோ " + (n + 1) + " - இணைப்பு சேர்க்கப்பட வேண்டும்</b><code>assets/js/videos-data.js → DYFI_INSPIRATION_VIDEOS[" + n + "].url</code>";
    }
    box.appendChild(fr); box.appendChild(cap); vg.appendChild(box);
  });

  if (!g) return;
  V.slice(0, 3).forEach(function (v) {
    var a = document.createElement("a"), th = document.createElement("div"), id = vid(v.url), pl = document.createElement("span");
    a.className = "yt-card"; a.href = v.url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", (v.title || "YouTube") + " - YouTube-இல் பார்க்க");
    th.className = "yt-th";
    if (id) { var i = new Image(); i.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; i.alt = v.title || "YouTube வீடியோ"; i.loading = "lazy"; i.decoding = "async"; i.width = 480; i.height = 360; th.appendChild(i); }
    else { var ph = document.createElement("b"); ph.className = "yt-ph"; ph.textContent = "YouTube"; th.appendChild(ph); }
    pl.className = "yt-play"; pl.setAttribute("aria-hidden", "true"); th.appendChild(pl); a.appendChild(th);
    if (v.title || v.desc) { var b = document.createElement("div"); b.className = "yt-b"; if (v.title) { var h = document.createElement("h3"); h.textContent = v.title; b.appendChild(h); } if (v.desc) { var p = document.createElement("p"); p.textContent = v.desc; b.appendChild(p); } a.appendChild(b); }
    g.appendChild(a);
  });
})();
