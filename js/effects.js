// Motion only. The site still works if this file is removed.
// Everything stops when the visitor's device asks for reduced motion, or they press "Pause motion" in the footer.
window.khkEffects = (function () {
  var root = document.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  var paused = false;
  try { paused = localStorage.getItem("khk-still") === "1"; } catch (e) {}
  function still() { return paused || reduce.matches; }
  function sync() {
    root.classList.toggle("still", still());
    if (still()) document.querySelectorAll(".pre").forEach(function (el) { el.classList.remove("pre"); });
  }

  // Scroll progress, a thin gold line at the top
  var bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);
  function progress() {
    var max = root.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")";
  }
  addEventListener("scroll", function () { progress(); timeline(); }, { passive: true });
  addEventListener("resize", function () { progress(); timeline(); });

  // History: the gold line draws down as you scroll, and each year fades in once the line reaches it.
  function timeline() {
    var box = document.querySelector(".tl");
    if (!box) return;
    var line = box.querySelector(".tl-line"), items = box.querySelectorAll("li"), r = box.getBoundingClientRect();
    var drawn = still() ? r.height : Math.max(0, Math.min(r.height, innerHeight * 0.7 - r.top));
    box.classList.add("drawing");
    line.style.transform = "scaleY(" + (r.height ? drawn / r.height : 1) + ")";
    items.forEach(function (li) { if (li.offsetTop + 14 <= drawn) li.classList.add("on"); });
  }

  // Sections rise into place. Only things below the screen are ever hidden.
  var seen = "IntersectionObserver" in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      e.target.classList.remove("pre");
      if (e.target.dataset.count) count(e.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });

  function count(el) {
    var m = /^(\D*)(\d[\d,]*)(\D*)$/.exec(el.dataset.count);
    if (!m || still()) return;
    var end = +m[2].replace(/,/g, ""), t0 = performance.now();
    (function step(now) {
      var p = Math.min(1, Math.max(0, (now - t0) / 1400));
      if (p === 1 || still()) { el.textContent = el.dataset.count; return; }
      el.textContent = m[1] + Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + m[3];
      requestAnimationFrame(step);
    })(t0);
  }

  // Network rows scroll sideways. Copies are hidden from screen readers.
  function tickers() {
    document.querySelectorAll(".netrow").forEach(function (ul) {
      ul.classList.remove("run");
      ul.querySelectorAll("[aria-hidden]").forEach(function (n) { n.remove(); });
      if (still() || !ul.children.length) return;
      var set = Array.prototype.slice.call(ul.children), per = Math.max(2, Math.ceil(3000 / (set.length * 226)) * 2);
      for (var i = 1; i < per; i++) set.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute("aria-hidden", "true"); ul.appendChild(c); });
      ul.style.animationDuration = set.length * per * 2.2 + "s";
      ul.classList.add("run");
    });
  }

  function button() {
    var f = document.querySelector(".footbar");
    if (!f || reduce.matches || f.querySelector(".pause")) return;
    var b = document.createElement("button");
    b.className = "pause"; b.type = "button";
    function label() { b.textContent = paused ? "Play motion" : "Pause motion"; }
    b.onclick = function () {
      paused = !paused;
      try { localStorage.setItem("khk-still", paused ? "1" : "0"); } catch (e) {}
      label(); sync(); tickers(); timeline();
    };
    label();
    f.appendChild(b);
  }

  function refresh() {
    document.querySelectorAll("#stats b").forEach(function (el) { el.dataset.count = el.textContent; if (seen) seen.observe(el); });
    if (seen && !still()) {
      document.querySelectorAll(".who .pic,.who .copy,.nethead,.join,.loop,.section-head,#pillars>div,#leaders>li,.steps>li,.event,#committees article,#members>li,main details,.two>div,.cta").forEach(function (el) {
        if (el.closest(".pre") || el.dataset.shown) return;
        el.dataset.shown = "1";
        el.classList.add("reveal");
        if (el.getBoundingClientRect().top > innerHeight) {
          el.style.setProperty("--i", Array.prototype.indexOf.call(el.parentElement.children, el) % 4);
          el.classList.add("pre");
          seen.observe(el);
        }
      });
    }
    tickers(); button(); progress(); timeline(); sync();
  }
  if (reduce.addEventListener) reduce.addEventListener("change", function () { sync(); tickers(); timeline(); });
  return { refresh: refresh };
})();
