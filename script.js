const THEME_COLORS = { light: '#f6f7fb', dark: '#101523' };

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, themeToggle, themeColorMeta) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    themeToggle.textContent = theme === 'dark' ? 'ნათელი თემა' : 'მუქი თემა';
  }
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', THEME_COLORS[theme]);
  }
}

const themeToggle = document.getElementById('theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

applyTheme(currentTheme(), themeToggle, themeColorMeta);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme, themeToggle, themeColorMeta);
  });
}

const menuToggle = document.querySelector('.menu-toggle');
const menuLabel = document.querySelector('.menu-label');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
    if (menuLabel) {
      menuLabel.textContent = isOpen ? 'მენიუ' : 'დახურვა';
    }
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      if (menuLabel) {
        menuLabel.textContent = 'მენიუ';
      }
    }
  });
}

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

const revealTargets = document.querySelectorAll('.reveal');

if (revealTargets.length) {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
  }
}

const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 480);
  };
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const currentYearEl = document.getElementById('current-year');

if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}
