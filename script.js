const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark');
}

function updateThemeButton() {
  const isDark = document.body.classList.contains('dark');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.textContent = isDark ? 'ნათელი თემა' : 'მუქი თემა';
}

updateThemeButton();

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeButton();
});

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('is-open', !isOpen);
});

siteNav.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

const copyButton = document.querySelector('[data-copy-site]');

if (copyButton) {
  const copyStatus = document.querySelector('.copy-status');

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname.replace(/[^/]*$/, ''));
      copyStatus.textContent = 'მისამართი დაკოპირდა!';
    } catch (error) {
      copyStatus.textContent = 'კოპირება ვერ მოხერხდა — მისამართი ხელით მონიშნე.';
    }
  });
}
