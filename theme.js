/* Light / Dark switch. Without this script the page is light, or dark when the system is.
   A choice is kept in this browser only (localStorage); nothing is sent anywhere.
   It also closes an open language menu on a click elsewhere or Escape, and switches the home page's
   demo between Word and Whole sentence (without this script the demo shows Word). */
(function () {
  var root = document.documentElement;
  var KEY = 'pagegloss-theme';
  root.classList.add('js');

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch (e) { return null; }
  }
  function systemDark() {
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; }
  }
  function current() {
    return saved() || (systemDark() ? 'dark' : 'light');
  }
  function paint() {
    var t = current();
    var buttons = document.querySelectorAll('.theme button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-theme') === t));
    }
  }
  function choose(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    paint();
  }

  var pick = saved();
  if (pick) { root.setAttribute('data-theme', pick); }

  function wire() {
    var buttons = document.querySelectorAll('.theme button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () { choose(this.getAttribute('data-theme')); });
    }
    paint();
    // The language menu works as a plain <details>; this only closes it on a click elsewhere or Escape.
    document.addEventListener('click', function (e) {
      var menus = document.querySelectorAll('.lang-menu[open]');
      for (var j = 0; j < menus.length; j++) {
        if (!menus[j].contains(e.target)) { menus[j].removeAttribute('open'); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') { return; }
      var menus = document.querySelectorAll('.lang-menu[open]');
      for (var j = 0; j < menus.length; j++) {
        menus[j].removeAttribute('open');
        menus[j].querySelector('summary').focus();
      }
    });
    // The demo's Word / Whole sentence switch: it shows one view of the panel and marks the sentence on the page.
    var demo = document.querySelector('.demo');
    if (demo) {
      var scopes = demo.querySelectorAll('.segc button');
      var show = function (scope) {
        for (var k = 0; k < scopes.length; k++) {
          scopes[k].setAttribute('aria-pressed', String(scopes[k].getAttribute('data-scope') === scope));
        }
        var views = demo.querySelectorAll('[data-view]');
        for (var v = 0; v < views.length; v++) { views[v].hidden = views[v].getAttribute('data-view') !== scope; }
        demo.classList.toggle('on-sentence', scope === 'sentence');
      };
      for (var k = 0; k < scopes.length; k++) {
        scopes[k].addEventListener('click', function () { show(this.getAttribute('data-scope')); });
      }
    }
    try {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () { if (!saved()) { paint(); } };
      if (mq.addEventListener) { mq.addEventListener('change', onChange); } else if (mq.addListener) { mq.addListener(onChange); }
    } catch (e) {}
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', wire); } else { wire(); }
})();
