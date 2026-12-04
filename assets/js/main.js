const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

// Restore the saved theme; dark mode is the default.
if (localStorage.getItem('ym-theme') === 'light') {
  root.classList.remove('dark');
} else {
  root.classList.add('dark');
}

function updateThemeIcon() {
  if (!themeToggle) return;

  themeToggle.innerHTML = root.classList.contains('dark')
    ? '<i class="fa-regular fa-sun"></i>'
    : '<i class="fa-regular fa-moon"></i>';
}

updateThemeIcon();

themeToggle?.addEventListener('click', () => {
  root.classList.toggle('dark');
  localStorage.setItem(
    'ym-theme',
    root.classList.contains('dark') ? 'dark' : 'light'
  );
  updateThemeIcon();
});

// Mobile navigation
menuToggle?.addEventListener('click', () => {
  mobileMenu?.classList.toggle('hidden');
  const isOpen = mobileMenu && !mobileMenu.classList.contains('hidden');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Current year: supports both the existing data-year footer and id="year".
document.querySelectorAll('[data-year], #year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Reveal elements as they enter the viewport.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('visible');
  });
}
