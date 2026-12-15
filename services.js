const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const mobileMenuQuery = window.matchMedia('(max-width: 860px)');
const setMenuOpen = isOpen => {
  nav.classList.toggle('open', isOpen);
  menu.setAttribute('aria-expanded', isOpen);
  document.body.classList.toggle('menu-open', isOpen && mobileMenuQuery.matches);
};

menu.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('open'));
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenuOpen(false);
});

mobileMenuQuery.addEventListener('change', event => {
  if (!event.matches) setMenuOpen(false);
});

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.service-card-icon[data-animated-src]').forEach(icon => {
    const stillSource = icon.getAttribute('src');
    const animatedSource = icon.dataset.animatedSrc;
    const card = icon.closest('.service-card');

    card.addEventListener('mouseenter', () => {
      icon.setAttribute('src', animatedSource);
    });
    card.addEventListener('mouseleave', () => {
      icon.setAttribute('src', stillSource);
    });
  });
}

document.getElementById('yr').textContent = new Date().getFullYear();
