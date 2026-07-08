/**
 * AiA market store links — single source of truth.
 * Toggle `enabled` to show/hide a market without removing its config.
 */
(function (global) {
  'use strict';

  var PACKAGE_ID = 'com.aia.app';

  /** Set to false to hide the "نصب اپلیکیشن AiA" button on the landing page. */
  var SHOW_INSTALL_BUTTON = true;

  /** @type {Array<{id:string, enabled:boolean, platform:'android'|'ios', label:string, labelFa:string, icon:string, url:string}>} */
  var MARKETS = [
    // Android
    {
      id: 'googlePlay',
      enabled: true,
      platform: 'android',
      label: 'Google Play',
      labelFa: 'گوگل پلی',
      icon: 'assets/googlePlay.svg',
      url: 'https://play.google.com/store/apps/details?id=' + PACKAGE_ID,
    },
    {
      id: 'bazaar',
      enabled: true,
      platform: 'android',
      label: 'Cafe Bazaar',
      labelFa: 'کافه‌بازار',
      icon: 'assets/bazaar.svg',
      url: 'https://cafebazaar.ir/app/?id=' + PACKAGE_ID,
    },
    {
      id: 'myket',
      enabled: true,
      platform: 'android',
      label: 'Myket',
      labelFa: 'مایکت',
      icon: 'assets/myket.svg',
      url: 'https://myket.ir/app/' + PACKAGE_ID,
    },

    // iOS
    {
      id: 'appStore',
      enabled: true,
      platform: 'ios',
      label: 'App Store',
      labelFa: 'اپ استور',
      icon: 'assets/appStore.svg',
      url: 'https://apps.apple.com/app/id0000000000',
    },
    {
      id: 'sibapp',
      enabled: true,
      platform: 'ios',
      label: 'Sibapp',
      labelFa: 'سیب‌اپ',
      icon: 'assets/sibapp.svg',
      url: 'https://sibapp.ir/applications/aia',
    },
    {
      id: 'appStar',
      enabled: true,
      platform: 'ios',
      label: 'App Star',
      labelFa: 'اپ‌استار',
      icon: 'assets/appStar.svg',
      url: 'https://app-star.store/app/aia',
    },
    {
      id: 'sibIrani',
      enabled: true,
      platform: 'ios',
      label: 'Sib Irani',
      labelFa: 'سیب ایرانی',
      icon: 'assets/sibIrani.svg',
      url: 'https://sibirani.com/apps/aia',
    },
  ];

  var PLATFORM_TABS = [
    { id: 'android', label: 'اندروید' },
    { id: 'ios', label: 'iOS' },
  ];

  global.AiaMarketsConfig = {
    packageId: PACKAGE_ID,
    showInstallButton: SHOW_INSTALL_BUTTON,
    markets: MARKETS,
    platformTabs: PLATFORM_TABS,

    isInstallButtonEnabled: function () {
      return SHOW_INSTALL_BUTTON;
    },

    getEnabledMarkets: function (platform) {
      return MARKETS.filter(function (market) {
        return market.enabled && market.platform === platform;
      });
    },

    getEnabledPlatforms: function () {
      return PLATFORM_TABS.filter(function (tab) {
        return MARKETS.some(function (market) {
          return market.enabled && market.platform === tab.id;
        });
      });
    },
  };
})(window);
