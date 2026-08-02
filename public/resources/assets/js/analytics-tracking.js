(function () {
  function sendEvent(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  function trackLinkClicks(selector, eventName) {
    document.querySelectorAll(selector).forEach(function (link) {
      link.addEventListener('click', function () {
        sendEvent(eventName, {
          link_text: (link.textContent || link.getAttribute('aria-label') || '').trim(),
          link_url: link.href
        });
      });
    });
  }

  function trackAudioPlayers() {
    document.querySelectorAll('.blog-audio-player audio').forEach(function (audio) {
      var postTitle = document.title;
      var postSlug = window.location.pathname;
      var hasStarted = false;
      var hasCompleted = false;

      audio.addEventListener('play', function () {
        if (hasStarted) return;
        hasStarted = true;
        console.log('Audio play event triggered for:', postTitle, postSlug);
        sendEvent('podcast_play', {
          post_title: postTitle,
          post_slug: postSlug,
          audio_src: audio.currentSrc || audio.src
        });
      });

      audio.addEventListener('ended', function () {
        if (hasCompleted) return;
        hasCompleted = true;
        console.log('Audio complete event triggered for:', postTitle, postSlug);
        sendEvent('podcast_complete', {
          post_title: postTitle,
          post_slug: postSlug,
          audio_src: audio.currentSrc || audio.src
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    trackLinkClicks('.topnav .navbar-nav a', 'nav_link_click');
    trackLinkClicks('footer .footer-nav a', 'footer_link_click');
    trackLinkClicks('.social.socialshare-icons a, footer .footer-social a', 'social_link_click');
    trackAudioPlayers();
    console.log('Analytics tracking initialized.');
  });
})();
