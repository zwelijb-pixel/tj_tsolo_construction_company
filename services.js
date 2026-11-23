const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', isOpen);
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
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
