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
        sendEvent('podcast_play', {
          post_title: postTitle,
          post_slug: postSlug,
          audio_src: audio.currentSrc || audio.src
        });
      });

      audio.addEventListener('ended', function () {
        if (hasCompleted) return;
        hasCompleted = true;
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
    trackLinkClicks('footer .footer-social a', 'social_link_click');
    trackLinkClicks('.ai-summary.ai-summary-icons a', 'ai_summary_link_click');
    trackAudioPlayers();
  });
})();
