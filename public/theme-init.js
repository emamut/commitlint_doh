(function () {
  if (window.location.hash) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }

  var theme = null;
  try {
    var savedTheme = localStorage.getItem('commitlint_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      theme = savedTheme;
    }
  } catch (e) {
    // localStorage may be unavailable in restricted contexts
  }

  if (!theme) {
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    theme = prefersDark ? 'dark' : 'light';
  }

  document.documentElement.setAttribute('data-bs-theme', theme);

  var themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', theme === 'dark' ? '#121715' : '#F4F5F2');
  }

  try {
    var savedLang = localStorage.getItem('commitlint_lang');
    if (savedLang === 'en' || savedLang === 'es') {
      document.documentElement.setAttribute('lang', savedLang);
    }
  } catch (e) {
    // Ignore storage access errors
  }
})();
