(function(){
  const html = document.documentElement;
  const KEY = 'mdark';
  function set(mode){
    html.setAttribute('data-theme', mode);
    localStorage.setItem(KEY, mode);
    const btn = document.getElementById('darkToggle');
    if (btn) btn.textContent = mode === 'dark' ? '☀️' : '🌙';
  }
  const saved = localStorage.getItem(KEY);
  set(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  window.addEventListener('DOMContentLoaded', () => {
    document.getElementById('darkToggle')?.addEventListener('click', () => {
      set(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });
})();