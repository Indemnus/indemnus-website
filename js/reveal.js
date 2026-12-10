// Staggered scroll reveals for pages that mark elements with data-r.
(function () {
  if (!document.documentElement.classList.contains('fx')) return; // static fallback: no effects
  // Pages with <body data-auto-reveal> get their reveal marks added here (no markup changes needed).
  if (document.body && document.body.hasAttribute('data-auto-reveal')) {
    var sel = [
      '.page-hero .eyebrow', '.page-hero h1', '.page-hero .lead', '.page-hero .jump',
      '.section-head', '.two-col > *', '.card-grid > *', '.why-grid > *', '.line-detail',
      '.form-card', '.aside', '.legal > *', '.cta-inner > *'
    ].join(',');
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      if (!el.hasAttribute('data-r')) el.setAttribute('data-r', '');
    });
  }
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-r]'));
  if (!els.length) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function done(el) {
    // once revealed, drop the reveal styles so hover effects behave normally
    setTimeout(function () { el.removeAttribute('data-r'); el.classList.remove('in'); el.style.removeProperty('--d'); }, 1500 + (parseInt(el.style.getPropertyValue('--d'), 10) || 0));
  }
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.style.setProperty('--d', (n++ * 120) + 'ms');
      en.target.classList.add('in');
      done(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
