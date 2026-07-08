/**
 * Redirect first-time visitors to the landing page before Flutter boots.
 * Skips only when the user already chose "ورود به نسخه وب" (flag is false).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'flutter.should_show_installation_flow';
  var LOOP_GUARD_KEY = 'aia_application_redirect_guard';
  var FLUTTER_PRELOAD_PARAM = 'aia_flutter_preload';

  function isFlutterPreloadMode() {
    try {
      return new URLSearchParams(window.location.search).get(FLUTTER_PRELOAD_PARAM) === '1';
    } catch (error) {
      return false;
    }
  }

  function ensureFlagInitialized() {
    try {
      if (localStorage.getItem(STORAGE_KEY) === null) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(true));
      }
    } catch (error) {
      // Ignore storage errors (private mode, etc.)
    }
  }

  function readShouldShowLanding() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null || raw === undefined) return true;
      return JSON.parse(raw) !== false;
    } catch (error) {
      return true;
    }
  }

  function isRealLandingDocument() {
    return !!document.getElementById('application-landing');
  }

  function isFlutterShellDocument() {
    return !!document.getElementById('splash') && !isRealLandingDocument();
  }

  function getLandingUrl() {
    var baseEl = document.querySelector('base');
    if (baseEl && baseEl.getAttribute('href')) {
      return new URL('application/index.html', baseEl.href).href;
    }

    return window.location.origin + '/application/index.html';
  }

  function clearLoopGuard() {
    try {
      sessionStorage.removeItem(LOOP_GUARD_KEY);
    } catch (error) {
      // Ignore
    }
  }

  function markLoopGuard() {
    try {
      sessionStorage.setItem(LOOP_GUARD_KEY, '1');
    } catch (error) {
      // Ignore
    }
  }

  function hasLoopGuard() {
    try {
      return sessionStorage.getItem(LOOP_GUARD_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  ensureFlagInitialized();

  if (isFlutterPreloadMode()) {
    clearLoopGuard();
    return;
  }

  if (isRealLandingDocument()) {
    clearLoopGuard();
    return;
  }

  if (!readShouldShowLanding()) {
    clearLoopGuard();
    return;
  }

  var landingUrl = getLandingUrl();
  var alreadyOnLandingFile = /\/application\/index\.html$/i.test(window.location.pathname);

  if (alreadyOnLandingFile) {
    // SPA fallback served Flutter index.html instead of the landing file.
    if (hasLoopGuard()) {
      clearLoopGuard();
      return;
    }
    markLoopGuard();
    window.location.replace(landingUrl);
    return;
  }

  if (isFlutterShellDocument()) {
    if (hasLoopGuard() && window.location.pathname.indexOf('/application') !== -1) {
      clearLoopGuard();
      return;
    }
    markLoopGuard();
    window.location.replace(landingUrl);
  }
})();
