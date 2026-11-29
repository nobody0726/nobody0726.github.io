(() => {
  const root = document.documentElement;
  const apply = () => {
    const hour = new Date().getHours();
    const theme = hour >= 7 && hour < 18 ? 'light' : 'dark';
    root.dataset.timeTheme = theme;
    root.style.colorScheme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = theme === 'light' ? '#f2f6f3' : '#0a1117';
    if (document.querySelector('meta[name="generator"][content^="archify"]')) {
      try { localStorage.setItem('archify-theme', theme); } catch (_) {}
      const button = document.getElementById('btn-theme');
      if (button && root.dataset.theme !== theme && !new URLSearchParams(location.search).has('theme')) button.click();
    }
  };
  apply();
  setInterval(apply, 60_000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) apply(); });
})();
