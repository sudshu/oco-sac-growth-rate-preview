(function () {
  "use strict";
  var FROM = "oco-sac-growth-rate", TO = "oco-sac-growth-rate-host", frames = [];
  function originOf(src) {
    try { return new URL(src, location.href).origin; }
    catch (e) { var a = document.createElement("a"); a.href = src; return a.protocol + "//" + a.host; }
  }
  function offset(f) { return Math.max(0, parseFloat(f.el.getAttribute("data-oco-sac-offset")) || 0); }
  function tell(f) {
    var w = f.el.contentWindow; if (!w || !f.live) return;
    var r = f.el.getBoundingClientRect(), off = offset(f);
    try {
      w.postMessage({ source: TO, v: 1, type: "viewport", top: off - (r.top + f.el.clientTop),
                      height: (window.innerHeight || document.documentElement.clientHeight) - off }, f.origin);
    } catch (e) {}
  }
  function find() {
    var els = document.querySelectorAll("iframe[data-oco-sac-embed]");
    for (var i = 0; i < els.length; i++) {
      var known = false;
      for (var j = 0; j < frames.length; j++) if (frames[j].el === els[i]) known = true;
      if (known) continue;
      var f = { el: els[i], origin: originOf(els[i].getAttribute("src") || ""), live: false };
      frames.push(f);
      els[i].addEventListener("load", (function (f) { return function () { f.origin = originOf(f.el.getAttribute("src") || ""); f.live = true; tell(f); }; })(f));
    }
  }
  function handle(e, d) {
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (e.source !== f.el.contentWindow || e.origin !== f.origin) continue;
      f.live = true;
      if (d.type === "height") {
        var h = Math.ceil(+d.height);
        if (h > 0 && h < 200000) f.el.style.height = Math.max(h, 150) + "px";
      } else if (d.type === "scroll") {
        var t = +d.top, r = f.el.getBoundingClientRect();
        if (isFinite(t)) window.scrollTo(0, Math.max(0, (window.pageYOffset || document.documentElement.scrollTop || 0) + r.top + f.el.clientTop + t - offset(f)));
      }
      tell(f);
      return true;
    }
    return false;
  }
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (!d || typeof d !== "object" || d.source !== FROM) return;
    if (!handle(e, d)) { find(); handle(e, d); }
  });
  var queued = false;
  function tellAll() { queued = false; for (var i = 0; i < frames.length; i++) tell(frames[i]); }
  function moved() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) window.requestAnimationFrame(tellAll); else setTimeout(tellAll, 16);
  }
  window.addEventListener("scroll", moved, { passive: true });
  window.addEventListener("resize", moved);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", find); else find();
})();
