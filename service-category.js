const categories = [
  { name: 'Roofing', description: 'Roofs that keep the weather out.', services: ['Loft ventilation', 'Gutter installation', 'Gutter repairs', 'Roof installation', 'Roof repair', 'Roof repair for storm and wind damage', 'Skylight installation'] },
  { name: 'Painting and decoration', description: 'Clean finishes inside and out.', services: ['Cabinet painting', 'Door painting', 'Drywall repair', 'Exterior painting', 'Interior painting', 'Water-damage repair', 'Wood staining'] },
  { name: 'Welding', description: 'Custom metalwork and repairs.', services: ['Cutting', 'Fences', 'Gates', 'General repairs and modifications', 'Handrails', 'Racks', 'Railings', 'Window well covers'] },
  { name: 'Plumbing', description: 'Leaks, drains, taps and hot water.', services: ['Drain cleaning', 'Tap installation', 'Tap repair', 'Waste disposal installation', 'Waste disposal repair', 'Outdoor plumbing system repair', 'Plumbing leak detection', 'Plumbing pipe repair', 'Sewer repair', 'Shower installation', 'Shower repair', 'Toilet installation', 'Toilet repair', 'Water heater installation', 'Water heater repair'] },
  { name: 'Construction', description: 'Building, fitting and remodelling.', services: ['Drywall installation', 'Fan installation', 'Fan repair', 'Furniture assembly', 'Gutter cleaning', 'Floor fitting', 'Interior decorating', 'Plumbing fixture installation', 'Remodelling', 'Flooring repair', 'Water fixture repair', 'TV mounting', 'Tile work replacement'] },
  { name: 'Electrical', description: 'Safe wiring, lighting and power.', services: ['Electrical socket and switch installation', 'Electrical socket and switch relocation', 'Electrical socket and switch repair', 'Electrical panel repair', 'Electrical panel replacement or upgrading', 'Electrical power restoration', 'Ground wire installation', 'Light fixture installation', 'Light fixture repair', 'Outdoor lighting installation', 'Security system installation'] },
  { name: 'Appliance repair', description: 'Get your kitchen working again.', services: ['Microwave repair', 'Oven repair', 'Stove and oventop repair', 'Stove, oventop and oven repair'] },
  { name: 'Electricity projects', description: 'Large-scale and public lighting work.', services: ['Project management', 'Repairing, installation and maintenance of day and night switches, security lights and sensors', 'Servicing street lights, perimeter lights and high mast lights'] }
];

const requestedName = new URLSearchParams(location.search).get('trade');
const category = categories.find(item => item.name.toLowerCase() === requestedName?.toLowerCase());
const content = document.getElementById('category-content');
const activeNav = document.querySelector(category?.name === 'Electricity projects' ? 'nav a[href^="service-category.html"]' : 'nav a[href="services.html"]');
activeNav?.setAttribute('aria-current', 'page');
document.getElementById('yr').textContent = new Date().getFullYear();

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

if (!category) {
  location.replace('services.html');
} else {
  document.title = `${category.name} Services | TJ TSOLO TRADING (PTY) LTD`;
  content.innerHTML = `
    <a class="category-back" href="services.html">&larr; All service categories</a>
    <h1>${category.name}</h1>
    <p class="lead">${category.description} Explore the services we offer in this category.</p>
    <ul class="category-service-list">${category.services.map(service => `<li>${service}</li>`).join('')}</ul>
    <div class="category-cta"><a class="btn solid" href="contact.html">Request a quote</a></div>`;
}
