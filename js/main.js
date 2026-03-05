/**
 * YESPORT - Main script: language, menu, contact form, product grids
 */

const PRODUCT_IMAGES = {
  blusas: [
    '24d4aa1b-314c-4757-a0c5-9e6c4948276b.png',
    'c28eb042-038c-4b4c-a287-b6cbc8dfdf33.png',
    'cdcafc72-c094-4c0a-95ea-3d673e2001a0.png',
    'daa8629e-86e2-422e-acf3-00f354dfdefc.png',
    'e0c1553c-94c7-4d5d-a3dd-b1ce9f906ca6.png',
    'e454aef6-626e-4345-bf21-dc63d9bf37d5.png',
    'unnamed.jpg',
    'unnamed2.jpg',
  ],
  punos: [
    'unnamed3.jpg',
    'unnamed4.jpg',
    'unnamed5.jpg',
    'unnamed6.jpg',
  ],
  cuellos: [],
};

const CONTACT_EMAIL = 'contacto@yesport.com';

function initLang() {
  const lang = getLang();
  document.documentElement.lang = lang;
  applyTranslations(lang);
}

function renderProductGrid(category, imageFolder, images) {
  const grid = document.getElementById('product-grid-' + category);
  if (!grid) return;
  grid.classList.remove('product-grid--empty');
  grid.innerHTML = '';
  if (!images.length) {
    grid.classList.add('product-grid--empty');
    const t = typeof translations !== 'undefined' && translations[getLang()]
      ? translations[getLang()].products.comingSoon
      : 'Próximamente';
    const p = document.createElement('p');
    p.className = 'coming-soon';
    p.setAttribute('data-i18n', 'products.comingSoon');
    p.textContent = t;
    grid.appendChild(p);
    return;
  }
  images.forEach((filename) => {
    const li = document.createElement('li');
    li.className = 'product-card';
    li.setAttribute('role', 'listitem');
    const img = document.createElement('img');
    img.src = 'images/' + imageFolder + '/' + filename;
    img.alt = category + ' - ' + filename;
    img.loading = 'lazy';
    li.appendChild(img);
    grid.appendChild(li);
  });
}

function initProductGrids() {
  renderProductGrid('blusas', 'blusas', PRODUCT_IMAGES.blusas);
  renderProductGrid('punos', 'puños', PRODUCT_IMAGES.punos);
  renderProductGrid('cuellos', 'cuellos', PRODUCT_IMAGES.cuellos);
}

function initMenu() {
  const header = document.querySelector('.header');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelectorAll('.nav a, .nav .lang-toggle');
  if (!toggle || !header) return;
  toggle.addEventListener('click', () => {
    header.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', header.classList.contains('is-open'));
  });
  navLinks.forEach((el) => {
    el.addEventListener('click', () => {
      header.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initLangToggle() {
  const btn = document.querySelector('.lang-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = getLang() === 'es' ? 'en' : 'es';
    setLang(next);
    btn.textContent = next === 'es' ? 'ES' : 'EN';
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (form.querySelector('#contact-name') || {}).value || '';
    const email = (form.querySelector('#contact-email') || {}).value || '';
    const message = (form.querySelector('#contact-message') || {}).value || '';
    const subject = encodeURIComponent('Contacto YESPORT - ' + name);
    const body = encodeURIComponent(
      'Nombre: ' + name + '\nEmail: ' + email + '\n\nMensaje:\n' + message
    );
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
  });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initLangToggle();
  initProductGrids();
  initMenu();
  initContactForm();
  initYear();
});
