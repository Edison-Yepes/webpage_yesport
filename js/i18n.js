/**
 * YESPORT - Translations EN / ES
 */
const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Products',
      contact: 'Contact',
    },
    hero: {
      title: 'YESPORT',
      tagline: 'Textile products · Knitwear specialists',
      cta: 'View products',
    },
    about: {
      title: 'About Us',
      text: 'YESPORT is a company specialized in textile products, with a strong focus on knitwear. We offer quality garments and accessories for different sectors, combining tradition and innovation in every piece we produce. Our commitment is to deliver durable, comfortable products that meet the highest standards.',
    },
    products: {
      title: 'Products',
      blusas: 'Blouses',
      punos: 'Cuffs',
      cuellos: 'Collars',
      comingSoon: 'Coming soon',
      modalTitle: 'Product details',
      closeModal: 'Close',
      specsHeading: 'Features',
      noSpecs: 'Contact us for specifications, sizes, and available colors.',
      viewDetails: 'View details',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Get in touch with us',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
      sending: 'Sending…',
      sendSuccess: 'Message sent. Thank you!',
      sendError: 'Could not send. Please try again or email us directly.',
      location: 'Location',
      address: 'Address (placeholder – add your address here)',
      viewOnMaps: 'View on Google Maps',
    },
    lang: 'EN',
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      products: 'Productos',
      contact: 'Contacto',
    },
    hero: {
      title: 'YESPORT',
      tagline: 'Productos textiles · Especialistas en tejido de punto',
      cta: 'Ver productos',
    },
    about: {
      title: 'Nosotros',
      text: 'YESPORT es una empresa especializada en productos textiles, con un fuerte enfoque en tejido de punto. Ofrecemos prendas y accesorios de calidad para distintos sectores, combinando tradición e innovación en cada pieza que producimos. Nuestro compromiso es entregar productos duraderos, cómodos y que cumplan los más altos estándares.',
    },
    products: {
      title: 'Productos',
      blusas: 'Blusas',
      punos: 'Puños',
      cuellos: 'Cuellos',
      comingSoon: 'Próximamente',
      modalTitle: 'Detalles del producto',
      closeModal: 'Cerrar',
      specsHeading: 'Características',
      noSpecs: 'Consulta con nosotros medidas, tallas y colores disponibles.',
      viewDetails: 'Ver detalles',
    },
    contact: {
      title: 'Contacto',
      subtitle: 'Escríbenos',
      name: 'Nombre',
      email: 'Correo',
      message: 'Mensaje',
      send: 'Enviar',
      sending: 'Enviando…',
      sendSuccess: 'Mensaje enviado. ¡Gracias!',
      sendError: 'No se pudo enviar. Intenta de nuevo o escríbenos por correo.',
      location: 'Ubicación',
      address: 'Dirección (placeholder – añade tu dirección aquí)',
      viewOnMaps: 'Ver en Google Maps',
    },
    lang: 'ES',
  },
};

function getLang() {
  const stored = localStorage.getItem('yesport-lang');
  if (stored === 'es' || stored === 'en') return stored;
  return navigator.language && navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
}

function setLang(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  localStorage.setItem('yesport-lang', lang);
  document.documentElement.lang = lang;
  applyTranslations(lang);
  if (typeof onLangChange === 'function') onLangChange(lang);
}

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = key.split('.').reduce((o, k) => (o && o[k]), t);
    if (value != null) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = key.split('.').reduce((o, k) => (o && o[k]), t);
    if (value != null) el.placeholder = value;
  });
}
