// Simple interactivity + dark-mode memory
(function(){
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if(saved === 'light') root.classList.add('light');

  const btn = document.getElementById('themeToggle');
  btn.addEventListener('click', () => {
    root.classList.toggle('light');
    localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const form = document.getElementById('greetForm');
  const out  = document.getElementById('greetOutput');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    out.textContent = name ? `Nice to meet you, ${name}!` : '';
  });
})();