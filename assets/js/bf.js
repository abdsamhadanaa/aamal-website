/* =========================================================
   A'amal Group — site scripts
   - <site-header> / <site-footer>: shared header and footer
   - Mobile menu toggle
   - Home hero slider
   - Media filters
   - Contact / careers form handling (front-end only)
   ========================================================= */

/* Images live in /assets/img, next to this script's folder. */
const IMG = new URL('../img/', document.currentScript.src).href;

/* Which design version this page belongs to: <body data-version="2"> */
const VERSION = document.body.dataset.version === '2' ? 2 : 1;

/* Logo files: Version 2 uses the updated logo with the "We grow together" tagline */
const LOGO = VERSION === 2
  ? { light: 'logo-v2.png', dark: 'logo-v2-white.png', w: 409, h: 300 }
  : { light: 'logo.png', dark: 'logo-white.png', w: 661, h: 276 };

const NAV = {
  1: [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Us', href: 'about.html' },
    { id: 'services', label: 'Services', href: '#' },
    { id: 'responsibility', label: 'Social Responsibility', href: 'responsibility.html' },
    { id: 'media', label: 'Media', href: 'media.html' },
    { id: 'careers', label: 'Careers', href: 'careers.html' },
  ],
  2: [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'about', label: 'About Us', href: 'about.html', sub: [
      { label: 'Founder & CEO message', href: 'about.html#founder' },
      { label: 'Social work & responsibility', href: 'responsibility.html' },
      { label: "Global Recognition", href: 'awards.html' },
    ] },
    { id: 'services', label: 'Services', href: '#', mega: [
      { label: 'Hospitality & Sports', href: 'hospitality.html', items: [
        { label: 'Artificial Lagoons', href: 'artificial-lagoons.html' },
        { label: 'Sports Facilities', href: 'sports-facilities.html' },
      ] },
      { label: 'Industrial Services', href: 'industrial-services.html', items: [
        { label: 'Operations & Maintenance', href: 'operations-maintenance.html' },
        { label: 'Electrical & Instrumentation', href: 'electrical-instrumentation.html' },
        { label: 'Waterproofing & Industrial Coating', href: 'waterproofing-industrial-coating.html' },
        { label: 'Industry Transformation', href: 'industry-transformation.html' },
      ] },
      { label: 'Project Management Solution', href: 'management.html', items: [
        { label: 'Human Resource Management', href: 'human-resource-management.html' },
        { label: 'Project Solutions', href: 'project-solutions.html' },
      ] },
    ] },
    { id: 'recognition', label: 'Global Recognition', href: 'awards.html', sub: [
      { label: 'Organisations we lead', href: 'awards.html#organisations' },
      { label: 'Awards and honours', href: 'awards.html#awards' },
      { label: "A'amal on the Global Stage", href: 'awards.html#global-stage' },
    ] },
    { id: 'responsibility', label: 'Sustainability', href: 'responsibility.html' },
    { id: 'media', label: 'Media', href: 'media.html' },
  ],
}[VERSION];

/* Version 3 (client review, Nov 2026): leaner menu */
const V3 = document.body.classList.contains('v3') || document.body.classList.contains('bf');
if (V3) {
  const strip = (arr) => arr;
  NAV.splice(0, NAV.length, ...strip(NAV));
  const about = NAV.find((l) => l.id === 'about');
  about.sub = [{ label: 'Founder & CEO message', href: 'about.html#founder' }, { label: 'Mission and Vision', href: 'about.html#vision' }];
  NAV.find((l) => l.id === 'services').mega.forEach((g) => g.items.forEach((x) => {
    if (x.href === 'project-solutions.html') x.label = 'Project Management Solution';
  }));
  NAV.find((l) => l.id === 'recognition').sub = [
    { label: 'Organisations we lead', href: 'awards.html#organisations' },
    { label: 'Awards and honours', href: 'awards.html#awards' },
    { label: "A'amal on the Global Stage", href: 'awards.html#global-stage' },
  ];
}

/* ---------- Shared header ---------- */
class SiteHeader extends HTMLElement {
  connectedCallback() {
    // Pages ship with the header already in the HTML (tools/prerender-layout.mjs), so it shows
    // without JavaScript and doesn't shift the page. Only build it here if it's missing.
    if (!this.querySelector('.site-header')) this.render();
    this.bind();
  }

  render() {
    const active = this.getAttribute('active') || '';
    const esc = (t) => t.replace(/&/g, '&amp;');
    const caret = '<svg class="nav-caret" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    const links = NAV.map((l, i) => {
      const cur = l.id === active ? ' aria-current="page"' : '';
      if (!l.sub && !l.mega) return `<a href="${l.href}"${cur}>${esc(l.label)}</a>`;
      const panel = l.mega
        ? `<div class="nav-drop__panel nav-drop__panel--mega" id="drop-${i}">${l.mega.map((g) =>
            `<div class="nav-mega__col"><span class="nav-mega__title">${esc(g.label)}</span>${g.items.map((x) => `<a href="${x.href}">${esc(x.label)}</a>`).join('')}</div>`).join('')}</div>`
        : `<div class="nav-drop__panel" id="drop-${i}"><a class="nav-drop__overview" href="${l.id === 'about' ? 'about.html#overview' : l.href}">${l.id === 'about' ? 'About Us' : esc(l.label) + ' overview'}</a>${l.sub.map((x) => `<a href="${x.href}">${esc(x.label)}</a>`).join('')}</div>`;
      return `<div class="nav-drop"><div class="nav-drop__head"><a href="${l.href}"${l.href === '#' ? ' class="nav-drop__toggle" role="button"' : ''}${cur}>${esc(l.label)}</a><button class="nav-drop__btn" type="button" aria-expanded="false" aria-controls="drop-${i}" aria-label="Show ${esc(l.label)} links">${caret}</button></div>${panel}</div>`;
    }).join('');

    this.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a class="site-header__logo" href="index.html">
            <img src="${IMG}${LOGO.light}" alt="A'amal Group — Arab Economic &amp; Business Group, home" width="${LOGO.w}" height="${LOGO.h}">
          </a>
          <nav class="site-nav" id="site-nav" aria-label="Main navigation">${links}<a class="site-nav__contact" href="contact.html"${active === 'contact' ? ' aria-current="page"' : ''}>Contact Us</a></nav>
          <div class="site-header__actions">
            ${VERSION === 1 ? '<a class="lang-link" href="#" lang="ar">العربية</a>' : ''}
            <a class="btn btn--primary" href="contact.html"${active === 'contact' ? ' aria-current="page"' : ''}>Contact Us</a>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
          </div>
        </div>
      </header>`;
  }

  bind() {
    // Dropdowns: open on hover (desktop, via CSS) or by the caret button (touch, keyboard, mobile).
    // The category name itself is a normal link to its overview page.
    const closeAll = (except) => this.querySelectorAll('.nav-drop.is-open').forEach((o) => {
      if (o === except) return;
      o.classList.remove('is-open'); o.querySelector('.nav-drop__btn').setAttribute('aria-expanded', 'false');
    });
    this.querySelectorAll('.nav-drop').forEach((d) => {
      const btn = d.querySelector('.nav-drop__btn');
      const tog = d.querySelector('.nav-drop__toggle');
      if (tog) tog.addEventListener('click', (e) => { e.preventDefault(); btn.click(); });
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const open = !d.classList.contains('is-open');
        closeAll(d);
        d.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        if (!open) { btn.blur(); d.classList.add('is-closing'); d.addEventListener('mouseleave', () => d.classList.remove('is-closing'), { once: true }); }
      });
    });

    const toggle = this.querySelector('.nav-toggle');
    const nav = this.querySelector('.site-nav');
    const setMenu = (open, returnFocus) => {
      if (open) {
        const hdr = this.querySelector('.site-header') || document.querySelector('.site-header');
        if (hdr) document.documentElement.style.setProperty('--menu-top', Math.round(hdr.getBoundingClientRect().bottom) + 'px');
      }
      nav.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && !a.classList.contains('nav-drop__toggle')) setMenu(false); });
    matchMedia('(min-width: 1081px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

    document.addEventListener('click', (e) => { if (!e.target.closest('.nav-drop')) closeAll(); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const dropBtn = document.activeElement && document.activeElement.closest('.nav-drop.is-open') && document.activeElement.closest('.nav-drop').querySelector('.nav-drop__btn');
      closeAll();
      if (dropBtn) dropBtn.focus();
      if (nav.classList.contains('is-open')) setMenu(false, true);
    });
  }
}

/* ---------- Shared footer ---------- */
class SiteFooter extends HTMLElement {
  connectedCallback() {
    if (this.querySelector('footer')) return; // already in the HTML (tools/prerender-layout.mjs)
    const year = new Date().getFullYear();
    const v2 = VERSION === 2;
    if (this.hasAttribute('compact')) {
      this.innerHTML = `
      <footer class="site-footer site-footer--compact">
        <div class="container site-footer__inner">
          <div class="sf-compact">
            <a class="sf-compact__logo" href="index.html">${V3 ? `<span class="site-footer__logo-tile"><img src="${IMG}${LOGO.light}" alt="A'amal Group" width="${LOGO.w}" height="${LOGO.h}" loading="lazy" decoding="async"></span>` : `<img src="${IMG}${LOGO.dark}" alt="A'amal Group" width="${LOGO.w}" height="${LOGO.h}" loading="lazy" decoding="async">`}</a>
            <nav class="sf-compact__links" aria-label="Contact">
              <details class="sf-drop">
                <summary>Our Services<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></summary>
                <div class="sf-drop__panel">
                  <a href="artificial-lagoons.html">Artificial Lagoons</a>
                  <a href="sports-facilities.html">Sports Facilities</a>
                  <a href="operations-maintenance.html">Operations &amp; Maintenance</a>
                  <a href="electrical-instrumentation.html">Electrical &amp; Instrumentation</a>
                  <a href="waterproofing-industrial-coating.html">Waterproofing &amp; Coating</a>
                  <a href="industry-transformation.html">Industry Transformation</a>
                  <a href="human-resource-management.html">Human Resource Management</a>
                  <a href="project-solutions.html">Project Management Solution</a>
                </div>
              </details>
              <a class="sf-loc" href="https://www.google.com/maps/search/?api=1&amp;query=Middle+East+Commercial+Center+Al+Khobar" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>Al Khobar, Saudi Arabia</a>
              <a href="tel:+966138973938">+966 13 897 3938</a>
              <a href="mailto:info@aamal-group.com">info@aamal-group.com</a>
              <a class="btn btn--primary" href="contact.html">Get in Touch</a>
            </nav>
          </div>
          <div class="site-footer__bottom">
            <span>© ${year} A'amal Group. All rights reserved.</span>
            <nav aria-label="Legal and social">
              <a href="privacy.html">Privacy Policy</a>
              <a href="https://twitter.com/AAMAL_GROUP_SA" target="_blank" rel="noopener">X / Twitter</a>
            </nav>
          </div>
        </div>
      </footer>`;
      return;
    }
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container site-footer__inner">
          <div class="site-footer__cols">
            <div class="site-footer__brand">
              ${V3 ? `<span class="site-footer__logo-tile"><img src="${IMG}${LOGO.light}" alt="A'amal Group" width="${LOGO.w}" height="${LOGO.h}" loading="lazy" decoding="async"></span>` : `<img src="${IMG}${LOGO.dark}" alt="A'amal Group" width="${LOGO.w}" height="${LOGO.h}" loading="lazy" decoding="async">`}
              <h2>Let's build the future together</h2>
              <a class="btn btn--primary" href="contact.html">Get in Touch</a>
            </div>
            <nav class="site-footer__col" aria-label="Company">
              <span class="site-footer__title">Company</span>
              <a href="about.html">About Us</a>
              <a href="responsibility.html">${v2 ? 'Sustainability' : 'Social Responsibility'}</a>
              <a href="awards.html">${v2 ? "Global Recognition" : 'Awards'}</a>
              <a href="media.html">Media</a>
            </nav>
            ${v2 ? `<nav class="site-footer__col" aria-label="Services">
              <span class="site-footer__title">Services</span>
              <a href="artificial-lagoons.html">Artificial Lagoons</a>
              <a href="sports-facilities.html">Sports Facilities</a>
              <a href="operations-maintenance.html">Operations &amp; Maintenance</a>
              <a href="electrical-instrumentation.html">Electrical &amp; Instrumentation</a>
              <a href="waterproofing-industrial-coating.html">Waterproofing &amp; Coating</a>
              <a href="industry-transformation.html">Industry Transformation</a>
              <a href="human-resource-management.html">Human Resource Management</a>
              <a href="project-solutions.html">${V3 ? 'Project Management Solution' : 'Project Solutions'}</a>
            </nav>` : `<nav class="site-footer__col" aria-label="Services">
              <span class="site-footer__title">Services</span>
              <a href="hospitality.html">Hospitality &amp; Sports</a>
              <a href="contracting.html">Contracting &amp; Technical</a>
              <a href="management.html">Project Management Solution</a>
            </nav>`}
            <div class="site-footer__col">
              <span class="site-footer__title">Contact</span>
              <a href="tel:+966138973938">+966 13 897 3938</a>
              <a href="mailto:info@aamal-group.com">info@aamal-group.com</a>
              <address>King Abdullah Road, Middle East Commercial Center<br>Al Khobar 31952<br>Kingdom of Saudi Arabia</address>
            </div>
          </div>
          <div class="site-footer__bottom">
            <span>© ${year} A'amal Group. All rights reserved.</span>
            <nav aria-label="Legal and social">
              <a href="privacy.html">Privacy Policy</a>
              
              <a href="https://twitter.com/AAMAL_GROUP_SA" target="_blank" rel="noopener">X / Twitter</a>
            </nav>
          </div>
        </div>
      </footer>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

/* ---------- Home hero slider ---------- */
function initHeroSlider() {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const slides = [...hero.querySelectorAll('.hero__slide')];
  const label = hero.querySelector('[data-hero-label]');
  const count = hero.querySelector('[data-hero-count]');
  const dotsWrap = hero.querySelector('[data-hero-dots]');
  const interval = Number(hero.dataset.interval || 4000);
  hero.style.setProperty('--hero-interval', `${interval}ms`);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer;

  const dots = slides.map((slide, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero__dot';
    btn.setAttribute('aria-label', `Show slide ${i + 1}: ${slide.dataset.label}`);
    btn.innerHTML = '<span></span>';
    btn.addEventListener('click', () => { go(i); restart(); });
    dotsWrap.appendChild(btn);
    return btn;
  });

  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === index)));
    label.textContent = slides[index].dataset.label;
    count.textContent = `${index + 1} / ${slides.length}`;
    label.classList.remove('is-swap'); void label.offsetWidth; label.classList.add('is-swap');
  }

  function restart() {
    clearInterval(timer);
    if (!reduceMotion) timer = setInterval(() => go(index + 1), interval);
  }

  // Pause while the tab is hidden or the user is interacting with the hero.
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', restart);
  hero.addEventListener('focusin', () => clearInterval(timer));
  hero.addEventListener('focusout', restart);
  document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : restart()));

  go(0);
  restart();
}

/* ---------- Media filters ---------- */
function initFilters() {
  const group = document.querySelector('[data-filters]');
  if (!group) return;
  const items = [...document.querySelectorAll('[data-type]')];
  // data-type may hold one value; buttons filter by exact match ('all' shows everything).
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const f = btn.dataset.filter;
    group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    items.forEach((it) => { it.hidden = f !== 'all' && it.dataset.type !== f; });
  });
}

/* ---------- Forms ----------
   The contact form posts to the URL in its `action` attribute (a form service such as Formspree
   or Web3Forms — see README "Contact form"). With no action set, it opens the visitor's email app
   with the message filled in, so an enquiry is never silently lost. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAILTO = 'info@aamal-group.com';

function fieldError(input) {
  const v = input.value.trim();
  if (input.required && !v) return 'This field is required.';
  if (v && input.type === 'email' && !EMAIL_RE.test(v)) return 'Please enter a valid email address, like name@company.com.';
  if (v && input.type === 'tel' && !/^[+()\d\s-]{7,20}$/.test(v)) return 'Please enter a valid phone number.';
  if (input.maxLength > 0 && v.length > input.maxLength) return `Please keep this under ${input.maxLength} characters.`;
  return '';
}

function initForms() {
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('[type="submit"]');
    const submitLabel = submit ? submit.textContent : '';

    // Clear a field's error as soon as it becomes valid
    form.addEventListener('input', (e) => {
      const input = e.target;
      if (input.getAttribute('aria-invalid') !== 'true' || fieldError(input)) return;
      const msg = document.getElementById(input.getAttribute('aria-describedby'));
      if (msg) msg.remove();
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.querySelectorAll('.field-error').forEach((el) => el.remove());
      if (status) { status.hidden = true; status.textContent = ''; }
      let firstInvalid = null;
      let errors = 0;

      form.querySelectorAll('input:not([type="hidden"]):not([name="website"]), select, textarea').forEach((input) => {
        const err = fieldError(input);
        if (err) {
          const msg = document.createElement('span');
          msg.className = 'field-error';
          msg.id = `${form.id}-${input.name}-error`;
          msg.textContent = err;
          input.setAttribute('aria-invalid', 'true');
          input.setAttribute('aria-describedby', msg.id);
          input.closest('.field').appendChild(msg);
          firstInvalid = firstInvalid || input;
          errors += 1;
        } else {
          input.removeAttribute('aria-invalid');
          input.removeAttribute('aria-describedby');
        }
      });

      if (firstInvalid) {
        if (status) { status.hidden = false; status.textContent = errors === 1 ? 'Please fix the highlighted field.' : `Please fix the ${errors} highlighted fields.`; }
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const success = document.getElementById(form.dataset.success);
      const done = (text) => {
        if (text) success.querySelector('p').textContent = text;
        form.hidden = true;
        success.hidden = false;
        success.focus();
      };

      // Spam trap: real visitors never see or fill the "website" field
      if (data.get('website')) { done(); return; }
      data.delete('website');

      const endpoint = form.getAttribute('action');
      if (!endpoint) {
        const body = ['name', 'company', 'email', 'phone', 'subject', 'message']
          .map((k) => data.get(k) ? `${k[0].toUpperCase() + k.slice(1)}: ${String(data.get(k)).trim()}` : '')
          .filter(Boolean).join('\n');
        location.href = `mailto:${MAILTO}?subject=${encodeURIComponent('Website enquiry: ' + (data.get('subject') || ''))}&body=${encodeURIComponent(body)}`;
        done(`Your email app should now open with your message ready — press send to reach us. If nothing opened, email ${MAILTO} or call +966 13 897 3938.`);
        return;
      }

      submit.disabled = true;
      submit.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        done();
      } catch (err) {
        if (status) {
          status.hidden = false;
          status.innerHTML = `Sorry, your message couldn't be sent. Please try again, or email <a href="mailto:${MAILTO}">${MAILTO}</a> or call <a href="tel:+966138973938">+966 13 897 3938</a>.`;
        }
      } finally {
        submit.disabled = false;
        submit.textContent = submitLabel;
        form.removeAttribute('aria-busy');
      }
    });
  });

  document.querySelectorAll('[data-form-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const form = document.getElementById(btn.dataset.formReset);
      form.reset();
      form.hidden = false;
      btn.closest('.form-success').hidden = true;
      form.querySelector('input, select, textarea').focus();
    });
  });
}


/* ---------- Motion: scroll reveal, count-up numbers (respects reduced motion) ---------- */
const REVEAL_SELECTORS = [
  '.s-head', '.section-head', '.s-split__text', '.s-split__img', '.s-split > img',
  '.svc-card', '.offer-card', '.recog-card', '.award-item', '.c-card', '.c-office', '.c-routes a',
  '.tile', '.press-card', '.founder-gallery > *', '.media-photo', '.gallery img', '.timeline li',
  '.v2030', '.who-mosaic', '.brand-showcase', '.hero-logos', '.panel-card', '.focus-grid > div',
  '.s-included li', '.vm-item', '.feature-row', '.s-cta', '.office-card', '.pillars > div',
  '.recog__logos li', '.impact', '.social-band', '.leader', '.heritage'
].join(',');

function initMotion() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('motion-ok');

  // Scroll reveal with a small stagger between siblings
  const els = Array.from(document.querySelectorAll(REVEAL_SELECTORS))
    .filter((el) => !el.closest('.site-header, .site-footer, .hero, .nav-drop__panel'));
  const seen = new Map();
  els.forEach((el) => {
    const parent = el.parentElement;
    const i = seen.get(parent) || 0;
    seen.set(parent, i + 1);
    el.classList.add('rv');
    el.style.setProperty('--rv-delay', `${Math.min(i, 6) * 70}ms`);
  });
  // Big photos get a curtain-wipe reveal; clipped elements can't be observed, so watch their parent
  const WIPE = '.s-split__img, .s-split > img, .feature-row > img, .rounded-img';
  els.forEach((el) => { if (el.matches(WIPE)) el.classList.add('wipe'); });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      if (t.classList.contains('rv')) t.classList.add('is-in');
      t.querySelectorAll(':scope > .wipe').forEach((w) => w.classList.add('is-in'));
      io.unobserve(t);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el.classList.contains('wipe') ? el.parentElement : el));

  // Headings: words rise in one after another when they scroll into view
  const heads = Array.from(document.querySelectorAll('main h2, .s-hero__title'))
    .filter((h) => !h.closest('.hero, .s-cta, .nav-drop__panel'));
  heads.forEach((h) => {
    let n = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'tw';
            w.style.setProperty('--tw', `${Math.min(n++, 14) * 55}ms`);
            w.textContent = part;
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    };
    walk(h);
    h.classList.add('tw-wrap');
  });
  const hio = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('tw-in'); hio.unobserve(e.target); } });
  }, { threshold: 0.3 });
  heads.forEach((h) => hio.observe(h));

  // Printing or saving the page shows everything, not just what was scrolled past
  addEventListener('beforeprint', () => {
    document.querySelectorAll('.rv').forEach((el) => el.classList.add('is-in'));
    document.querySelectorAll('.tw-wrap').forEach((h) => h.classList.add('tw-in'));
  });

  // Scroll progress bar + header shadow + gentle parallax on large images
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const header = document.querySelector('.site-header');
  const para = Array.from(document.querySelectorAll('.s-cta__img, .social-band img, .impact img'));
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    // Hysteresis: the header shrinks when scrolled, which shifts the page; separate on/off
    // thresholds stop it flipping back and forth (the "shaking" near the top of the page).
    if (header) {
      const on = header.classList.contains('is-scrolled');
      if (!on && y > 80) header.classList.add('is-scrolled');
      else if (on && y < 8) header.classList.remove('is-scrolled');
    }
    para.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translateY(${(k * -40).toFixed(1)}px) scale(1.12)`;
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();


  // Count-up for stats (skips years such as 1994 / 2021 and ranges)
  const nums = document.querySelectorAll('.s-stat strong, .stat__value, .brand-showcase__facts strong');
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target;
      el.classList.add('num-in');
      const m = el.textContent.trim().match(/^(\d+)(\+?)$/);
      if (!m) return;
      const end = parseInt(m[1], 10);
      if (end >= 1900 || end < 2) return;
      const suffix = m[2];
      const t0 = performance.now();
      const dur = 1200;
      el.style.fontVariantNumeric = 'tabular-nums';
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0' + suffix;
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => cio.observe(n));
}

document.addEventListener('DOMContentLoaded', () => {
  initMotion();
  initHeroSlider();
  initFilters();
  initForms();
});

/* Compact footer services dropdown: close on outside click / Escape */
document.addEventListener('click', (e) => {
  document.querySelectorAll('.sf-drop[open]').forEach((d) => { if (!d.contains(e.target)) d.removeAttribute('open'); });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.querySelectorAll('.sf-drop[open]').forEach((d) => d.removeAttribute('open'));
});


/* Awards: crossfade slideshow with dots */
document.querySelectorAll('[data-fade]').forEach((box) => {
  const imgs = [...box.querySelectorAll(':scope > img')];
  const dots = box.querySelector('.aw-dots');
  if (imgs.length < 2 || !dots) return;
  let i = 0, timer = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btns = imgs.map((img, n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Show photo ' + (n + 1));
    b.addEventListener('click', () => { show(n); restart(); });
    dots.appendChild(b); return b;
  });
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('is-active', k === i));
    btns.forEach((b, k) => b.setAttribute('aria-selected', k === i ? 'true' : 'false'));
    const cap = box.dataset.cap && document.getElementById(box.dataset.cap);
    const im = imgs[i];
    if (cap && im.dataset.title) {
      cap.classList.add('is-swapping');
      setTimeout(() => {
        cap.querySelector('.awf__tag').textContent = im.dataset.tag || '';
        cap.querySelector('.awf__title').textContent = im.dataset.title;
        cap.querySelector('.awf__sub').textContent = im.dataset.sub || '';
        cap.classList.remove('is-swapping');
      }, 250);
    }
  };
  const start = () => { if (!reduce && !timer) timer = setInterval(() => show(i + 1), 4500); };
  const stop = () => { clearInterval(timer); timer = null; };
  const restart = () => { stop(); start(); };
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  imgs.forEach((im) => { im.loading = 'eager'; });
  show(0); start();
});

/* In-page sub navigation on service pages */
(function () {
  function init() {
    var n = document.querySelector('.subnav'); if (!n) return;
    var links = [].slice.call(n.querySelectorAll('a'));
    var h = document.querySelector('.site-header');
    function setTop() { var hh = (h && getComputedStyle(h).position === 'sticky') ? h.offsetHeight : 0; n.style.top = hh + 'px'; document.documentElement.style.setProperty('--subnav-offset', (hh + n.offsetHeight + 16) + 'px'); }
    setTop(); addEventListener('resize', setTop); addEventListener('scroll', setTop, { passive: true });
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (x) { var on = x.getAttribute('href') === '#' + e.target.id; x.classList.toggle('is-active', on); if (on && x.scrollIntoView && n.scrollWidth > n.clientWidth) { n.querySelector('.subnav__in').scrollLeft = x.offsetLeft - 16; } }); } }); }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(function (x) { var t = document.querySelector(x.getAttribute('href')); if (t) io.observe(t); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Global Stage bento layout + Show more */
(function () {
  function init() {
    var g = document.querySelector('.gs-grid');
    if (!g) return;
    g.classList.add('gs-bento');
    var cards = [].slice.call(g.querySelectorAll('.gs-card'));
    var n = cards.length, full = Math.floor(n / 5) * 5, rest = n - full;
    if (!g.hasAttribute('data-manual')) cards.forEach(function (c, i) {
      if (i < full) {
        if (i % 10 === 0) c.classList.add('gs-big');
        else if (i % 10 === 5) c.classList.add('gs-big', 'gs-big--r');
      } else if (rest === 3 && i === full) c.classList.add('gs-wide');
      else if (rest === 2 || rest === 1) c.classList.add(rest === 1 ? 'gs-full' : 'gs-wide');
    });
    /* one card left over: last block becomes 2 wide + 4 small instead of a stretched full-width card */
    if (!g.hasAttribute('data-manual') && rest === 1 && full >= 5) {
      var a = cards[full - 5], z = cards[n - 1];
      a.classList.remove('gs-big', 'gs-big--r'); a.classList.add('gs-wide');
      z.classList.remove('gs-full'); z.classList.add('gs-wide');
    }
    var first = 10;
    if (n <= first) return;
    cards.forEach(function (c, i) { if (i >= first) c.classList.add('is-hidden'); });
    var wrap = document.createElement('div');
    wrap.className = 'gs-more';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn--outline';
    b.textContent = 'Show more';
    b.addEventListener('click', function () {
      cards.forEach(function (c) { c.classList.remove('is-hidden'); });
      wrap.remove();
    });
    wrap.appendChild(b);
    g.after(wrap);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* CSR slider arrows */
(function(){var t=document.querySelector('.csrk');if(!t)return;var bs=document.querySelectorAll('.csrk__btn');
bs.forEach(function(b){b.addEventListener('click',function(){var c=t.querySelector('.csrk__c');var w=c?c.offsetWidth+20:380;t.scrollBy({left:w*+b.dataset.dir,behavior:'smooth'})})});
function upd(){var max=t.scrollWidth-t.clientWidth-4;bs[0].classList.toggle('csrk__btn--on',t.scrollLeft>4);bs[1].classList.toggle('csrk__btn--on',t.scrollLeft<max)}
t.addEventListener('scroll',upd,{passive:true});upd()})();
