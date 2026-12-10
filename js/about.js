// About page: staggered scroll reveals and the drawing timeline line.
(function () {
  if (!document.documentElement.classList.contains('fx')) return; // static fallback: no effects
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-r]'));
  if (!els.length) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); }
  else {
    // Siblings that enter together fade in one after another.
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', (n++ * 130) + 'ms');
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  var steps = document.querySelector('.ab-steps');
  if (steps) {
    var tick = function () {
      var r = steps.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.7 - r.top) / r.height;
      steps.style.setProperty('--p', Math.max(0, Math.min(1, p)));
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }
})();
