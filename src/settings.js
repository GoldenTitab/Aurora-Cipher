(function (root) {
  'use strict';
  var DEFAULTS = Object.freeze({
    enabled: true,
    autoConvert: true,
    showButton: true,
    warnBeforeSend: true,
    fixNumbers: true,
    fixZwnj: true,
    scope: 'all', // all | chat
    uiLang: 'fa', // fa | en
    theme: 'dark' // dark | light | system
  });
  var BOOL_KEYS = ['enabled', 'autoConvert', 'showButton', 'warnBeforeSend', 'fixNumbers', 'fixZwnj'];
  // Storage is untrusted input: only known keys with known value shapes survive.
  function sanitize(input) {
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = DEFAULTS[k]; });
    if (!input || typeof input !== 'object') return out;
    BOOL_KEYS.forEach(function (k) { if (typeof input[k] === 'boolean') out[k] = input[k]; });
    if (input.scope === 'all' || input.scope === 'chat') out.scope = input.scope;
    else if (typeof input.strictChatOnly === 'boolean') out.scope = input.strictChatOnly ? 'chat' : 'all';
    if (input.uiLang === 'fa' || input.uiLang === 'en') out.uiLang = input.uiLang;
    if (input.theme === 'dark' || input.theme === 'light' || input.theme === 'system') out.theme = input.theme;
    return out;
  }
  root.CipherSettings = { DEFAULTS: DEFAULTS, sanitize: sanitize };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.CipherSettings;
