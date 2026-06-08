// theme.js
const themeBtn = document.getElementById('btn-theme');
const savedTheme = localStorage.getItem('quiz-theme') || 'dark';

if (savedTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}

if (themeBtn) {
  themeBtn.textContent = savedTheme === 'light' ? '🌙' : '☀️';
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const nxt = current === 'light' ? 'dark' : 'light';
    
    if (nxt === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    
    localStorage.setItem('quiz-theme', nxt);
    themeBtn.textContent = nxt === 'light' ? '🌙' : '☀️';
  });
}
