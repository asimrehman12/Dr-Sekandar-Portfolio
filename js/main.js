/* ============================================================
   Dr. Sekandar Zaman — site UI
   Navigation · rendering · reveal · form · filter (vanilla JS)
   Depends on globals: SITE (config) and lucide (icons)
   ============================================================ */

/* ---------------------------- helpers ---------------------------- */

const $  = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;

const appointmentButton = (className, label) => {
  const href = SITE.appointmentUrl || 'contact.html#appointment';
  const demo = SITE.appointmentUrl ? '' : ' data-demo="1"';
  return `<a class="btn ${className}" href="${href}"${demo}>${label}</a>`;
};

const currentPage = () => location.pathname.split('/').pop() || 'index.html';

const waNumber = () => String(SITE.whatsapp || "").replace(/\D/g, "");

/* ------------------------ header, footer, year ------------------------ */

function renderChrome() {
  renderHeader();
  renderFooter();
  setYear();
}

function renderHeader() {
  const page = currentPage();

  const qualLine = SITE.qualLine;

  const navLinks = SITE.nav
    .map(([label, href]) =>
      `<a href="${href}"${href === page ? ' aria-current="page"' : ''}>${label}</a>`)
    .join('');

  $('#site-header').innerHTML = `
    <div class="container bar">
      <a class="logo" href="index.html">
        <span class="mono">SZ</span>
        <span class="lt">
          <strong>DR. SEKANDAR ZAMAN</strong>
          <span class="q">${qualLine}</span>
        </span>
      </a>
      <nav id="nav" aria-label="Main">
        ${navLinks}
        ${appointmentButton('navcta', 'Book Appointment')}
      </nav>
      ${appointmentButton('btn-primary hide-sm', 'Book Appointment')}
      <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <span></span><span></span>
      </button>
    </div>`;
}

function renderFooter() {
  const quickLinks = SITE.nav
    .map(([label, href]) => `<a href="${href}">${label}</a>`)
    .join('');

  const social = SITE.social
    .map(([name, url]) =>
      `<a href="${url}" aria-label="${name}" rel="noopener">${icon(name.toLowerCase())}</a>`)
    .join('');

  $('#site-footer').innerHTML = `
    <div class="container fgrid">
      <div>
        <strong class="flogo">${SITE.name}</strong>
        <p>${SITE.qualLine}</p>
        <p>General Practitioner with experience in primary care, internal medicine and emergency medical services, committed to thoughtful and patient-centred care.</p>
      </div>
      <div><h4>Quick links</h4>${quickLinks}</div>
      <div>
        <h4>Current Practice</h4>
        <p>${SITE.clinic}</p>
        <p>${SITE.address}</p>
        <p>${SITE.phone}</p>
        <p>${SITE.email}</p>
      </div>
      <div><h4>Follow</h4><div class="social">${social}</div></div>
    </div>
    <div class="container fbot">
      <span>© <span id="year"></span> ${SITE.name}</span>
      <span>
        <a href="privacy.html">Privacy Policy</a>
        <a href="disclaimer.html">Medical Disclaimer</a>
      </span>
    </div>
    <div class="container fcredit">
      <span>Designed &amp; Developed by
        <a href="${SITE.credit.url}" target="_blank" rel="noopener"
   style="color:#2D9C95;text-decoration:underline;text-underline-offset:3px;font-weight:600;cursor:pointer;">
  ${SITE.credit.name}
</a>
      </span>
    </div>
    <button class="totop" aria-label="Back to top">${icon('arrow-up')}</button>`;
}

function setYear() {
  const year = new Date().getFullYear();
  const yearSpan = $('#year');
  if (yearSpan) yearSpan.textContent = year;
  $$('[data-year]').forEach((el) => el.textContent = year);
}

/* ------------------------ navigation behavior ------------------------ */

function initNavigation() {
  const header = $('#site-header');
  const burger = $('.burger');
  const nav = $('#nav');
  const toTop = $('.totop');

  const closeMenu = () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });

  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMenu(); burger.focus(); }
  });

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    toTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  initSectionSpy();
}

function initSectionSpy() {
  const page = currentPage();
  if (page !== 'index.html' && page !== '') return;

  const links = $$('#nav a[href^="index.html#"]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.removeAttribute('aria-current'));
      const active = links.find((link) => link.hash === `#${entry.target.id}`);
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  $$('section[id]').forEach((section) => observer.observe(section));
}

/* -------------------------- content rendering -------------------------- */

function renderContent() {
  bindImages();
  bindSiteText();
  renderExpertise();
  renderQualifications();
  renderExperience();
  renderHighlights();
  renderPractice();
  renderArticles();
}

function bindImage(img, key) {
  img.addEventListener('error', () => { img.src = SITE.imgFb[key]; }, { once: true });
  img.src = SITE.img[key];
}

function bindImages() {
  $$('[data-img]').forEach((img) => bindImage(img, img.dataset.img));
}

function bindSiteText() {
  $$('[data-site]').forEach((el) => el.textContent = SITE[el.dataset.site]);
}

function renderExpertise() {
  const grid = $('#expertise-grid');
  if (!grid) return;

  grid.innerHTML = SITE.expertise
    .map(([iconName, title, description]) =>
      `<article class="card reveal">${icon(iconName)}<h3>${title}</h3><p>${description}</p></article>`)
    .join('');
}

function renderQualifications() {
  const list = $('#qual-list');
  if (!list) return;

  list.innerHTML = SITE.quals
    .map(([title, org, year]) => `
      <li class="reveal">
        <span class="dot"></span>
        <h3>${title}</h3>
        <p>${org}</p>
        <small>${year} (provisional)</small>
      </li>`)
    .join('');
}

function renderExperience() {
  const list = $('#exp-list');
  if (!list) return;

  list.innerHTML = SITE.experienceTimeline
    .map(([title, description]) =>
      `<li class="reveal"><span class="dot"></span><h3>${title}</h3><p>${description}</p></li>`)
    .join('');
}

function renderHighlights() {
  const container = $('#highlights');
  if (!container) return;

  const items = [
    ['graduation-cap', 'MBBS'],
    ['award', 'FCPS'],
    ['landmark', 'MRCP'],
    ['briefcase-medical', SITE.experience],
    ['shield-check', 'DOH Licensed'],
    ['badge-check', 'UAE Golden Visa'],
  ];

  container.innerHTML = items
    .map(([iconName, label]) => `<div class="card hl">${icon(iconName)}<strong>${label}</strong></div>`)
    .join('');
}
/* Build an OSM embed URL from a centre point + zoom. */
function osmEmbedUrl({ lat, lon, zoom }) {
  const span = 180 / Math.pow(2, zoom);       // rough degrees per tile at this zoom
  const padLon = span * 0.6;
  const padLat = span * 0.35;
  const bbox = [lon - padLon, lat - padLat, lon + padLon, lat + padLat]
    .map((n) => n.toFixed(5))
    .join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}

function renderPractice() {
  const container = $('#practice');
  if (!container) return;

  container.innerHTML = `
    <div class="card">
      <h3>${SITE.clinic}</h3>
      <p>${SITE.address}</p>
      <p>${SITE.phone}</p>
      <p>${SITE.hours}</p>
      <a class="btn btn-ghost" href="https://wa.me/${waNumber()}" target="_blank" rel="noopener">WhatsApp</a>
    </div>

    <div class="map-wrap">
      <div class="map">
        <iframe
          src="${SITE.map.embedUrl}"
          title="${SITE.map.label}"
          allowfullscreen
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <a class="map-link" href="${SITE.map.directionsUrl}" target="_blank" rel="noopener">
        Get directions on Google Maps ↗
      </a>
    </div>`;
}

function renderArticles() {
  const container = $('#articles');
  if (!container) return;

  const limit = Number(container.dataset.limit) || 6;

  container.innerHTML = SITE.articles
    .slice(0, limit)
    .map(([category, title, summary, imageKey, slug]) => `
      <article class="art reveal" data-cat="${category}">
        <img data-k="${imageKey}" src="${SITE.img[imageKey]}" alt="${title}" loading="lazy" width="800" height="900">
        <span class="cat">${category}</span>
        <h3>${title}</h3>
        <p>${summary}</p>
        <a href="article.html?slug=${slug}">Read more</a>
      </article>`)
    .join('');

  $$('img', container).forEach((img) => bindImage(img, img.dataset.k));
}
/* --------------------------- scroll reveal --------------------------- */

function initReveal() {
  const elements = $$('.reveal');
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  elements.forEach((el) => observer.observe(el));
}

/* -------------------------- insights filter -------------------------- */

function initInsights() {
  const filters = $('#filters');
  if (!filters) return;

  const search = $('#search');
  const empty = $('#empty');

  const categories = ['All', ...new Set(SITE.articles.map((article) => article[0]))];

  filters.innerHTML = categories
    .map((category, index) =>
      `<button class="chip" aria-pressed="${index === 0}" data-c="${category}">${category}</button>`)
    .join('');

  let activeCategory = 'All';

  const applyFilters = () => {
    const query = (search?.value || '').toLowerCase();
    let visibleCount = 0;

    $$('.art').forEach((article) => {
      const matches = (activeCategory === 'All' || article.dataset.cat === activeCategory)
        && article.textContent.toLowerCase().includes(query);
      article.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (empty) empty.hidden = visibleCount > 0;
  };

  filters.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;

    activeCategory = button.dataset.c;
    $$('.chip', filters).forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip === button));
    });
    applyFilters();
  });

  search.addEventListener('input', applyFilters);
}

/* ----------------------- forms → WhatsApp handoff ----------------------- */

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function initForms() {
  const dateInput = $('input[type=date]');
  if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);

  $$('form[data-wa]').forEach((form) => {
    form.addEventListener('submit', (e) => handleFormSubmit(e, form));
  });
}

function handleFormSubmit(event, form) {
  event.preventDefault();

  const fields = $$('input, select, textarea', form);
  const status = $('.status', form);

  const valid = fields.every(validateField);
  if (!valid) {
    if (status) status.textContent = 'Please correct the highlighted fields.';
    return;
  }

  const lines = [form.dataset.wa + ' (sent from website)']
    .concat(fields
      .filter((field) => field.value.trim())
      .map((field) => `${field.dataset.l}: ${field.value.trim()}`));

  const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');

  if (status) {
    status.innerHTML = `Opening WhatsApp. Press send there to deliver your message.
      <a href="${url}" target="_blank" rel="noopener">Tap here if it did not open.</a>`;
  }
  form.reset();
}

function validateField(field) {
  const value = field.value.trim();

  const invalid =
    (field.required && !value) ||
    (value && field.type === 'email' && !EMAIL_PATTERN.test(value)) ||
    (value && field.type === 'tel' && value.replace(/\D/g, '').length < 7);

  field.setAttribute('aria-invalid', String(invalid));

  const error = $('.err', field.parentElement);
  if (error) error.textContent = invalid ? `Please check ${field.dataset.l}.` : '';

  return !invalid;
}

/* --------------------------- demo links --------------------------- */

function initDemoLinks() {
  if (SITE.appointmentUrl) return;

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-demo]');
    if (!link) return;

    if (currentPage() === 'contact.html' &&
        link.getAttribute('href') === 'contact.html#appointment') {
      e.preventDefault();
      $('#appointment')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

function renderArticlePage() {
  const bodyContainer = $('#article-body');
  if (!bodyContainer) return;

  const slug = new URLSearchParams(location.search).get('slug');
  const article = SITE.articles.find((item) => item[4] === slug);

  if (!article) {
    $('#article-title').textContent = 'Article not found';
    bodyContainer.innerHTML = `<p>This article could not be found. <a href="insights.html">Return to Health Insights</a>.</p>`;
    return;
  }

  const [category, title, summary, , , paragraphs] = article;

  document.title = `${title} | Dr. Sekandar Zaman`;
  $('#article-cat').textContent = category;
  $('#article-title').textContent = title;

  const html = paragraphs.map((text) => {
    if (text.startsWith('## ')) {
      return `<h2>${text.slice(3)}</h2>`;
    }
    return `<p>${text}</p>`;
  }).join('');

  bodyContainer.innerHTML = `<p class="privacy-intro">${summary}</p>${html}`;
}

/* ---------------------------- bootstrap ---------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  renderChrome();
  renderContent();
  renderArticlePage();
  initNavigation();
  initInsights();
  initForms();
  initDemoLinks();
  initReveal();
  window.lucide?.createIcons();
});