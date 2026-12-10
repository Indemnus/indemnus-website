/* Indemnus FAQ chatbot (plain JavaScript, no libraries, no network calls).
 *
 * - Answers come from js/chatbot-faq.js (edit that file to change answers).
 * - Nothing is sent anywhere. Chat history is kept only in this browser tab
 *   (sessionStorage) and disappears when the tab is closed. No cookies.
 *
 * AI HOOK (for later): set window.IndemnusChat.answerProvider to a function:
 *     window.IndemnusChat.answerProvider = async function (text, context) {
 *       // return a string (shown as plain text), { html: '...' } (shown as HTML),
 *       // or null to let the built-in FAQ matcher answer.
 *     };
 *   It is called first for every typed question. If it throws, takes longer than
 *   `providerTimeoutMs`, or returns null, the FAQ matcher is used instead.
 */
(function (root) {
  'use strict';

  var IC = root.IndemnusChat = root.IndemnusChat || {};
  if (typeof IC.answerProvider === 'undefined') IC.answerProvider = null;
  if (typeof IC.providerTimeoutMs === 'undefined') IC.providerTimeoutMs = 8000;

  /* ---------- Matching (no DOM needed, so it can be tested in node) ---------- */
  function norm(s) {
    return ' ' + String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9*\s]/g, ' ')
      .replace(/\s+/g, ' ').trim() + ' ';
  }

  function kwHit(text, kw) {
    var k = norm(kw).trim();
    if (!k) return false;
    if (k.charAt(k.length - 1) === '*') return text.indexOf(' ' + k.slice(0, -1)) !== -1;
    return text.indexOf(' ' + k + ' ') !== -1 || text.indexOf(' ' + k + 's ') !== -1 ||
           text.indexOf(' ' + k + 'es ') !== -1;
  }

  function score(text, topic) {
    var total = 0, best = 0;
    (topic.keywords || []).forEach(function (kw) {
      if (kwHit(text, kw)) {
        var words = norm(kw).trim().replace(/\*$/, '').split(' ').length;
        var s = words * 2 + (words > 1 ? 1 : 0);
        total += s;
        if (s > best) best = s;
      }
    });
    return { total: total, best: best };
  }

  // Returns the best topic or null (below threshold).
  function match(input, faq) {
    faq = faq || root.IndemnusFAQ;
    if (!faq || !faq.topics) return null;
    var text = norm(input);
    var winner = null, ws = null;
    faq.topics.forEach(function (t) {
      var s = score(text, t);
      if (s.total < 2) return;
      if (!winner || s.total > ws.total || (s.total === ws.total && s.best > ws.best)) {
        winner = t; ws = s;
      }
    });
    return winner;
  }

  // True if the text looks like an SSN, card number or policy number.
  function looksSensitive(input) {
    var s = String(input);
    if (/\b\d{3}[- ]\d{2}[- ]\d{4}\b/.test(s) || /\b\d{9}\b/.test(s)) return true;
    if (/\d(?:[ -]?\d){12,18}/.test(s)) return true;
    if (/\b(policy|account|acct|claim)\s*(number|no\.?|num|#)?\s*(is|:|#)?\s*[a-z]{0,4}[- ]?\d{5,}/i.test(s)) return true;
    return false;
  }

  IC.match = match;
  IC.looksSensitive = looksSensitive;
  if (typeof module !== 'undefined' && module.exports) module.exports = { match: match, looksSensitive: looksSensitive, norm: norm };

  if (typeof document === 'undefined') return;

  /* ---------- Widget ---------- */
  var STORE = 'indemnus-chat-v1';
  var faq = root.IndemnusFAQ;
  if (!faq) return;

  var reduceMotion = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var history = [];
  try { history = JSON.parse(root.sessionStorage.getItem(STORE) || '[]') || []; } catch (e) { history = []; }
  if (!Array.isArray(history)) history = [];

  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function save() {
    try { root.sessionStorage.setItem(STORE, JSON.stringify(history.slice(-40))); } catch (e) {}
  }

  document.body.classList.add('has-chatbot');

  var launcher = el('button', 'ic-launcher', {
    type: 'button', 'aria-label': 'Open iBoy chat', 'aria-expanded': 'false', 'aria-controls': 'ic-panel'
  });
  launcher.innerHTML =
    '<img class="ic-ico-chat ic-avatar-img" src="img/iboy-avatar.png" width="60" height="60" alt="">' +
    '<svg class="ic-ico-close" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>';

  var panel = el('section', 'ic-panel', {
    id: 'ic-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'ic-title', tabindex: '-1', hidden: ''
  });
  panel.innerHTML =
    '<header class="ic-head">' +
      '<img class="ic-head-avatar" src="img/iboy-avatar.png" width="44" height="44" alt="">' +
      '<div class="ic-head-text"><h2 id="ic-title">iBoy</h2><p>Indemnus help bot &middot; quick answers</p></div>' +
      '<button type="button" class="ic-close" aria-label="Close chat">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '</header>' +
    '<div class="ic-log" role="log" aria-live="polite" aria-label="Chat messages" tabindex="0"></div>' +
    '<div class="ic-person-bar">Need a person? <a href="tel:8009799030">800-979-9030</a> <span aria-hidden="true">&middot;</span> <a href="mailto:service@indemnus.com">Email us</a></div>' +
    '<form class="ic-form" autocomplete="off">' +
      '<label for="ic-input" class="ic-sr">Type your question</label>' +
      '<input id="ic-input" class="ic-input" type="text" maxlength="300" placeholder="Type your question&hellip;" enterkeyhint="send">' +
      '<button type="submit" class="ic-send" aria-label="Send message">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 20.5v-6.8l11-1.7-11-1.7V3.5L22 12z"/></svg></button>' +
    '</form>' +
    '<p class="ic-foot">No quotes or coverage advice here. Don&rsquo;t share policy, Social Security or card numbers.</p>';

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  var log = panel.querySelector('.ic-log');
  var form = panel.querySelector('.ic-form');
  var input = panel.querySelector('.ic-input');
  var closeBtn = panel.querySelector('.ic-close');
  var isOpen = false;

  var scrollRaf = 0;
  function scrollDown() { log.scrollTop = log.scrollHeight; }
  // Show the start of a tall bot answer; otherwise follow the bottom.
  function scrollFor(row, who) {
    var tall = who === 'bot' && row.offsetHeight > log.clientHeight - 16;
    if (tall) log.scrollTop = Math.max(0, row.offsetTop - log.offsetTop - 12); else scrollDown();
  }
  function settleScroll(row, who) {
    scrollFor(row, who);
    if (!root.requestAnimationFrame) return;
    if (scrollRaf && root.cancelAnimationFrame) root.cancelAnimationFrame(scrollRaf);
    scrollRaf = root.requestAnimationFrame(function () { scrollFor(row, who); });
  }

  function chips(extraTopics) {
    var wrap = el('div', 'ic-chips', { role: 'group', 'aria-label': 'Topics' });
    faq.topics.forEach(function (t) {
      if (!t.quick) return;
      var b = el('button', 'ic-chip' + (t.id === 'person' ? ' ic-chip-person' : ''), { type: 'button' });
      b.textContent = t.quick;
      b.addEventListener('click', function () { userSays(t.quick, t); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  function footerChips() {
    var wrap = el('div', 'ic-chips ic-chips-mini', { role: 'group', 'aria-label': 'More options' });
    var more = el('button', 'ic-chip', { type: 'button' });
    more.textContent = 'More topics';
    more.addEventListener('click', function () { botSays('<p>Pick a topic:</p>', true, true); });
    var person = el('button', 'ic-chip ic-chip-person', { type: 'button' });
    person.textContent = 'Talk to a person';
    person.addEventListener('click', function () {
      var t = byId('person');
      userSays('Talk to a person', t);
    });
    wrap.appendChild(more); wrap.appendChild(person);
    return wrap;
  }

  function byId(id) {
    for (var i = 0; i < faq.topics.length; i++) if (faq.topics[i].id === id) return faq.topics[i];
    return null;
  }

  function addMsg(who, content, isHtml, opts) {
    opts = opts || {};
    var row = el('div', 'ic-msg ic-' + who);
    var bubble = el('div', 'ic-bubble');
    if (isHtml) bubble.innerHTML = content; else bubble.textContent = content;
    row.appendChild(bubble);
    if (opts.chips) row.appendChild(chips());
    else if (opts.mini) row.appendChild(footerChips());
    if (opts.noAnim || reduceMotion) row.classList.add('ic-noanim');
    log.appendChild(row);
    settleScroll(row, who);
    return row;
  }

  function remember(who, content, isHtml, opts) {
    history.push({ w: who, c: content, h: !!isHtml, k: opts && opts.chips ? 1 : (opts && opts.mini ? 2 : 0) });
    save();
  }

  function botSays(html, withChips, noMini) {
    var opts = withChips ? { chips: true } : (noMini ? {} : { mini: true });
    addMsg('bot', html, true, opts);
    remember('bot', html, true, opts);
  }

  var busy = false;

  function userSays(text, topic) {
    if (busy) return;
    var sensitive = !topic && looksSensitive(text);
    var shown = sensitive ? '[Message removed for your privacy]' : text;
    addMsg('user', shown, false);
    remember('user', shown, false);
    if (sensitive) { botSays(faq.sensitive); return; }
    if (topic) { botSays(topic.answer); return; }
    respond(text);
  }

  function withTimeout(p, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(new Error('timeout')); } }, ms);
      p.then(function (v) { if (!done) { done = true; clearTimeout(t); resolve(v); } },
             function (e) { if (!done) { done = true; clearTimeout(t); reject(e); } });
    });
  }

  function faqAnswer(text) {
    var t = match(text, faq);
    botSays(t ? t.answer : faq.fallback);
  }

  function respond(text) {
    var provider = IC.answerProvider;
    if (typeof provider !== 'function') { faqAnswer(text); return; }
    busy = true;
    var typing = addMsg('bot', 'Typing\u2026', false, { noAnim: true });
    typing.classList.add('ic-typing');
    var ctx = { history: history.slice(-10).map(function (m) { return { from: m.w, text: m.h ? '' : m.c }; }) };
    var p;
    try { p = Promise.resolve(provider(text, ctx)); } catch (e) { p = Promise.reject(e); }
    withTimeout(p, IC.providerTimeoutMs).then(function (res) {
      return res;
    }, function () { return null; }).then(function (res) {
      busy = false;
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      if (res && typeof res === 'object' && typeof res.html === 'string') { botSays(res.html); }
      else if (typeof res === 'string' && res) { botSays(escapeHtml(res)); }
      else faqAnswer(text);
    });
  }

  function escapeHtml(s) {
    return '<p>' + String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>') + '</p>';
  }

  /* ---------- Open / close ---------- */
  function isMobile() { return root.matchMedia && root.matchMedia('(max-width: 600px)').matches; }

  function open(focus) {
    if (isOpen) return;
    isOpen = true;
    panel.hidden = false;
    // force reflow so the open transition runs
    void panel.offsetWidth;
    panel.classList.add('ic-open');
    document.body.classList.add('ic-is-open');
    launcher.setAttribute('aria-expanded', 'true');
    launcher.setAttribute('aria-label', 'Close iBoy chat');
    if (!log.childNodes.length) startConversation();
    if (history.length > 1) scrollDown(); else log.scrollTop = 0;
    if (focus !== false) { isMobile() ? panel.focus() : input.focus(); }
  }

  function close(returnFocus) {
    if (!isOpen) return;
    isOpen = false;
    panel.classList.remove('ic-open');
    document.body.classList.remove('ic-is-open');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-label', 'Open iBoy chat');
    var done = function () { if (!isOpen) panel.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 220);
    if (returnFocus !== false) launcher.focus();
  }

  function startConversation() {
    if (history.length) {
      history.forEach(function (m) {
        addMsg(m.w, m.c, m.h, { noAnim: true, chips: m.k === 1, mini: m.k === 2 });
      });
    } else {
      var g = addMsg('bot', faq.greeting, true, { chips: true, noAnim: true });
      remember('bot', faq.greeting, true, { chips: true });
    }
  }

  launcher.addEventListener('click', function () { isOpen ? close() : open(); });
  closeBtn.addEventListener('click', function () { close(); });

  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
    // On phones the panel covers the screen, so keep Tab inside it.
    if (e.key === 'Tab' && isMobile()) {
      var f = panel.querySelectorAll('a[href],button:not([disabled]),input,[tabindex="0"]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || busy) return;
    input.value = '';
    userSays(text, null);
  });

  // Optional: add ?chat=open to any page address to open the chat on load.
  try {
    if (new URLSearchParams(root.location.search).get('chat') === 'open') {
      panel.style.transition = 'none';
      open(false);
      setTimeout(function () { panel.style.transition = ''; }, 50);
    }
  } catch (e) {}

  IC.open = function () { open(); };
  IC.close = function () { close(); };
})(typeof window !== 'undefined' ? window : globalThis);
