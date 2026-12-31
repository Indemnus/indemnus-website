// Indemnus site scripts
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  document.querySelectorAll('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () { btn.parentElement.classList.toggle('open'); });
  });

  // Header shrinks on scroll + back-to-top button
  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Reveal-on-scroll animations
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = (i % 4) * 80 + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Prefill quote / contact forms from the URL (?zip=50265&type=Auto)
  var params = new URLSearchParams(window.location.search);
  var zip = document.getElementById('q-zip');
  var type = document.getElementById('q-type');
  var topic = document.getElementById('c-topic');
  if (zip && params.get('zip')) zip.value = params.get('zip');
  if (type && params.get('type')) {
    var want = params.get('type').toLowerCase();
    Array.prototype.forEach.call(type.options, function (o) {
      if (o.text.toLowerCase().indexOf(want) === 0) type.value = o.value;
    });
  }
  if (topic && params.get('topic')) topic.value = params.get('topic');

  // Scale the reCAPTCHA widget down when the form card is narrower than 304px.
  function fitCaptcha(form) {
    var box = form.querySelector('.form-captcha');
    var widget = form.querySelector('.g-recaptcha');
    if (!box || !widget) return;
    var inner = box.firstElementChild;
    widget.style.transform = '';
    widget.style.transformOrigin = 'center top';
    box.style.height = '';
    box.style.minHeight = '';
    if (inner) { inner.style.height = ''; inner.style.minHeight = ''; }
    var available = box.clientWidth || form.clientWidth;
    var width = 304;
    var height = widget.offsetHeight || 78;
    if (available && width > available) {
      var scale = available / width;
      var fitted = Math.ceil(height * scale);
      widget.style.transform = 'scale(' + scale + ')';
      box.style.height = fitted + 'px';
      box.style.minHeight = fitted + 'px';
      if (inner) {
        inner.style.height = fitted + 'px';
        inner.style.minHeight = fitted + 'px';
      }
    }
  }

  function captchaPresent(form) {
    return !!(form.querySelector('.g-recaptcha, [data-netlify-recaptcha], iframe[src*="recaptcha"]'));
  }

  function captchaResponse(form) {
    var field = form.querySelector('[name="g-recaptcha-response"]');
    if (field && field.value) return field.value;
    if (window.grecaptcha && typeof window.grecaptcha.getResponse === 'function') {
      try { return window.grecaptcha.getResponse() || ''; } catch (e) { return ''; }
    }
    return '';
  }

  function resetCaptcha() {
    if (window.grecaptcha && typeof window.grecaptcha.reset === 'function') {
      try { window.grecaptcha.reset(); } catch (e) {}
    }
  }

  function pathOf(url) {
    try { return (new URL(url, location.href).pathname.replace(/\/$/, '') || '/'); }
    catch (e) { return ''; }
  }

  // Lead-capture submit: posts the form in the background (Netlify Forms by default).
  // If the send fails for any reason, the visitor sees phone/email fallback with their
  // details pre-filled in an email link, so a quote request is never lost.
  document.querySelectorAll('form.form-card').forEach(function (form) {
    fitCaptcha(form);
    if (window.MutationObserver) {
      new MutationObserver(function () { fitCaptcha(form); }).observe(form, { childList: true, subtree: true });
    }
    window.addEventListener('resize', function () { fitCaptcha(form); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      var err = form.querySelector('.form-err');
      var captchaErr = form.querySelector('.form-captcha-err');
      var btn = form.querySelector('button[type=submit]');
      if (err) err.hidden = true;
      if (msg) msg.hidden = true;
      if (captchaErr) captchaErr.hidden = true;
      if (location.protocol !== 'file:' && captchaPresent(form) && !captchaResponse(form)) {
        if (captchaErr) captchaErr.hidden = false;
        return;
      }
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending...'; }
      var data = new FormData(form);
      var body = new URLSearchParams();
      data.forEach(function (v, k) { body.append(k, v); });
      function ok() {
        if (msg) msg.hidden = false;
        form.reset();
        resetCaptcha();
        fitCaptcha(form);
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
      }
      function fail() {
        if (err) {
          var lines = [];
          data.forEach(function (v, k) { if (k !== 'form-name' && k !== 'bot-field' && k !== 'g-recaptcha-response' && v) lines.push(k.replace(/_/g, ' ') + ': ' + v); });
          var a = err.querySelector('.mailfallback');
          if (a) a.href = 'mailto:service@indemnus.com?subject=' + encodeURIComponent('Quote request') + '&body=' + encodeURIComponent(lines.join('\n'));
          err.hidden = false;
        }
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
      }
      // Local preview (file://) has no form handler, so show the success message.
      if (location.protocol === 'file:') { ok(); return; }
      var ctl = window.AbortController ? new AbortController() : null;
      var t = setTimeout(function () { if (ctl) ctl.abort(); }, 10000);
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString(), signal: ctl ? ctl.signal : undefined })
        .then(function (r) {
          clearTimeout(t);
          // Netlify rejects a failed captcha by redirecting back to this page.
          var here = pathOf(location.href);
          var landed = pathOf(r.url);
          if (!r.ok || (landed && here && landed === here && here !== '/')) { fail(); return; }
          ok();
        })
        .catch(function () { clearTimeout(t); fail(); });
    });
  });
})();
