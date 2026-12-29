(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var settings = window.CipherSettings.sanitize(null);
  var mode = 'smart'; // smart | fa | en — smart is the one shared algorithm
  var BOOLS = ['enabled', 'autoConvert', 'showButton', 'warnBeforeSend', 'fixNumbers', 'fixZwnj'];

  function t(key) { return window.CipherI18n.t(settings.uiLang, key); }
  function applyI18n() {
    document.documentElement.lang = settings.uiLang;
    document.documentElement.dir = settings.uiLang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = settings.theme;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    var v = $('version'); if (v) { var ver = ''; try { ver = chrome.runtime.getManifest().version; } catch (e) {} v.textContent = t('version') + ' ' + ver; }
    run();
  }
  function reflect() {
    BOOLS.forEach(function (k) { var el = $(k); if (el) el.checked = settings[k]; });
    ['scope', 'uiLang', 'theme'].forEach(function (k) { var el = $(k); if (el) el.value = settings[k]; });
  }
  function save() {
    settings = window.CipherSettings.sanitize(settings);
    try { chrome.storage.local.set(settings); } catch (e) {}
    applyI18n();
  }
  function run() {
    var input = $('testInput'), output = $('testOutput'), status = $('status');
    if (!input || !output) return;
    var text = input.value;
    var out = '';
    if (text) {
      if (mode === 'fa') out = window.Cipher.convertEnToFa(text, settings);
      else if (mode === 'en') out = window.Cipher.convertFaToEn(text, settings);
      else out = window.Cipher.smartConvert(text, settings).text;
    }
    output.value = out;
    if (status) status.textContent = text ? (out !== text ? t('changed') : t('unchanged')) : '';
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.classList.toggle('primary', b.dataset.mode === mode);
      b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    });
  }
  function init() {
    BOOLS.concat(['scope', 'uiLang', 'theme']).forEach(function (k) {
      var el = $(k); if (!el) return;
      el.addEventListener('change', function () {
        settings[k] = el.type === 'checkbox' ? el.checked : el.value;
        save();
      });
    });
    document.querySelectorAll('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { mode = b.dataset.mode; run(); });
    });
    var input = $('testInput');
    if (input) input.addEventListener('input', run);
    var copy = $('copyOut');
    if (copy) copy.addEventListener('click', function () {
      var value = $('testOutput').value, status = $('status');
      function done(ok) { if (status) status.textContent = ok ? t('copied') : t('copyFail'); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    });
    var clear = $('clearBtn');
    if (clear) clear.addEventListener('click', function () { input.value = ''; run(); input.focus(); });
    var swap = $('swapBtn');
    if (swap) swap.addEventListener('click', function () { input.value = $('testOutput').value; run(); input.focus(); });
    var opts = $('openOptions');
    if (opts) opts.addEventListener('click', function () { try { chrome.runtime.openOptionsPage(); } catch (e) {} });
    try {
      chrome.storage.local.get(null, function (res) {
        settings = window.CipherSettings.sanitize(res);
        reflect(); applyI18n();
      });
      chrome.storage.onChanged.addListener(function (changes, area) {
        if (area !== 'local') return;
        var next = Object.assign({}, settings);
        Object.keys(changes).forEach(function (k) { next[k] = changes[k].newValue; });
        settings = window.CipherSettings.sanitize(next);
        reflect(); applyI18n();
      });
    } catch (e) { reflect(); applyI18n(); }
  }
  document.addEventListener('DOMContentLoaded', init);
})();
