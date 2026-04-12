/**
 * YESPORT - Main script: language, menu, contact form, product grids
 */

const PRODUCTS_BY_CATEGORY = {
  blusas: {
    imageFolder: 'blusas',
    items: [
      {
        image: '24d4aa1b-314c-4757-a0c5-9e6c4948276b.png',
        specs: {
          es: ['Tejido de punto', 'Tallas y colores bajo consulta'],
          en: ['Knit fabric', 'Sizes and colors on request'],
        },
      },
      {
        image: 'c28eb042-038c-4b4c-a287-b6cbc8dfdf33.png',
        specs: { es: [], en: [] },
      },
      {
        image: 'cdcafc72-c094-4c0a-95ea-3d673e2001a0.png',
        specs: { es: [], en: [] },
      },
      {
        image: 'daa8629e-86e2-422e-acf3-00f354dfdefc.png',
        specs: { es: [], en: [] },
      },
      {
        image: 'e0c1553c-94c7-4d5d-a3dd-b1ce9f906ca6.png',
        specs: { es: [], en: [] },
      },
      {
        image: 'e454aef6-626e-4345-bf21-dc63d9bf37d5.png',
        specs: { es: [], en: [] },
      },
      { image: 'unnamed.jpg', specs: { es: [], en: [] } },
      { image: 'unnamed2.jpg', specs: { es: [], en: [] } },
      {
        image: 'WhatsApp Image 2026-03-16 at 10.32.32 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-01 at 12.02.13 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-08 at 6.25.56 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-08 at 6.29.12 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-08 at 6.31.22 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-08 at 6.31.51 PM.jpeg',
        specs: { es: [], en: [] },
      },
      {
        image: 'WhatsApp Image 2026-04-12 at 10.48.41 AM.jpeg',
        specs: { es: [], en: [] },
      },
    ],
  },
  punos: {
    imageFolder: 'puños',
    items: [
      { image: 'unnamed3.jpg', specs: { es: [], en: [] } },
      { image: 'unnamed4.jpg', specs: { es: [], en: [] } },
      { image: 'unnamed5.jpg', specs: { es: [], en: [] } },
      { image: 'unnamed6.jpg', specs: { es: [], en: [] } },
    ],
  },
  cuellos: {
    imageFolder: 'cuellos',
    items: [],
  },
};

const CONTACT_EMAIL = 'edisonjavi@gmail.com';

// Formspree: reemplaza con tu Form ID (lo ves en https://formspree.io/ después de crear un formulario)
const FORMSPREE_FORM_ID = 'xreyzgoz';

/** @type {{ category: string, itemIndex: number } | null} */
let productModalContext = null;

function getProductTranslations() {
  const lang = getLang();
  const t = typeof translations !== 'undefined' && translations[lang]
    ? translations[lang].products
    : null;
  return t || {
    comingSoon: 'Próximamente',
    modalTitle: 'Detalles del producto',
    closeModal: 'Cerrar',
    specsHeading: 'Características',
    noSpecs: 'Consulta con nosotros medidas, tallas y colores disponibles.',
    viewDetails: 'Ver detalles',
    blusas: 'Blusas',
    punos: 'Puños',
    cuellos: 'Cuellos',
  };
}

function applyProductDialogChrome() {
  const dlg = document.getElementById('product-dialog');
  const titleEl = document.getElementById('product-dialog-title');
  const specsHeading = document.getElementById('product-dialog-specs-heading');
  const closeBtn = document.getElementById('product-dialog-close');
  if (!dlg || !titleEl || !specsHeading || !closeBtn) return;
  const pt = getProductTranslations();
  titleEl.textContent = pt.modalTitle;
  specsHeading.textContent = pt.specsHeading;
  closeBtn.setAttribute('aria-label', pt.closeModal);
  closeBtn.textContent = '\u00d7';
}

function fillProductDialogSpecsList(listEl, item) {
  const lang = getLang();
  const pt = getProductTranslations();
  const lines = (item.specs && item.specs[lang]) || [];
  listEl.innerHTML = '';
  if (lines.length) {
    lines.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      listEl.appendChild(li);
    });
  } else {
    const li = document.createElement('li');
    li.className = 'product-dialog__specs-empty';
    li.textContent = pt.noSpecs;
    listEl.appendChild(li);
  }
}

function openProductModal(category, itemIndex) {
  const cfg = PRODUCTS_BY_CATEGORY[category];
  if (!cfg || !cfg.items[itemIndex]) return;
  const item = cfg.items[itemIndex];
  const dlg = document.getElementById('product-dialog');
  const imgEl = document.getElementById('product-dialog-img');
  const listEl = document.getElementById('product-dialog-specs');
  if (!dlg || !imgEl || !listEl) return;

  productModalContext = { category, itemIndex };
  const src =
    'images/' + cfg.imageFolder + '/' + encodeURIComponent(item.image);
  imgEl.src = src;
  const pt = getProductTranslations();
  const catLabel = pt[category] || category;
  imgEl.alt = catLabel + ' — ' + item.image;

  applyProductDialogChrome();
  fillProductDialogSpecsList(listEl, item);

  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  }
}

function refreshProductModalIfOpen() {
  const dlg = document.getElementById('product-dialog');
  if (!dlg || !productModalContext || !dlg.open) return;
  const cfg = PRODUCTS_BY_CATEGORY[productModalContext.category];
  const item = cfg && cfg.items[productModalContext.itemIndex];
  if (!item) return;
  const imgEl = document.getElementById('product-dialog-img');
  const listEl = document.getElementById('product-dialog-specs');
  if (!imgEl || !listEl) return;

  applyProductDialogChrome();
  const pt = getProductTranslations();
  const catLabel = pt[productModalContext.category] || productModalContext.category;
  imgEl.alt = catLabel + ' — ' + item.image;
  fillProductDialogSpecsList(listEl, item);
}

function initProductDialog() {
  const dlg = document.getElementById('product-dialog');
  const closeBtn = document.getElementById('product-dialog-close');
  if (!dlg || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    dlg.close();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => {
    productModalContext = null;
    const imgEl = document.getElementById('product-dialog-img');
    if (imgEl) {
      imgEl.src = '';
      imgEl.alt = '';
    }
  });
}

function initLang() {
  const lang = getLang();
  document.documentElement.lang = lang;
  applyTranslations(lang);
}

function renderProductGrid(category) {
  const grid = document.getElementById('product-grid-' + category);
  if (!grid) return;
  const cfg = PRODUCTS_BY_CATEGORY[category];
  const images = cfg ? cfg.items : [];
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
  const pt = getProductTranslations();
  const categoryLabel = pt[category] || category;
  images.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'product-card';
    li.setAttribute('role', 'listitem');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'product-card__trigger';
    btn.setAttribute(
      'aria-label',
      pt.viewDetails + ': ' + categoryLabel + ', ' + (index + 1),
    );
    const img = document.createElement('img');
    img.src =
      'images/' + cfg.imageFolder + '/' + encodeURIComponent(item.image);
    img.alt = '';
    img.loading = 'lazy';
    btn.appendChild(img);
    btn.addEventListener('click', () => openProductModal(category, index));
    li.appendChild(btn);
    grid.appendChild(li);
  });
}

function initProductGrids() {
  renderProductGrid('blusas');
  renderProductGrid('punos');
  renderProductGrid('cuellos');
}

window.onLangChange = function onLangChange() {
  initProductGrids();
  refreshProductModalIfOpen();
};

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
  const submitBtn = document.getElementById('contact-submit');
  const msgEl = document.getElementById('contact-form-msg');
  if (!form || !submitBtn || !msgEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = (form.querySelector('#contact-name') || {}).value || '';
    const email = (form.querySelector('#contact-email') || {}).value || '';
    const message = (form.querySelector('#contact-message') || {}).value || '';

    if (!FORMSPREE_FORM_ID || FORMSPREE_FORM_ID === 'YOUR_FORMSPREE_FORM_ID') {
      msgEl.hidden = false;
      msgEl.className = 'contact-form-msg contact-form-msg--error';
      msgEl.textContent = getLang() === 'es' ? 'Configura FORMSPREE_FORM_ID en js/main.js' : 'Set FORMSPREE_FORM_ID in js/main.js';
      return;
    }

    msgEl.hidden = true;
    const origLabel = submitBtn.textContent;
    submitBtn.textContent = (typeof translations !== 'undefined' && translations[getLang()]) ? translations[getLang()].contact.sending : 'Sending…';
    submitBtn.disabled = true;

    try {
      const body = new FormData(form);
      const res = await fetch('https://formspree.io/f/' + FORMSPREE_FORM_ID, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        msgEl.className = 'contact-form-msg contact-form-msg--success';
        msgEl.textContent = getLang() === 'es' ? 'Mensaje enviado. ¡Gracias!' : 'Message sent. Thank you!';
        msgEl.hidden = false;
        form.reset();
      } else {
        throw new Error('Formspree error');
      }
    } catch (err) {
      msgEl.className = 'contact-form-msg contact-form-msg--error';
      msgEl.textContent = getLang() === 'es'
        ? 'No se pudo enviar. Intenta de nuevo o escríbenos por correo.'
        : 'Could not send. Please try again or email us directly.';
      msgEl.hidden = false;
    } finally {
      submitBtn.textContent = origLabel;
      submitBtn.disabled = false;
    }
  });
}

function initYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  initLangToggle();
  initProductDialog();
  applyProductDialogChrome();
  initProductGrids();
  initMenu();
  initContactForm();
  initYear();
});
