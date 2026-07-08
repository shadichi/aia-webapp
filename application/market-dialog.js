/**
 * Market picker dialog for the /application landing page.
 */
(function (global) {
  'use strict';

  var dialogEl = null;
  var tabsEl = null;
  var listEl = null;
  var activePlatform = 'android';
  var showTabs = false;

  function detectDevicePlatform() {
    var ua = navigator.userAgent || '';
    var platform = navigator.platform || '';

    if (/android/i.test(ua)) {
      return 'android';
    }

    if (/iPhone|iPod/i.test(ua)) {
      return 'ios';
    }

    if (/iPad/i.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      return 'ios';
    }

    return 'other';
  }

  function resolveInitialPlatform(devicePlatform) {
    var config = global.AiaMarketsConfig;
    if (!config) return 'android';

    if (devicePlatform === 'android' || devicePlatform === 'ios') {
      var hasMarkets = config.getEnabledMarkets(devicePlatform).length > 0;
      return hasMarkets ? devicePlatform : (config.getEnabledPlatforms()[0] || { id: 'android' }).id;
    }

    return (config.getEnabledPlatforms()[0] || { id: 'android' }).id;
  }

  function getDialogElements() {
    if (dialogEl) return;

    dialogEl = document.getElementById('market-dialog');
    tabsEl = document.getElementById('market-dialog-tabs');
    listEl = document.getElementById('market-dialog-list');
  }

  function renderTabs() {
    if (!tabsEl) return;

    var config = global.AiaMarketsConfig;
    var platforms = config.getEnabledPlatforms();

    tabsEl.innerHTML = '';
    tabsEl.classList.toggle('hidden', !showTabs);

    if (!showTabs) return;

    platforms.forEach(function (tab) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'market-dialog__tab';
      button.dataset.platform = tab.id;
      button.textContent = tab.label;

      if (tab.id === activePlatform) {
        button.classList.add('market-dialog__tab--active');
        button.setAttribute('aria-selected', 'true');
      } else {
        button.setAttribute('aria-selected', 'false');
      }

      button.addEventListener('click', function () {
        activePlatform = tab.id;
        renderTabs();
        renderList();
      });

      tabsEl.appendChild(button);
    });
  }

  function renderList() {
    if (!listEl) return;

    var config = global.AiaMarketsConfig;
    var markets = config.getEnabledMarkets(activePlatform);

    listEl.innerHTML = '';

    if (markets.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'market-dialog__empty';
      empty.textContent = 'مارکتی برای این پلتفرم فعال نیست.';
      listEl.appendChild(empty);
      return;
    }

    markets.forEach(function (market) {
      var link = document.createElement('a');
      link.className = 'market-dialog__row';
      link.href = market.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      var icon = document.createElement('img');
      icon.className = 'market-dialog__row-icon';
      icon.src = market.icon;
      icon.alt = '';
      icon.width = 28;
      icon.height = 28;
      icon.loading = 'lazy';

      var label = document.createElement('span');
      label.className = 'market-dialog__row-label';
      label.textContent = market.labelFa || market.label;

      var chevron = document.createElement('span');
      chevron.className = 'market-dialog__row-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';

      link.appendChild(icon);
      link.appendChild(label);
      link.appendChild(chevron);
      listEl.appendChild(link);
    });
  }

  function openDialog() {
    getDialogElements();
    if (!dialogEl) return;

    var devicePlatform = detectDevicePlatform();
    showTabs = devicePlatform === 'other';
    activePlatform = resolveInitialPlatform(devicePlatform);

    renderTabs();
    renderList();

    dialogEl.classList.remove('hidden');
    dialogEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('market-dialog-open');

    var closeBtn = dialogEl.querySelector('.market-dialog__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDialog() {
    getDialogElements();
    if (!dialogEl) return;

    dialogEl.classList.add('hidden');
    dialogEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('market-dialog-open');
  }

  function bindDialogEvents() {
    getDialogElements();
    if (!dialogEl) return;

    var backdrop = dialogEl.querySelector('.market-dialog__backdrop');
    var closeBtn = dialogEl.querySelector('.market-dialog__close');

    if (backdrop) {
      backdrop.addEventListener('click', closeDialog);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDialog);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && dialogEl && !dialogEl.classList.contains('hidden')) {
        closeDialog();
      }
    });
  }

  function init() {
    bindDialogEvents();
  }

  global.AiaMarketDialog = {
    open: openDialog,
    close: closeDialog,
    detectDevicePlatform: detectDevicePlatform,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
