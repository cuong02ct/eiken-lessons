/* 毎日英語レッスン (standalone web) — Settings panel.
 *
 * Opened from the ⚙ 設定 button in the top bar (index.html). Contains:
 *   1. Google login / logout + Firestore sync status (sync.js) —
 *      this replaces the old JSON export/import feature.
 *   2. Listening speed selector 1x / 1.25x / 1.5x (audio-rate.js,
 *      default 1.25x, persisted, applied to every <audio>).
 * Palette matches the app (cream / ink #6b4423 / orange gradient).
 */
(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent =
    '#settings-overlay{position:fixed;inset:0;z-index:100000;background:rgba(80,50,20,.45);' +
    'display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}' +
    '#settings-overlay.open{display:flex}' +
    '#settings-card{background:#fffdf6;border:3px solid #f0dcc0;border-radius:26px;' +
    'max-width:460px;width:100%;max-height:calc(100vh - 32px);overflow-y:auto;' +
    'padding:22px 20px;color:#6b4423;box-shadow:0 18px 44px rgba(90,55,15,.3);box-sizing:border-box;' +
    'font-family:"Hiragino Maru Gothic ProN","Yu Gothic UI","Hiragino Sans","Noto Sans JP",system-ui,sans-serif}' +
    '#settings-card h2{margin:0 0 4px;font-size:21px}' +
    '#settings-card h3{margin:20px 0 8px;font-size:16.5px}' +
    '#settings-card p{margin:6px 0;line-height:1.7;font-size:14.5px}' +
    '.set-row{display:flex;flex-wrap:wrap;gap:9px;margin-top:10px}' +
    '.set-btn{border:0;cursor:pointer;color:#fff;font:inherit;font-weight:900;border-radius:999px;' +
    'padding:11px 22px;font-size:15.5px;background:linear-gradient(135deg,#ff9d5c,#f2762e);' +
    'box-shadow:0 4px 0 #d95f1e;min-height:44px}' +
    '.set-btn:active{transform:translateY(2px);box-shadow:0 2px 0 #d95f1e}' +
    '.set-btn.sub{background:#fff;color:#6b4423;border:2px solid #f0c98f;box-shadow:0 4px 0 #e8d3ae}' +
    '.set-btn:disabled{opacity:.55;cursor:default}' +
    '#settings-status{font-weight:800;font-size:14.5px;margin-top:8px;overflow-wrap:anywhere}' +
    '#settings-status.ok{color:#3f8f5f}#settings-status.err{color:#c0392b}' +
    '.rate-group{display:flex;gap:8px;margin-top:6px}' +
    '.rate-opt{flex:1;min-height:48px;border-radius:16px;border:3px solid #f0dcc0;background:#fff;' +
    'font:inherit;font-size:17px;font-weight:900;color:#6b4423;cursor:pointer;padding:10px 4px}' +
    '.rate-opt.active{border-color:#f2762e;background:linear-gradient(180deg,#fff3e2,#ffe7d6);color:#d95f1e}' +
    '.lang-group{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}' +
    '.lang-opt{min-height:48px;border-radius:16px;border:3px solid #f0dcc0;background:#fff;' +
    'font:inherit;font-size:15.5px;font-weight:900;color:#6b4423;cursor:pointer;padding:10px 6px}' +
    '.lang-opt.active{border-color:#f2762e;background:linear-gradient(180deg,#fff3e2,#ffe7d6);color:#d95f1e}' +
    '#settings-close{float:right}';
  document.head.appendChild(style);

  var overlay = document.createElement('div');
  overlay.id = 'settings-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  function tt(key, vars) { return window.EikenI18n ? window.EikenI18n.t(key, vars) : key; }
  function renderStatic() {
    overlay.setAttribute('aria-label', tt('settings'));
    overlay.innerHTML =
      '<div id="settings-card">' +
      '<button type="button" class="set-btn sub" id="settings-close">' + tt('settingsClose') + '</button>' +
      '<h2>' + tt('settings') + '</h2>' +
      '<h3>' + tt('languageTitle') + '</h3>' +
      '<p>' + tt('languageDesc') + '</p>' +
      '<div class="lang-group" id="settings-lang-group" role="group" aria-label="' + tt('languageTitle') + '">' +
      (window.EikenI18n ? window.EikenI18n.LANGS : []).map(function (l) {
        return '<button type="button" class="lang-opt" data-lang="' + l.code + '">' + l.label + '</button>';
      }).join('') +
      '</div>' +
      '<h3>' + tt('syncTitle') + '</h3>' +
      '<p>' + tt('syncDesc') + '</p>' +
      '<div id="settings-account"></div>' +
      '<div id="settings-status"></div>' +
      '<div class="set-row" id="settings-actions"></div>' +
      '<h3>' + tt('speedTitle') + '</h3>' +
      '<p>' + tt('speedDesc') + '</p>' +
      '<div class="rate-group" id="settings-rate-group" role="group" aria-label="' + tt('speedTitle') + '">' +
      '<button type="button" class="rate-opt" data-rate="1">×1</button>' +
      '<button type="button" class="rate-opt" data-rate="1.25">×1.25</button>' +
      '<button type="button" class="rate-opt" data-rate="1.5">×1.5</button>' +
      '</div>' +
      '</div>';
    accountEl = overlay.querySelector('#settings-account');
    statusEl = overlay.querySelector('#settings-status');
    actionsEl = overlay.querySelector('#settings-actions');
    overlay.querySelector('#settings-close').addEventListener('click', close);
    overlay.querySelectorAll('.rate-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.EikenRate) window.EikenRate.set(parseFloat(b.dataset.rate));
        renderRate();
      });
    });
    overlay.querySelectorAll('.lang-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.EikenI18n) window.EikenI18n.setLang(b.dataset.lang);
      });
    });
    renderLang();
    renderRate();
  }
  function renderLang() {
    var cur = window.EikenI18n ? window.EikenI18n.getLang() : 'ja';
    overlay.querySelectorAll('.lang-opt').forEach(function (b) {
      var on = b.dataset.lang === cur;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function mount() { document.body.appendChild(overlay); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  var accountEl, statusEl, actionsEl;
  renderStatic();

  function fmtTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    var loc = window.EikenI18n ? window.EikenI18n.getLang() : 'ja-JP';
    return d.toLocaleDateString(loc) + ' ' +
      d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  }

  function renderSync(state) {
    accountEl.innerHTML = '';
    actionsEl.innerHTML = '';
    statusEl.className = '';
    var sync = window.EikenSync;
    function addBtn(label, fn, sub, disabled) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'set-btn' + (sub ? ' sub' : '');
      b.textContent = label;
      b.disabled = !!disabled;
      b.addEventListener('click', fn);
      actionsEl.appendChild(b);
      return b;
    }
    if (!state || state.status === 'unavailable') {
      statusEl.textContent = tt('syncUnavailable');
      statusEl.className = 'err';
      // In the Android app, native sign-in can still run; the token is
      // queued by sync.js and exchanged once the SDK is reachable.
      if (typeof window.AndroidAuth !== 'undefined' && sync) {
        addBtn(tt('loginGoogle'), function () { sync.login(); });
      }
      return;
    }
    if (state.user) {
      var who = document.createElement('p');
      who.style.fontWeight = '900';
      who.style.overflowWrap = 'anywhere';
      who.textContent = tt('loggedIn', { name: state.user.displayName || '', email: state.user.email ? '（' + state.user.email + '）' : '' });
      accountEl.appendChild(who);
      if (state.status === 'syncing' || state.status === 'signing-in') {
        statusEl.textContent = tt('syncing');
      } else if (state.status === 'error') {
        statusEl.textContent = tt('syncError', { msg: state.message || '' });
        statusEl.className = 'err';
      } else {
        statusEl.textContent = tt('synced', { time: state.lastSyncedAt ? '（' + fmtTime(state.lastSyncedAt) + '）' : '' });
        statusEl.className = 'ok';
      }
      addBtn(tt('syncNow'), function () { if (sync) sync.syncNow(true); }, false,
             state.status === 'syncing');
      addBtn(tt('logout'), function () { if (sync) sync.logout(); }, true);
      var delBtn = addBtn(tt('deleteAccount'), function () {
        if (!sync || !sync.deleteAccount) return;
        if (!window.confirm(tt('deleteConfirm'))) return;
        delBtn.disabled = true;
        sync.deleteAccount().catch(function () { delBtn.disabled = false; });
      }, true, state.status === 'syncing');
      delBtn.style.color = '#c0392b';
      delBtn.style.borderColor = '#e6a49c';
    } else {
      statusEl.textContent = state.status === 'signing-in'
        ? tt('loggingIn')
        : (state.status === 'error'
            ? tt('loginError', { msg: state.message || '' })
            : tt('notLoggedIn'));
      if (state.status === 'error') statusEl.className = 'err';
      addBtn(tt('loginGoogle'), function () { if (sync) sync.login(); }, false,
             state.status === 'signing-in');
    }
  }

  function renderRate() {
    var cur = window.EikenRate ? window.EikenRate.get() : 1.25;
    overlay.querySelectorAll('.rate-opt').forEach(function (b) {
      var on = parseFloat(b.dataset.rate) === cur;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function open() {
    renderStatic();
    if (window.EikenSync) renderSync(window.EikenSync.getState());
    overlay.classList.add('open');
  }
  function close() { overlay.classList.remove('open'); }

  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  function bindButtons() {
    document.querySelectorAll('#settingsBtn, [data-settings-btn]').forEach(function (b) {
      if (b.dataset.settingsBound) return;
      b.dataset.settingsBound = '1';
      b.addEventListener('click', open);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindButtons);
  } else bindButtons();

  document.addEventListener('eiken-lang-changed', function () {
    var wasOpen = overlay.classList.contains('open');
    renderStatic();
    if (wasOpen && window.EikenSync) renderSync(window.EikenSync.getState());
  });
  if (window.EikenSync) window.EikenSync.onChange(renderSync);
  // After a cloud merge, refresh whichever screen is showing.
  document.addEventListener('eiken-progress-synced', function () {
    var home = document.getElementById('home');
    var menu = document.getElementById('menu');
    var onHome = (home && home.style.display !== 'none') ||
                 (menu && menu.style.display !== 'none');
    if (onHome && typeof window.renderHome === 'function') {
      window.renderHome();
    }
    if (typeof window.render === 'function' && document.getElementById('summary')) {
      window.render();
    }
  });

  window.EikenSettings = { open: open, close: close };
})();
