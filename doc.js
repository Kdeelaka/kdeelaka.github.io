// Reading pages: switch between Japanese and English.
// The tiny script in each page's <head> picks the language before the page is drawn
// (from ?lang=en, or the visitor's last choice). This file handles the buttons.
(function () {
  var root = document.documentElement;
  var titles = { ja: document.title, en: root.getAttribute('data-title-en') || document.title };

  function apply(lang, push) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-set-lang]').forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem('dk-lang', lang); } catch (e) { /* private mode */ }
    if (push) {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-set-lang]');
    if (!link) return;
    event.preventDefault();
    apply(link.getAttribute('data-set-lang'), true);
  });

  apply(root.getAttribute('data-lang') === 'en' ? 'en' : 'ja', false);
})();
