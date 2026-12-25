/* Audio playback-rate control for the store edition.
   Levels: 1 / 1.25 / 1.5 — default 1.25. The choice persists in
   localStorage; an invalid or missing stored value falls back to 1.25.
   The visible control is the speed selector in the ⚙ 設定 panel
   (settings.js); set() updates the playbackRate of every <audio>
   element currently in the DOM. Audio files are never modified. */
(function () {
  var KEY = 'eikenStoreAudioRate.v1';
  var RATES = [1, 1.25, 1.5];
  var DEFAULT_RATE = 1.25;
  function get() {
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) {}
    // Exact match only: '1.5junk' or ' 1.5 ' is a corrupted value, not 1.5.
    return (v === '1' || v === '1.25' || v === '1.5') ? parseFloat(v) : DEFAULT_RATE;
  }
  function applyTo(a) {
    if (!a) return;
    try { a.playbackRate = get(); } catch (e) {}
  }
  function applyAll() {
    document.querySelectorAll('audio').forEach(applyTo);
  }
  function label() { return '速度 ×' + get(); }
  function refreshButton() {
    var b = document.getElementById('eikenRateBtn');
    if (b) b.textContent = label();
  }
  function set(r) {
    var rate = RATES.indexOf(r) >= 0 ? r : DEFAULT_RATE;
    try { localStorage.setItem(KEY, String(rate)); } catch (e) {}
    applyAll();
    refreshButton();
  }
  function cycle() {
    var cur = get();
    set(RATES[(RATES.indexOf(cur) + 1) % RATES.length]);
  }
  function init() {
    var b = document.getElementById('eikenRateBtn');
    if (b && !b.dataset.rateBound) {
      b.dataset.rateBound = '1';
      b.addEventListener('click', cycle);
    }
    refreshButton();
    applyAll();
  }
  window.EikenRate = { get: get, set: set, cycle: cycle, applyTo: applyTo, applyAll: applyAll, init: init, RATES: RATES.slice() };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
