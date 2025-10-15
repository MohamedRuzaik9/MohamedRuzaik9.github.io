// Theme toggle with system preference default
(function(){
  const root = document.documentElement;
  const LS_KEY = 'theme';
  const btn = document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    const stored = localStorage.getItem(LS_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      root.classList.add('dark');
    }

    toggle.addEventListener('click', () => {
      root.classList.toggle('dark');
      localStorage.setItem(LS_KEY, root.classList.contains('dark') ? 'dark' : 'light');
    });
  });
})();