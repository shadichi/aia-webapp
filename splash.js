/**
 * Splash screen: hide and remove when Flutter has drawn its first frame.
 * Notifies the landing page when Flutter is preloaded inside a hidden iframe.
 */
window.addEventListener('flutter-first-frame', function () {
  if (window.parent && window.parent !== window) {
    try {
      window.parent.postMessage(
        { type: 'aia-flutter-ready' },
        window.location.origin
      );
    } catch (error) {
      // Ignore cross-origin postMessage failures.
    }
  }

  var splash = document.getElementById('splash');
  if (splash) {
    splash.classList.add('hidden');
    setTimeout(function () {
      splash.remove();
    }, 450);
  }
});
