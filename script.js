(() => {
  const progress = document.querySelector('.scroll-progress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = max > 0 ? `${Math.min(100, scrollY / max * 100)}%` : '0%';
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress);
  updateProgress();

  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-nav');
  toggle?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? (document.documentElement.lang.startsWith('zh') ? '关闭菜单' : 'Close menu') : (document.documentElement.lang.startsWith('zh') ? '打开菜单' : 'Open menu'));
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
  }, { threshold: .08 }) : null;
  document.querySelectorAll('.reveal').forEach(el => observer ? observer.observe(el) : el.classList.add('is-visible'));

  const copy = document.querySelector('[data-copy-email]');
  copy?.addEventListener('click', async () => {
    const email = copy.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      const old = copy.innerHTML;
      copy.textContent = document.documentElement.lang.startsWith('zh') ? '已复制 ✓' : 'Copied ✓';
      setTimeout(() => { copy.innerHTML = old; }, 1800);
    } catch { location.href = `mailto:${email}`; }
  });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
