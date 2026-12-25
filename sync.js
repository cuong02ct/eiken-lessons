/* 毎日英語レッスン (standalone web) — Google sign-in + progress sync.
 *
 * Replaces the old JSON export/import feature: progress syncs through
 * Firestore users/{uid} in Firebase project eiken-portal-29910, with the
 * so no device can lose progress. Local storage stays the working copy
 * (offline-first); no login = local progress only.
 *
 * This module has NO floating UI of its own — the Settings panel
 * (settings.js, opened from the ⚙ 設定 button) renders login/logout and
 * sync status from window.EikenSync state.
 *
 * Browser: signInWithPopup (redirect fallback).
 * Android app: native Google Sign-In via window.AndroidAuth; the bridge
 * forwards the ID token to EikenSync.handleAndroidToken().
 *
 * Inert-but-present when the Firebase SDK failed to load (offline /
 * file://): EikenSync still exists so the Settings panel can explain.
 * Firestore rules required:
 *   match /users/{uid} {
 *     allow read, write: if request.auth != null && request.auth.uid == uid;
 *   }
 */
(function () {
  'use strict';
  var FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDNjzEIrQonWvX6j-5iZ5NK0Lgpx4tjwjg',
    authDomain: 'eiken-portal-29910.firebaseapp.com',
    projectId: 'eiken-portal-29910',
    storageBucket: 'eiken-portal-29910.firebasestorage.app',
    messagingSenderId: '908426292431',
    appId: '1:908426292431:web:5ecac5bebc8a1ba8c61bba'
  };
  var PKEY = 'eikenKidsProgress.v1', EKEY = 'eikenExamHistory.v1';
  var LKEY = 'eikenUiLang.v1';
  function tt(key) { return window.EikenI18n ? window.EikenI18n.t(key) : key; }
  function localLang() { try { return localStorage.getItem(LKEY) || null; } catch (e) { return null; } }

  /* ---- merge logic: never regresses progress ---- */
  function read(key, fb) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function best(x, y) { if (!x) return y || null; if (!y) return x; if ((y.c || 0) > (x.c || 0)) return y; if ((y.c || 0) === (x.c || 0) && (y.t || 0) > (x.t || 0)) return y; return x; }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function mergeRec(a, b) {
    if (!isObj(a)) a = null;
    if (!isObj(b)) b = null;
    if (!a) return b; if (!b) return a;
    var out = {}, k;
    for (k in a) out[k] = a[k];
    for (k in b) out[k] = b[k];
    out.done = !!(a.done || b.done);
    out.stars = Math.max(isFinite(a.stars) ? a.stars : 0, isFinite(b.stars) ? b.stars : 0);
    out.seconds = Math.max(isFinite(a.seconds) ? a.seconds : 0, isFinite(b.seconds) ? b.seconds : 0);
    var dates = [a.date, b.date].filter(Boolean).sort();
    out.date = dates.length ? dates[0] : null;
    var seen = {}, words = [];
    (Array.isArray(a.wordsLearned) ? a.wordsLearned : []).concat(Array.isArray(b.wordsLearned) ? b.wordsLearned : []).forEach(function (w) { if (!seen[w]) { seen[w] = 1; words.push(w); } });
    out.wordsLearned = words;
    out.partScores = {};
    var pk = {}, all = Object.keys(isObj(a.partScores) ? a.partScores : {})
      .concat(Object.keys(isObj(b.partScores) ? b.partScores : {}));
    all.forEach(function (key) { pk[key] = 1; });
    Object.keys(pk).forEach(function (key) { out.partScores[key] = best(isObj(a.partScores) ? a.partScores[key] : null, isObj(b.partScores) ? b.partScores[key] : null); });
    out.funCheck = best(a.funCheck, b.funCheck);
    return out;
  }
  function mergeLessons(cur, inc) {
    var out = {}, all = {};
    Object.keys(cur || {}).concat(Object.keys(inc || {})).forEach(function (k) { all[k] = 1; });
    Object.keys(all).forEach(function (k) {
      var r = mergeRec(isObj(cur) ? cur[k] : null, isObj(inc) ? inc[k] : null);
      if (r) out[k] = r;
    });
    return out;
  }
  function mergeExams(cur, inc) {
    var seen = {}, out = [];
    (cur || []).concat(inc || []).forEach(function (r) {
      if (!r) return;
      var k = [r.grade, r.session, r.score, r.total, r.date].join('|');
      if (!seen[k]) { seen[k] = 1; out.push(r); }
    });
    out.sort(function (x, y) { return String(x.date || '').localeCompare(String(y.date || '')); });
    return out.slice(-200);
  }
  function readLocal() {
    var p = read(PKEY, { lessons: {} });
    if (!isObj(p)) p = { lessons: {} };
    if (!isObj(p.lessons)) p.lessons = {};
    var ex = read(EKEY, []); if (!Array.isArray(ex)) ex = [];
    return { lessons: p, examHistory: ex, uiLang: localLang() };
  }
  function writeLocal(data) {
    try {
      localStorage.setItem(PKEY, JSON.stringify(data.lessons));
      localStorage.setItem(EKEY, JSON.stringify(data.examHistory));
      if (data.uiLang && window.EikenI18n && data.uiLang !== window.EikenI18n.getLang()) {
        window.EikenI18n.setLang(data.uiLang);
      }
    } catch (e) {}
  }
  function mergeData(local, cloud) {
    cloud = isObj(cloud) ? cloud : {};
    local = isObj(local) ? local : {};
    var ll = (isObj(local.lessons) && isObj(local.lessons.lessons)) ? local.lessons.lessons : {};
    var cl = (isObj(cloud.lessons) && isObj(cloud.lessons.lessons)) ? cloud.lessons.lessons : {};
    return {
      lessons: { lessons: mergeLessons(ll, cl) },
      examHistory: mergeExams(Array.isArray(local.examHistory) ? local.examHistory : [], Array.isArray(cloud.examHistory) ? cloud.examHistory : []),
      // UI language: an explicit local choice wins; otherwise adopt cloud.
      uiLang: local.uiLang || cloud.uiLang || null
    };
  }
  function snapshot() {
    try { return (localStorage.getItem(PKEY) || '') + '|' + (localStorage.getItem(EKEY) || '') + '|' + (localLang() || ''); }
    catch (e) { return ''; }
  }

  /* ---- state + subscribers (Settings panel) ---- */
  var state = {
    available: false,          // Firebase SDK loaded + initialized
    user: null,                // {uid, displayName, email} | null
    status: 'signed-out',      // signed-out | signing-in | syncing | synced | error | unavailable
    message: '',
    lastSyncedAt: null
  };
  var listeners = [];
  function emit() {
    listeners.forEach(function (fn) { try { fn(state); } catch (e) {} });
  }
  function setState(patch) {
    for (var k in patch) state[k] = patch[k];
    emit();
  }

  var auth = null, db = null, lastSnap = null, syncing = false, authUser = null;
  var pendingToken = null;

  function syncNow(manual) {
    if (!state.user || !db || syncing) return Promise.resolve();
    syncing = true;
    setState({ status: 'syncing', message: '' });
    var ref = db.collection('users').doc(state.user.uid);
    var snapAfterWrite = null;
    return ref.get().then(function (snap) {
      var cloud = snap.exists ? snap.data() : null;
      var merged = mergeData(readLocal(), cloud);
      writeLocal(merged);
      // Snapshot exactly what this upload contains. Progress added while
      // ref.set() is in flight must still look "changed" afterwards, or
      // uploadIfChanged would never send it.
      snapAfterWrite = snapshot();
      try { document.dispatchEvent(new CustomEvent('eiken-progress-synced')); } catch (e) {}
      var payload = { lessons: merged.lessons, examHistory: merged.examHistory, uiLang: merged.uiLang };
      var unchanged = cloud &&
        JSON.stringify({ lessons: cloud.lessons, examHistory: cloud.examHistory, uiLang: cloud.uiLang || null }) === JSON.stringify(payload);
      if (unchanged) return null;
      payload.updatedAt = new Date().toISOString();
      return ref.set(payload);
    }).then(function () {
      lastSnap = snapAfterWrite;
      setState({ status: 'synced', message: '', lastSyncedAt: new Date().toISOString() });
    }).catch(function (e) {
      setState({ status: 'error', message: (e && (e.message || e.code)) || String(e) });
      if (window.console) console.warn('eiken sync:', e);
    }).then(function () { syncing = false; });
  }
  function uploadIfChanged() {
    if (!state.user || syncing) return;
    if (snapshot() === lastSnap) return;
    syncNow(false);
  }

  function login() {
    if (typeof window.AndroidAuth !== 'undefined' && window.AndroidAuth.signIn) {
      setState({ status: 'signing-in', message: '' });
      try { window.AndroidAuth.signIn(); }
      catch (e) { setState({ status: 'error', message: (e && e.message) || String(e) }); }
      return;
    }
    if (!auth) {
      setState({ status: 'unavailable', message: tt('syncMsgOffline') });
      return;
    }
    setState({ status: 'signing-in', message: '' });
    var provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).catch(function (e) {
      if (e && (e.code === 'auth/popup-blocked' ||
                e.code === 'auth/operation-not-supported-in-this-environment')) {
        auth.signInWithRedirect(provider);
        return;
      }
      if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) {
        setState({ status: 'signed-out', message: '' });
        return;
      }
      setState({ status: 'error', message: (e && (e.message || e.code)) || String(e) });
    });
  }
  function logout() {
    if (typeof window.AndroidAuth !== 'undefined' && window.AndroidAuth.signOut) {
      try { window.AndroidAuth.signOut(); } catch (e) {}
    }
    if (auth) { var p = auth.signOut(); if (p && p.catch) p.catch(function () {}); }
    else setState({ user: null, status: 'signed-out', message: '' });
  }
  function handleAndroidToken(idToken) {
    if (!auth) { pendingToken = idToken; window.__pendingAndroidAuthToken = idToken; return; }
    var cred = firebase.auth.GoogleAuthProvider.credential(idToken);
    auth.signInWithCredential(cred).catch(function (e) {
      setState({ status: 'error', message: (e && (e.message || e.code)) || String(e) });
    });
  }
  function handleAndroidError(msg) {
    msg = msg == null ? '' : String(msg);
    if (msg.indexOf('キャンセル') !== -1) {
      setState({ status: state.user ? 'synced' : (auth ? 'signed-out' : 'unavailable'), message: '' });
    } else {
      setState({ status: 'error', message: msg || '' });
    }
  }

  /* Delete account + cloud progress (Play account-deletion requirement).
     Order matters: the Firestore doc must go first, while still signed
     in; after the Auth user is deleted the doc would be unreachable.
     If Auth deletion needs a recent login, the data is already gone and
     the message tells the user to sign in again and retry (idempotent). */
  function deleteAccount() {
    if (!state.user || !db) return Promise.reject(new Error(tt('syncMsgNotLoggedIn')));
    var uid = state.user.uid;
    setState({ status: 'syncing', message: '' });
    return db.collection('users').doc(uid).delete().then(function () {
      try {
        localStorage.removeItem(PKEY);
        localStorage.removeItem(EKEY);
      } catch (e) {}
      lastSnap = null;
      try { document.dispatchEvent(new CustomEvent('eiken-progress-synced')); } catch (e) {}
      if (typeof window.AndroidAuth !== 'undefined' && window.AndroidAuth.signOut) {
        try { window.AndroidAuth.signOut(); } catch (e) {}
      }
      if (authUser && authUser.delete) return authUser.delete();
      return null;
    }).then(function () {
      authUser = null;
      setState({ user: null, status: 'signed-out', message: '', lastSyncedAt: null });
    }).catch(function (e) {
      var msg = (e && e.code === 'auth/requires-recent-login')
        ? tt('syncMsgReloginDelete')
        : ((e && (e.message || e.code)) || String(e));
      setState({ status: 'error', message: msg });
      throw e;
    });
  }

  /* ---- Firebase init (SDK loaded via CDN script tags before this file) ---- */
  if (typeof firebase !== 'undefined' && firebase.auth && firebase.firestore) {
    try {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      state.available = true;
      if (auth.getRedirectResult) auth.getRedirectResult().catch(function () {});
      auth.onAuthStateChanged(function (u) {
        authUser = u || null;
        if (u) {
          setState({
            user: { uid: u.uid, displayName: u.displayName || '', email: u.email || '' },
            status: 'syncing', message: ''
          });
          syncNow(false);
        } else {
          lastSnap = null;
          setState({ user: null, status: 'signed-out', message: '' });
        }
      });
      document.addEventListener('visibilitychange', function () {
        if (!state.user) return;
        if (document.visibilityState === 'hidden') uploadIfChanged();
        else syncNow(false);
      });
      window.addEventListener('pagehide', uploadIfChanged);
      setInterval(uploadIfChanged, 30000);
      if (pendingToken) { var t = pendingToken; pendingToken = null; handleAndroidToken(t); }
    } catch (e) {
      auth = null; db = null;
      state.available = false;
      state.status = 'unavailable';
    }
  } else {
    state.status = 'unavailable';
  }
  // Token forwarded by the Android bridge before this module loaded.
  if (window.__pendingAndroidAuthToken) {
    var pt = window.__pendingAndroidAuthToken;
    window.__pendingAndroidAuthToken = null;
    handleAndroidToken(pt);
  }

  window.EikenSync = {
    login: login,
    logout: logout,
    syncNow: syncNow,
    deleteAccount: deleteAccount,
    getState: function () { return state; },
    onChange: function (fn) { listeners.push(fn); fn(state); },
    handleAndroidToken: handleAndroidToken,
    handleAndroidError: handleAndroidError,
    _mergeData: mergeData
  };
})();
