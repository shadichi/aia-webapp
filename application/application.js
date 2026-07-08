/**
 * AiA /application landing page
 * Shows immediately while Flutter engine loads in the background.
 */
(function () {
  'use strict';

  var STORAGE_PREFIX = 'flutter.';
  var INSTALLATION_FLOW_KEY = 'should_show_installation_flow';
  var THEME_KEY = 'theme';
  var ASSET_BASE = 'assets/';
  var FLUTTER_READY_MESSAGE = 'aia-flutter-ready';
  var FLUTTER_PRELOAD_PARAM = 'aia_flutter_preload';

  var SPLASH_MIN_MS = 1500;
  var SPLASH_MAX_MS = 2000;
  var ENTER_APP_TIMEOUT_MS = 12000;

  var state = {
    flutterReady: false,
    enteringApp: false,
    preloadStarted: false,
    preloadIframe: null,
  };

  function readPref(key, defaultValue) {
    try {
      var raw = localStorage.getItem(STORAGE_PREFIX + key);
      if (raw === null || raw === undefined) return defaultValue;
      return JSON.parse(raw);
    } catch (error) {
      return defaultValue;
    }
  }

  function writePref(key, value) {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  }

  function ensureInstallationFlowFlagInitialized() {
    if (localStorage.getItem(STORAGE_PREFIX + INSTALLATION_FLOW_KEY) === null) {
      writePref(INSTALLATION_FLOW_KEY, true);
    }
  }

  function shouldShowInstallationFlow() {
    var value = readPref(INSTALLATION_FLOW_KEY, true);
    return value !== false;
  }

  function markInstallationFlowSeen() {
    writePref(INSTALLATION_FLOW_KEY, false);
  }

  function getFlutterAppRoot() {
    var baseEl = document.querySelector('base');
    if (baseEl && baseEl.href) {
      return new URL('..', baseEl.href).href;
    }

    var path = window.location.pathname.replace(/\/?application(\/index\.html)?\/?$/i, '/');
    if (!path.endsWith('/')) {
      path += '/';
    }
    return window.location.origin + path;
  }

  function getFlutterPreloadUrl() {
    var root = getFlutterAppRoot();
    var url = new URL(root, window.location.href);
    url.searchParams.set(FLUTTER_PRELOAD_PARAM, '1');
    return url.href;
  }

  function resolveTheme() {
    var saved = readPref(THEME_KEY, null);
    if (saved === 'dark' || saved === 'light') return saved;

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'dark';
  }

  function assetPath(name, theme) {
    return ASSET_BASE + name + '_' + theme + '.svg';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0F1623' : '#FAFAFA');
    }

    var splashLogo = document.getElementById('splash-logo');
    var desktopLogo = document.getElementById('desktop-logo');
    var mobileLogo = document.getElementById('mobile-logo');
    var illustration = document.getElementById('illustration');

    if (splashLogo) splashLogo.src = assetPath('mobile_logo', theme);
    if (desktopLogo) desktopLogo.src = assetPath('desktop_logo', theme);
    if (mobileLogo) mobileLogo.src = assetPath('mobile_logo', theme);
    if (illustration) illustration.src = assetPath('illustration', theme);

    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    var isDark = theme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'حالت روشن' : 'حالت تاریک');
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }

  function toggleTheme() {
    var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark'
      ? 'light'
      : 'dark';
    writePref(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  }

  function hideSplash() {
    var splash = document.getElementById('splash');
    if (!splash) return;

    splash.classList.add('splash--hidden');
    setTimeout(function () {
      splash.classList.add('hidden');
      splash.setAttribute('aria-busy', 'false');
    }, 420);
  }

  function showAppLoading() {
    var splash = document.getElementById('splash');
    if (!splash) return;

    splash.classList.remove('hidden', 'splash--hidden');
    splash.setAttribute('aria-busy', 'true');
    splash.setAttribute('aria-live', 'polite');
    document.body.style.overflow = 'hidden';
  }

  function showLanding() {
    var landing = document.getElementById('application-landing');
    if (landing) {
      landing.classList.remove('hidden');
      landing.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function hideLanding(onDone) {
    var landing = document.getElementById('application-landing');
    if (!landing) {
      if (onDone) onDone();
      return;
    }

    landing.classList.add('landing--hidden');
    setTimeout(function () {
      landing.classList.add('hidden');
      landing.setAttribute('aria-hidden', 'true');
      if (onDone) onDone();
    }, 450);
  }

  function markFlutterReady() {
    state.flutterReady = true;
  }

  function handlePreloadMessage(event) {
    if (event.origin !== window.location.origin) return;
    if (!event.data || event.data.type !== FLUTTER_READY_MESSAGE) return;
    markFlutterReady();
  }

  function startFlutterPreload() {
    if (state.preloadStarted) return;
    state.preloadStarted = true;

    window.addEventListener('message', handlePreloadMessage);

    var iframe = document.createElement('iframe');
    iframe.id = 'flutter-preload-frame';
    iframe.title = 'AiA preload';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('tabindex', '-1');
    iframe.loading = 'eager';
    iframe.style.cssText =
      'position:absolute;width:0;height:0;border:0;visibility:hidden;pointer-events:none';
    iframe.src = getFlutterPreloadUrl();
    document.body.appendChild(iframe);
    state.preloadIframe = iframe;
  }

  function goToFlutterApp() {
    window.location.replace(getFlutterAppRoot());
  }

  function waitForFlutterReady(onReady) {
    if (state.flutterReady) {
      onReady();
      return;
    }

    var done = false;

    function finish() {
      if (done) return;
      done = true;
      window.removeEventListener('message', onMessage);
      clearInterval(pollTimer);
      clearTimeout(timeoutTimer);
      onReady();
    }

    function onMessage(event) {
      if (event.origin !== window.location.origin) return;
      if (!event.data || event.data.type !== FLUTTER_READY_MESSAGE) return;
      markFlutterReady();
      finish();
    }

    window.addEventListener('message', onMessage);

    var pollTimer = setInterval(function () {
      if (state.flutterReady) {
        finish();
      }
    }, 100);

    var timeoutTimer = setTimeout(finish, ENTER_APP_TIMEOUT_MS);
  }

  function enterWebApp() {
    if (state.enteringApp) return;
    state.enteringApp = true;

    markInstallationFlowSeen();

    var enterBtn = document.getElementById('enter-web-btn');
    if (enterBtn) enterBtn.classList.add('is-loading');

    hideLanding(function () {
      if (state.flutterReady) {
        goToFlutterApp();
        return;
      }

      showAppLoading();
      waitForFlutterReady(goToFlutterApp);
    });
  }

  function applyInstallButtonVisibility() {
    var installBtn = document.getElementById('install-app-btn');
    if (!installBtn) return;

    var enabled = !window.AiaMarketsConfig
      || window.AiaMarketsConfig.isInstallButtonEnabled();

    installBtn.classList.toggle('hidden', !enabled);
    installBtn.setAttribute('aria-hidden', enabled ? 'false' : 'true');
    installBtn.tabIndex = enabled ? 0 : -1;
  }

  function bindEvents() {
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', toggleTheme);
    }

    var enterBtn = document.getElementById('enter-web-btn');
    if (enterBtn) {
      enterBtn.addEventListener('click', enterWebApp);
    }

    var installBtn = document.getElementById('install-app-btn');
    if (installBtn && (!window.AiaMarketsConfig || window.AiaMarketsConfig.isInstallButtonEnabled())) {
      installBtn.addEventListener('click', function () {
        if (window.AiaMarketDialog) {
          window.AiaMarketDialog.open();
        }
      });
    }
  }

  function bootstrapLanding() {
    ensureInstallationFlowFlagInitialized();
    applyTheme(resolveTheme());
    applyInstallButtonVisibility();
    bindEvents();

    if (!shouldShowInstallationFlow()) {
      window.location.replace(getFlutterAppRoot());
      return;
    }

    hideSplash();
    showLanding();
  }

  function init() {
    startFlutterPreload();

    var start = Date.now();
    var targetDelay = SPLASH_MIN_MS + Math.floor(Math.random() * (SPLASH_MAX_MS - SPLASH_MIN_MS));

    function finishSplash() {
      var elapsed = Date.now() - start;
      var remaining = Math.max(0, targetDelay - elapsed);
      setTimeout(bootstrapLanding, remaining);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', finishSplash);
    } else {
      finishSplash();
    }
  }

  init();
})();
