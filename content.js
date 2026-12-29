(function () {
  'use strict';
  if (window.__cipherLoaded) return;
  window.__cipherLoaded = true;
  var settings = window.CipherSettings.sanitize(null);
  var MAX_LEN = 20000;
  var dismissed = new WeakMap(), sendBypass = new WeakMap(), lastAuto = new WeakMap();
  var host = null, shadow = null, floatBtn = null, panel = null;
  var currentEl = null, debounce = null;
  function t(k) { return window.CipherI18n.t(settings.uiLang, k); }
  function loadSettings(cb) {
    try { chrome.storage.local.get(null, function (r) { settings = window.CipherSettings.sanitize(r); if (cb) cb(); }); }
    catch (e) { if (cb) cb(); }
  }
  try {
    chrome.storage.onChanged.addListener(function (changes, area) {
      if (area !== 'local') return;
      var next = Object.assign({}, settings);
      Object.keys(changes).forEach(function (k) { next[k] = changes[k].newValue; });
      settings = window.CipherSettings.sanitize(next);
      removeUI();
    });
  } catch (e) {}

  var BLOCKED = { password:1, hidden:1, email:1, tel:1, url:1, number:1, date:1, time:1, file:1, checkbox:1, radio:1, submit:1, button:1, reset:1, image:1, color:1, range:1, month:1, week:1, 'datetime-local':1 };
  function isEditable(el) {
    if (!el || el.disabled || el.readOnly || el.closest('[data-cipher-ignore]')) return false;
    if (el.tagName === 'TEXTAREA') return true;
    if (el.tagName === 'INPUT') return !BLOCKED[(el.type || 'text').toLowerCase()];
    return !!el.isContentEditable;
  }
  function isChatLike(el) {
    var label = ((el.getAttribute('aria-label') || '') + ' ' + (el.getAttribute('data-placeholder') || '') + ' ' +
      (el.getAttribute('placeholder') || '') + ' ' + (el.getAttribute('name') || '')).toLowerCase();
    if (/message|chat|prompt|ask|send|پیام|چت/.test(label)) return true;
    if (el.closest('[class*="chat" i],[class*="composer" i],[class*="prompt" i],[id*="chat" i],[id*="composer" i]')) return true;
    return el.tagName === 'TEXTAREA' || (el.isContentEditable && el.getAttribute('role') === 'textbox');
  }
  function inScope(el) { return isEditable(el) && (settings.scope === 'all' || isChatLike(el)); }
  function editableFrom(node) {
    var el = node && node.closest ? node.closest('textarea,input,[contenteditable]') : null;
    return el && inScope(el) ? el : null;
  }
  function getText(el) {
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') return el.value || '';
    return el.innerText !== undefined ? el.innerText : (el.textContent || '');
  }
  function setText(el, newText) {
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
      var proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
      var desc = Object.getOwnPropertyDescriptor(proto, 'value');
      var caret = null; try { caret = el.selectionStart; } catch (e) {}
      var oldLen = (el.value || '').length;
      if (desc && desc.set) desc.set.call(el, newText); else el.value = newText;
      el.dispatchEvent(new InputEvent('input', { bubbles: true, cancelable: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      if (caret !== null && document.activeElement === el) {
        var pos = Math.max(0, Math.min(newText.length, caret + (newText.length - oldLen)));
        try { el.setSelectionRange(pos, pos); } catch (e) {}
      }
      return;
    }
    el.focus();
    var ok = false;
    try { var sel = window.getSelection(); sel.selectAllChildren(el); ok = document.execCommand('insertText', false, newText); } catch (e) {}
    if (!ok) { el.textContent = newText; el.dispatchEvent(new InputEvent('input', { bubbles: true })); }
  }

  var CSS = [
    ':host{all:initial}',
    '.btn,.panel{position:fixed;z-index:2147483647;font:13px/1.7 Vazir,system-ui,Tahoma,sans-serif;color:#f2f4ff}',
    '.btn{display:none;align-items:center;gap:7px;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700;',
    'border:1px solid rgba(167,180,255,.35);background:linear-gradient(120deg,rgba(124,108,255,.94),rgba(0,182,240,.94));',
    'box-shadow:0 10px 28px rgba(20,30,120,.45)}',
    '.btn:hover{filter:brightness(1.12)}',
    '.panel{width:min(380px,calc(100vw - 16px));max-height:min(70vh,560px);overflow:auto;border-radius:18px;padding:14px;',
    'background:linear-gradient(160deg,rgba(13,18,48,.97),rgba(7,11,29,.97));border:1px solid rgba(167,180,255,.28);',
    'box-shadow:0 24px 60px rgba(0,0,0,.55)}',
    '.panel.light{background:linear-gradient(160deg,rgba(255,255,255,.97),rgba(238,241,255,.97));color:#161a38;border-color:rgba(80,90,200,.25)}',
    '.title{font-weight:800;font-size:13.5px;margin-bottom:8px;display:flex;gap:8px;align-items:center}',
    '.title::before{content:"";width:8px;height:8px;border-radius:50%;background:linear-gradient(120deg,#7c6cff,#00b6f0,#2ee6c8);box-shadow:0 0 10px rgba(0,182,240,.9)}',
    '.row{border:1px solid rgba(167,180,255,.2);border-radius:13px;padding:9px 11px;margin-bottom:8px;background:rgba(255,255,255,.05)}',
    '.light .row{background:rgba(90,100,220,.06)}',
    '.lab{font-size:10.5px;opacity:.75}.txt{overflow-wrap:anywhere}.orig{opacity:.65;text-decoration:line-through}.corr{font-weight:700}',
    '.btns,.foot{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}',
    'button{font:inherit;font-size:12px;padding:6px 13px;border-radius:999px;cursor:pointer;',
    'border:1px solid rgba(167,180,255,.35);background:rgba(255,255,255,.08);color:inherit}',
    'button:hover{border-color:#00b6f0}',
    'button.primary{background:linear-gradient(120deg,#7c6cff,#00b6f0 55%,#2ee6c8);border-color:transparent;color:#fff;font-weight:700}',
    'button:focus-visible{outline:3px solid rgba(0,182,240,.55);outline-offset:2px}'
  ].join('');
  function ensureUI() {
    if (host && host.isConnected) return;
    host = document.createElement('div');
    host.setAttribute('data-cipher-ignore', '');
    shadow = host.attachShadow({ mode: 'closed' });
    var style = document.createElement('style'); style.textContent = CSS; shadow.appendChild(style);
    floatBtn = document.createElement('button');
    floatBtn.type = 'button'; floatBtn.className = 'btn';
    floatBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    floatBtn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!currentEl || !currentEl.isConnected) return;
      var text = getText(currentEl);
      if (text && text.length <= MAX_LEN) {
        applyAndClose(currentEl, window.Cipher.smartConvert(text, settings).text, false);
      }
    });
    shadow.appendChild(floatBtn);
    (document.body || document.documentElement).appendChild(host);
  }
  function removeUI() {
    if (panel) { panel.remove(); panel = null; }
    if (floatBtn) floatBtn.style.display = 'none';
  }
  function positionFloat(el) {
    if (!floatBtn) return;
    var r = el.getBoundingClientRect();
    floatBtn.style.left = Math.max(8, Math.min(window.innerWidth - 150, r.right - 140)) + 'px';
    floatBtn.style.top = Math.max(8, r.top - 42) + 'px';
  }
  function showFloat(el, result) {
    if (!settings.enabled || !settings.showButton) return;
    ensureUI(); currentEl = el;
    floatBtn.textContent = '⇄ ' + t('btn') + (result.issues.length ? ' (' + result.issues.length + ')' : '');
    floatBtn.setAttribute('aria-label', t('btn'));
    floatBtn.style.display = 'inline-flex';
    positionFloat(el);
  }
  function typeLabel(i) {
    return i.type === 'layout-fa' ? t('layoutFa') : i.type === 'layout-en' ? t('layoutEn') : i.type === 'zwnj' ? t('zwnj') : t('ambiguous');
  }
  function mkBtn(label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = cls || ''; b.textContent = label;
    b.addEventListener('click', fn);
    return b;
  }
  function applyAndClose(el, newText, thenSend) {
    setText(el, newText); lastAuto.set(el, newText); removeUI();
    if (thenSend) {
      sendBypass.set(el, true);
      setTimeout(function () { triggerSend(el); sendBypass.delete(el); }, 60);
    } else if (el.isConnected) el.focus();
  }
  function showPanel(el, isSend) {
    ensureUI(); currentEl = el;
    var result = window.Cipher.smartConvert(getText(el), settings);
    if (panel) panel.remove();
    panel = document.createElement('div');
    var light = settings.theme === 'light' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches);
    panel.className = 'panel' + (light ? ' light' : '');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', t('title'));
    panel.dir = settings.uiLang === 'fa' ? 'rtl' : 'ltr';
    var title = document.createElement('div'); title.className = 'title'; title.textContent = t('title');
    panel.appendChild(title);
    result.issues.slice(0, 30).forEach(function (issue) {
      var row = document.createElement('div'); row.className = 'row';
      var lab = document.createElement('div'); lab.className = 'lab'; lab.textContent = typeLabel(issue); row.appendChild(lab);
      var txt = document.createElement('div'); txt.className = 'txt';
      var o = document.createElement('span'); o.className = 'orig'; o.textContent = issue.original;
      var c = document.createElement('span'); c.className = 'corr'; c.textContent = issue.corrected;
      txt.append(o, document.createTextNode(' → '), c); row.appendChild(txt);
      var btns = document.createElement('div'); btns.className = 'btns';
      var alts = issue.alternatives && issue.alternatives.length ? issue.alternatives : [issue.corrected];
      alts.forEach(function (alt) {
        btns.appendChild(mkBtn(issue.type === 'ambiguous' ? alt : t('apply'), '', function () {
          var cur = getText(el);
          applyAndClose(el, cur.slice(0, issue.start) + alt + cur.slice(issue.end), false);
        }));
      });
      if (issue.type === 'ambiguous') {
        btns.appendChild(mkBtn(t('keep'), '', function () { dismissed.set(el, getText(el)); row.remove(); }));
      }
      row.appendChild(btns); panel.appendChild(row);
    });
    var foot = document.createElement('div'); foot.className = 'foot';
    foot.appendChild(mkBtn(t('fixAll'), 'primary', function () {
      applyAndClose(el, window.Cipher.smartConvert(getText(el), settings).text, false);
    }));
    if (isSend) foot.appendChild(mkBtn(t('fixSend'), 'primary', function () {
      applyAndClose(el, window.Cipher.smartConvert(getText(el), settings).text, true);
    }));
    foot.appendChild(mkBtn(t('forceFa'), '', function () { applyAndClose(el, window.Cipher.convertEnToFa(getText(el), settings), false); }));
    foot.appendChild(mkBtn(t('forceEn'), '', function () { applyAndClose(el, window.Cipher.convertFaToEn(getText(el), settings), false); }));
    foot.appendChild(mkBtn(t('close'), '', function () { dismissed.set(el, getText(el)); removeUI(); el.focus(); }));
    panel.appendChild(foot);
    shadow.appendChild(panel);
    var r = el.getBoundingClientRect();
    var w = Math.min(380, window.innerWidth - 16);
    panel.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
    var above = r.top - panel.offsetHeight - 10;
    panel.style.top = Math.max(8, above >= 8 ? above : Math.min(window.innerHeight - panel.offsetHeight - 8, r.bottom + 10)) + 'px';
    var first = panel.querySelector('button'); if (first) first.focus();
  }
  function findSendButton(el) {
    var root = el.closest('form') || el.parentElement;
    for (var i = 0; i < 4 && root; i++) {
      var btn = root.querySelector('button[aria-label*="Send" i],button[aria-label*="ارسال"],button[data-testid*="send" i],button[title*="Send" i]');
      if (btn) return btn;
      root = root.parentElement;
    }
    return null;
  }
  function triggerSend(el) {
    var btn = findSendButton(el);
    if (btn) { btn.click(); return; }
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true }));
    el.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', code: 'Enter', bubbles: true }));
  }
  function evaluate(el, allowAuto) {
    if (!settings.enabled || !inScope(el)) { removeUI(); return; }
    var text = getText(el);
    if (!text || text.trim().length < 2 || text.length > MAX_LEN) { removeUI(); return; }
    if (dismissed.get(el) === text) { removeUI(); return; }
    var result = window.Cipher.smartConvert(text, settings);
    currentEl = el;
    var hasAmbiguous = result.issues.some(function (i) { return i.type === 'ambiguous'; });
    if (allowAuto && settings.autoConvert && result.changed && !hasAmbiguous && lastAuto.get(el) !== text) {
      var confident = !!result.direction || result.issues.every(function (i) {
        return i.confidence === 'dict' || i.confidence === 'rule' || i.confidence === 'context' || i.confidence === 'neighbour';
      });
      if (confident) { lastAuto.set(el, result.text); setText(el, result.text); removeUI(); return; }
    }
    if (result.changed || hasAmbiguous) showFloat(el, result); else removeUI();
  }
  document.addEventListener('input', function (e) {
    var el = editableFrom(e.target);
    if (!el) return;
    if (debounce) clearTimeout(debounce);
    debounce = setTimeout(function () { evaluate(el, true); }, 450);
  }, true);
  document.addEventListener('focusin', function (e) {
    var el = editableFrom(e.target);
    if (el) evaluate(el, false);
  }, true);
  document.addEventListener('focusout', function () {
    setTimeout(function () { if (!panel) removeUI(); }, 250);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && (e.code === 'KeyK' || (e.key || '').toLowerCase() === 'k')) {
      var el = editableFrom(e.target);
      if (!el || !settings.enabled) return;
      e.preventDefault(); e.stopPropagation();
      var text = getText(el);
      if (text && text.length <= MAX_LEN) applyAndClose(el, window.Cipher.smartConvert(text, settings).text, false);
      return;
    }
    if (e.key === 'Escape' && panel) {
      e.preventDefault(); removeUI();
      if (currentEl && currentEl.isConnected) currentEl.focus();
      return;
    }
    if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    var target = editableFrom(e.target);
    if (!target || !isChatLike(target) || !settings.enabled || !settings.warnBeforeSend) return;
    if (sendBypass.get(target)) return;
    var value = getText(target);
    if (!value || value.trim().length < 2 || value.length > MAX_LEN) return;
    if (dismissed.get(target) === value) return;
    var result = window.Cipher.smartConvert(value, settings);
    var blocking = result.changed && result.issues.some(function (i) {
      return (i.type === 'layout-fa' || i.type === 'layout-en') && i.confidence === 'dict';
    });
    if (!blocking) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    showPanel(target, true);
  }, true);
  window.addEventListener('scroll', function () { if (currentEl && floatBtn && floatBtn.style.display !== 'none') positionFloat(currentEl); }, true);
  window.addEventListener('resize', function () { if (currentEl && floatBtn && floatBtn.style.display !== 'none') positionFloat(currentEl); });
  loadSettings(function () {});
})();
