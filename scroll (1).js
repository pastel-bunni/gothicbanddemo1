/* Scroll pop-up: things spring up into place as they enter the screen. */
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = ".mark,.tag,.hero .btn,h2,.ptitle,.latest,.date,.news li,.rec,.band li,.bandphoto,.about,.socials li,form,footer p";
  function init() {
    document.documentElement.classList.add("js");
    var items = [].slice.call(document.querySelectorAll(SEL)).filter(function (e) {
      return !e.parentElement.closest(SEL);
    });
    var seen = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    items.forEach(function (el) {
      var n = seen.get(el.parentElement) || 0;
      seen.set(el.parentElement, n + 1);
      el.style.setProperty("--d", Math.min(n, 6) * 110 + "ms");
      el.classList.add("reveal");
      io.observe(el);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
