/* Royal Flavor by AFA — site behaviour (header, language, mobile nav) */
(function () {
  'use strict';

  var header = document.getElementById('rf-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 120); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Language switch persists server-side via a cookie so Blade renders the right locale
  document.querySelectorAll('.rf-lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.dataset.lang;
      document.cookie = 'rf_lang=' + lang + ';path=/;max-age=31536000;samesite=lax';
      window.location.reload();
    });
  });

  var burger = document.getElementById('rf-burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var nav = header.querySelector('.rf-nav');
      var isOpen = nav.style.display === 'block';
      nav.style.display = isOpen ? '' : 'block';
      burger.setAttribute('aria-expanded', String(!isOpen));
    });
  }
})();
