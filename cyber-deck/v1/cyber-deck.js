/*!
 * cyber-deck.js v1.5
 * Optional helpers for pages built with cyber-deck.css: a saved theme
 * switcher, nav status, busy state, a confirm dialog and toasts.
 * The stylesheet works without it.
 *
 * Usage (in <head>, after the stylesheet, without defer, so the saved theme
 * is applied before the page draws):
 *   <script src="https://style.rogues.nexus/cyber-deck/v1/cyber-deck.js"></script>
 *
 * API (on window.cd)
 *   cd.theme.get() / cd.theme.set('night' | 'hazard' | 'signal')
 *     Any <select data-cd-theme> is wired up automatically.
 *   cd.status('Text', 'ready' | 'busy' | 'error' | 'idle')
 *     Updates every [data-cd-status] element (a .cd-dot and a .cd-label).
 *   cd.busy(scope, true | false [, 'Text'])
 *     Disables buttons in scope and swaps [data-cd-busy] / [data-cd-idle].
 *   cd.confirm('Title', 'Message' [, { ok: 'Delete', cancel: 'Keep' }])
 *     Returns a Promise that resolves true (confirmed) or false.
 *   cd.toast('Title' [, 'Text'] [, { tone: 'info', timeout: 5000 }])
 *     tone: 'primary' (default), 'info', 'success' or 'hazard'.
 *     timeout: milliseconds; 0 keeps it until dismissed.
 *
 * All text is set with textContent, never as HTML.
 */
(function (window, document) {
  'use strict';

  var THEMES = ['night', 'hazard', 'signal'];
  var KEY = 'cd-theme';
  var root = document.documentElement;
  var stack = null;

  function valid(t) { return THEMES.indexOf(t) !== -1; }
  function byId(x) { return typeof x === 'string' ? document.getElementById(x) : x; }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    return e;
  }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ---- Theme ---- */
  function readSaved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function getTheme() { return valid(root.dataset.theme) ? root.dataset.theme : 'night'; }
  function applyTheme(t, save) {
    if (!valid(t)) t = 'night';
    root.dataset.theme = t;
    each(document.querySelectorAll('select[data-cd-theme]'), function (s) { s.value = t; });
    if (save) { try { localStorage.setItem(KEY, t); } catch (e) {} }
    root.dispatchEvent(new CustomEvent('cd-themechange', { detail: { theme: t } }));
    return t;
  }

  // Apply the saved theme now, before the body draws.
  var saved = readSaved();
  if (valid(saved)) root.dataset.theme = saved;

  ready(function () {
    each(document.querySelectorAll('select[data-cd-theme]'), function (s) {
      s.value = getTheme();
      s.addEventListener('change', function () { applyTheme(s.value, true); });
    });
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) applyTheme(e.newValue, false); });

  /* ---- Status ---- */
  var STATES = ['ready', 'busy', 'error', 'idle'];
  function status(text, state) {
    if (STATES.indexOf(state) === -1) state = 'ready';
    each(document.querySelectorAll('[data-cd-status]'), function (box) {
      box.setAttribute('data-state', state);
      var label = box.querySelector('.cd-label');
      if (label && text != null) label.textContent = text;
      var dot = box.querySelector('.cd-dot');
      if (dot) {
        STATES.forEach(function (s) { dot.classList.remove('cd-dot--' + s); });
        if (state !== 'ready') dot.classList.add('cd-dot--' + state);
      }
    });
  }

  /* ---- Busy ---- */
  function busy(scope, on, text) {
    scope = byId(scope) || document.body;
    on = !!on;
    if (on) scope.setAttribute('aria-busy', 'true'); else scope.removeAttribute('aria-busy');
    each(scope.querySelectorAll('button, input[type="submit"]'), function (b) {
      if (on && !b.disabled) { b.disabled = true; b.setAttribute('data-cd-was-enabled', ''); }
      else if (!on && b.hasAttribute('data-cd-was-enabled')) { b.disabled = false; b.removeAttribute('data-cd-was-enabled'); }
    });
    each(scope.querySelectorAll('[data-cd-busy]'), function (n) { n.hidden = !on; });
    each(scope.querySelectorAll('[data-cd-idle]'), function (n) { n.hidden = on; });
    if (on) status(text || 'Working', 'busy');
  }

  /* ---- Confirm dialog ---- */
  function confirmBox(title, message, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var dlg = el('dialog');
      var id = 'cd-dlg-' + Math.random().toString(36).slice(2, 8);
      var h = el('h3', '', title || 'Confirm');
      h.id = id;
      dlg.setAttribute('aria-labelledby', id);
      dlg.appendChild(h);
      if (message) dlg.appendChild(el('p', '', message));
      var form = el('form', 'cd-row');
      form.method = 'dialog';
      var ok = el('button', 'cd-btn', opts.ok || 'Confirm'); ok.value = 'ok';
      var cancel = el('button', 'cd-btn cd-btn--ghost', opts.cancel || 'Cancel'); cancel.value = 'cancel';
      [ok, cancel].forEach(function (b) { var w = el('span', 'cd-btn-wrap'); w.appendChild(b); form.appendChild(w); });
      dlg.appendChild(form);
      dlg.addEventListener('close', function () {
        resolve(dlg.returnValue === 'ok');
        dlg.remove();
      });
      document.body.appendChild(dlg);
      dlg.showModal();
      cancel.focus(); // safer default: Enter does not confirm by accident
    });
  }

  /* ---- Toasts ---- */
  var TONES = ['info', 'success', 'hazard'];
  function toast(title, text, opts) {
    if (text && typeof text === 'object') { opts = text; text = null; }
    opts = opts || {};
    if (!stack || !document.body.contains(stack)) {
      stack = document.querySelector('.cd-toast-stack[data-cd-toasts]');
      if (!stack) {
        stack = el('div', 'cd-toast-stack');
        stack.setAttribute('data-cd-toasts', '');
        stack.setAttribute('role', 'status');
        document.body.appendChild(stack);
      }
    }
    var t = el('div', 'cd-toast' + (TONES.indexOf(opts.tone) !== -1 ? ' cd-toast--' + opts.tone : ''));
    t.appendChild(el('p', 'cd-toast__title', title || ''));
    if (text) t.appendChild(el('p', 'cd-toast__text', text));
    var close = el('button', 'cd-toast__close', 'X');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    var timer = null;
    function dismiss() { if (timer) clearTimeout(timer); t.remove(); }
    close.addEventListener('click', dismiss);
    t.appendChild(close);
    stack.appendChild(t);
    var ms = opts.timeout == null ? 5000 : Number(opts.timeout);
    if (ms > 0) timer = setTimeout(dismiss, ms);
    return { element: t, dismiss: dismiss };
  }

  window.cd = {
    version: '1.5',
    theme: { list: THEMES.slice(), get: getTheme, set: function (t) { return applyTheme(t, true); } },
    status: status,
    busy: busy,
    confirm: confirmBox,
    toast: toast
  };
}(window, document));
