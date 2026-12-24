/* ================================================================
   BELT — INTERACTIONS DU SITE
   Les contenus variables (codes, liens, offres et réseaux sociaux)
   sont centralisés dans js/promos.js. Ce fichier gère leur affichage.
   ================================================================ */

// ---------- PRÉCHARGEUR ----------
(function () {
  const preloader = document.getElementById('preloader');
  const barFill = document.getElementById('plBarFill');
  const pctEl = document.getElementById('plPct');
  const taglineEl = document.getElementById('plTagline');
  const skipEl = document.getElementById('plSkip');
  if (!preloader || !barFill || !pctEl || !taglineEl || !skipEl) return;

  const messages = [
    'Préparation des codes promotionnels BELT…',
    'Chargement de l’interface…',
    'Disposition des éléments…',
    'Chargement des offres…',
    'C’est presque prêt…'
  ];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reduceMotion ? 600 : 17000;
  const start = performance.now();
  let msgIndex = 0;
  let done = false;

  function finishLoading() {
    if (done) return;
    done = true;
    preloader.classList.add('preloader-hide');
    document.body.classList.remove('is-loading');
    setTimeout(() => { preloader.style.display = 'none'; }, 850);
  }

  function tick(now) {
    if (done) return;
    const progress = Math.min((now - start) / duration, 1);
    barFill.style.width = Math.round(progress * 100) + '%';
    pctEl.textContent = Math.round(progress * 100) + '%';
    const nextIndex = Math.min(messages.length - 1, Math.floor(progress * messages.length));
    if (nextIndex !== msgIndex) {
      msgIndex = nextIndex;
      taglineEl.style.opacity = 0;
      setTimeout(() => { taglineEl.textContent = messages[msgIndex]; taglineEl.style.opacity = 1; }, 180);
    }
    if (progress < 1) requestAnimationFrame(tick);
    else finishLoading();
  }
  requestAnimationFrame(tick);
  skipEl.addEventListener('click', finishLoading);
})();

// ---------- THÈME CLAIR / SOMBRE ----------
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeKnob = document.getElementById('themeKnob');
function setTheme(mode) {
  root.setAttribute('data-theme', mode);
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(mode === 'light'));
  if (themeKnob) themeKnob.textContent = mode === 'light' ? '☀' : '☾';
}
const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
setTheme(prefersLight ? 'light' : 'dark');
if (themeToggle) themeToggle.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ---------- NOTIFICATION DISCRÈTE ----------
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ---------- COPIE D'UN CODE PROMO ----------
function copyCode(code) {
  if (!code) { showToast('Aucun code à copier'); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code)
      .then(() => showToast('Code ' + code + ' copié'))
      .catch(() => fallbackCopy(code));
  } else fallbackCopy(code);
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    const copied = document.execCommand('copy');
    showToast(copied ? 'Code ' + text + ' copié' : 'Copie impossible');
  } catch (_) { showToast('Copie impossible'); }
  document.body.removeChild(ta);
}
window.copyCode = copyCode; // conserve la compatibilité avec les éventuels onclick HTML.

// ---------- FAQ : UN PANNEAU OUVERT À LA FOIS ----------
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const answer = item.querySelector('.a');
  const arrow = btn.querySelector('.arrow');
  if (!answer) return;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-item .a').forEach(a => {
    a.classList.remove('open');
    const oldArrow = a.closest('.faq-item')?.querySelector('.arrow');
    if (oldArrow) oldArrow.classList.remove('open');
  });
  if (!isOpen) {
    answer.classList.add('open');
    if (arrow) arrow.classList.add('open');
  }
}
window.toggleFaq = toggleFaq;

// ---------- ANIMATIONS AU DÉFILEMENT ----------
const io = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
document.querySelectorAll('.reveal').forEach(el => {
  if (io) io.observe(el);
  else el.classList.add('visible');
});

// ---------- NAVBAR QUI SE RESSERRE AU DÉFILEMENT ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ---------- MENU MOBILE ----------
const navToggle = document.getElementById('navToggle');
const mobilePanel = document.getElementById('mobilePanel');
if (navToggle && mobilePanel) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobilePanel.classList.toggle('open');
  });
  mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navToggle.classList.remove('active');
    mobilePanel.classList.remove('open');
  }));
}

// ---------- DÉFILEMENT DOUX DES ANCRES ----------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (event) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- OUTILS DE SÉCURISATION DU HTML ----------
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}
function safeURL(value) {
  try {
    const url = new URL(value, window.location.href);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '#';
  } catch (_) { return '#'; }
}
function isUsableURL(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim());
}

// ---------- DONNÉES CENTRALES ----------
const promos = Array.isArray(window.BELT_PROMOS) ? window.BELT_PROMOS : [];
const currentPromos = promos.filter(promo => promo && promo.code && promo.bookmaker);

// ---------- MODÈLE HTML D'UN TICKET DE CARROUSEL ----------
function buildHeroTicket(promo) {
  const rows = Array.isArray(promo.ticketRows) ? promo.ticketRows : [];
  const rowHTML = rows.map(row => `
    <div class="ticket-row">
      <span class="k">${escapeHTML(row.label || '')}</span>
      <span class="v ${row.highlight ? 'up' : ''}">${escapeHTML(row.value || '')}</span>
    </div>`).join('');
  return `
    <article class="ticket hero-promo-ticket">
      <div class="ticket-top">
        <div class="t-label">${escapeHTML(promo.bookmaker)} · Code promo</div>
        <div class="t-code">${escapeHTML(promo.code)}</div>
        <div class="t-sub">À saisir lors de l'inscription chez ${escapeHTML(promo.bookmaker)}</div>
      </div>
      <div class="ticket-divider"></div>
      ${rowHTML ? `<div class="ticket-rows">${rowHTML}</div>` : `<div class="hero-ticket-empty">${escapeHTML(promo.description || 'Consultez les détails de cette offre dans sa fiche.')}</div>`}
      <div class="ticket-foot">
        <span class="bonus-tag">${escapeHTML(promo.offer || 'Offre promotionnelle')}</span>
        <button class="btn btn-ghost btn-sm" type="button" data-hero-copy="${escapeHTML(promo.code)}">Copier</button>
      </div>
      <div class="ticket-barcode"></div>
    </article>`;
}

// ---------- MODÈLE HTML DU TICKET INFÉRIEUR ----------
function buildBottomTicket(promo) {
  return `
    <article class="promo-ticket bottom-promo-ticket">
      <div class="pt-top">
        <span class="eyebrow">${escapeHTML(promo.bookmaker)} · Code promo</span>
        <div class="pt-code">${escapeHTML(promo.code)}</div>
        <p class="pt-sub">Saisissez ce code dans le champ prévu lors de votre inscription.</p>
        <span class="pt-bonus">${escapeHTML(promo.offer || 'Offre promotionnelle')}</span>
      </div>
      <div class="ticket-divider"></div>
      <div class="pt-actions">
        <a href="${safeURL(promo.signupUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Voir l'offre / S'inscrire</a>
        <button class="btn btn-ghost" type="button" data-bottom-copy="${escapeHTML(promo.code)}">Copier le code</button>
      </div>
      <p class="pt-fine">${escapeHTML(promo.finePrint || promo.conditions || 'Consultez les conditions officielles de cette offre.')}</p>
    </article>`;
}

// ---------- CARROUSEL RÉUTILISABLE AVEC GLISSEMENT TACTILE ----------
function createCarousel(config) {
  const { track, dots, prev, next, items, render, onChange } = config;
  if (!track || !dots || !items.length) return null;
  let index = 0;
  track.innerHTML = items.map(render).join('');
  dots.innerHTML = items.map((_, i) =>
    `<button type="button" class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Afficher l'élément ${i + 1}" aria-pressed="${i === 0}"></button>`
  ).join('');

  function goTo(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    dots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-pressed', String(i === index));
    });
    if (onChange) onChange(items[index], index);
  }
  if (prev) prev.addEventListener('click', () => goTo(index - 1));
  if (next) next.addEventListener('click', () => goTo(index + 1));
  dots.addEventListener('click', event => {
    const dot = event.target.closest('[data-slide]');
    if (dot) goTo(Number(dot.dataset.slide));
  });

  // Le balayage horizontal fonctionne sur écran tactile et à la souris.
  let startX = null;
  track.addEventListener('touchstart', event => { startX = event.changedTouches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', event => {
    if (startX === null) return;
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 45) goTo(index + (delta < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
  track.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') startX = event.clientX;
  });
  track.addEventListener('pointerup', event => {
    if (startX === null || event.pointerType !== 'mouse') return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 55) goTo(index + (delta < 0 ? 1 : -1));
    startX = null;
  });
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') goTo(index + 1);
    if (event.key === 'ArrowLeft') goTo(index - 1);
  });
  goTo(0);
  return { goTo, getIndex: () => index };
}

// ---------- CARROUSEL PRINCIPAL + BOUTONS SYNCHRONISÉS ----------
const heroSignupLink = document.getElementById('heroSignupLink');
const heroCopyButton = document.getElementById('heroCopyButton');
const heroPromoNote = document.getElementById('heroPromoNote');
const heroCarousel = createCarousel({
  track: document.getElementById('heroPromoTrack'),
  dots: document.getElementById('heroPromoDots'),
  prev: document.getElementById('heroPromoPrev'),
  next: document.getElementById('heroPromoNext'),
  items: currentPromos,
  render: buildHeroTicket,
  onChange: promo => {
    // Les boutons placés au-dessus du ticket suivent le code actif.
    if (heroSignupLink) {
      heroSignupLink.href = safeURL(promo.signupUrl);
      heroSignupLink.textContent = 'S’inscrire avec le code promo ' + promo.code;
    }
    if (heroCopyButton) heroCopyButton.dataset.copyCode = promo.code;
    if (heroPromoNote) {
      const note = promo.note || promo.conditions || 'Consultez les conditions de cette offre.';
      heroPromoNote.innerHTML = `<span class="dot"></span><span>${escapeHTML(note)}</span>`;
    }
  }
});
if (heroCopyButton) heroCopyButton.addEventListener('click', () => copyCode(heroCopyButton.dataset.copyCode));
const heroTrack = document.getElementById('heroPromoTrack');
if (heroTrack) heroTrack.addEventListener('click', event => {
  const button = event.target.closest('[data-hero-copy]');
  if (button) copyCode(button.dataset.heroCopy);
});

// ---------- CARROUSEL DU TICKET EN BAS DE PAGE ----------
createCarousel({
  track: document.getElementById('bottomPromoTrack'),
  dots: document.getElementById('bottomPromoDots'),
  prev: document.getElementById('bottomPromoPrev'),
  next: document.getElementById('bottomPromoNext'),
  items: currentPromos,
  render: buildBottomTicket
});
const bottomTrack = document.getElementById('bottomPromoTrack');
if (bottomTrack) bottomTrack.addEventListener('click', event => {
  const button = event.target.closest('[data-bottom-copy]');
  if (button) copyCode(button.dataset.bottomCopy);
});

// ---------- CATALOGUE : GRILLE FIXE ET RESPONSIVE ----------
(function renderCatalog() {
  const catalog = document.getElementById('promoCatalog');
  if (!catalog) return;
  const count = document.getElementById('promoCount');
  if (count) count.textContent = currentPromos.length + (currentPromos.length > 1 ? ' codes disponibles' : ' code disponible');

  catalog.innerHTML = currentPromos.map(promo => `
    <article class="catalog-ticket reveal">
      <div class="catalog-ticket-head">
        <div class="catalog-brand">
          <span class="catalog-logo" aria-hidden="true">${escapeHTML(promo.initials || promo.bookmaker.slice(0, 2))}</span>
          <div><h3>${escapeHTML(promo.bookmaker)}</h3><small>${escapeHTML(promo.details || 'Code promotionnel BELT')}</small></div>
        </div>
        <span class="catalog-status">${escapeHTML(promo.status || 'Disponible')}</span>
      </div>
      <div class="ticket-divider"></div>
      <div class="catalog-ticket-body">
        <div class="catalog-code-label">Code promotionnel</div>
        <div class="catalog-code-row"><strong class="catalog-code">${escapeHTML(promo.code)}</strong><span class="catalog-offer">${escapeHTML(promo.offer || 'Offre')}</span></div>
        <p class="catalog-description">${escapeHTML(promo.description || '')}</p>
      </div>
      <div class="catalog-ticket-foot">
        <p class="catalog-conditions">${escapeHTML(promo.conditions || 'Consultez les conditions officielles de cette offre.')}</p>
        <div class="catalog-actions">
          <button class="btn btn-ghost" type="button" data-copy-code="${escapeHTML(promo.code)}">Copier le code</button>
          <a class="btn btn-primary" href="${safeURL(promo.signupUrl)}" target="_blank" rel="noopener noreferrer">S'inscrire</a>
        </div>
      </div>
      <div class="ticket-barcode" aria-hidden="true"></div>
    </article>`).join('');

  catalog.querySelectorAll('[data-copy-code]').forEach(button => {
    button.addEventListener('click', () => copyCode(button.dataset.copyCode));
  });
  catalog.querySelectorAll('.catalog-ticket').forEach(el => {
    if (io) io.observe(el);
    else el.classList.add('visible');
  });
})();


// ---------- BANDEAU DÉFILANT : BOUCLE SANS DOUBLONS DANS LA SÉQUENCE ----------
(function initMarquee() {
  const track = document.getElementById('marqueeTrack');
  const firstGroup = track && track.querySelector('.marquee-group');
  if (!track || !firstGroup || track.querySelectorAll('.marquee-group').length > 1) return;
  const repeatedGroup = firstGroup.cloneNode(true);
  repeatedGroup.setAttribute('aria-hidden', 'true');
  track.appendChild(repeatedGroup);
})();

// ---------- RÉSEAUX SOCIAUX DU FOOTER ----------
(function renderSocialLinks() {
  const container = document.getElementById('beltSocialLinks');
  if (!container) return;
  const socials = Array.isArray(window.BELT_SOCIALS) ? window.BELT_SOCIALS : [];
  const icons = {
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6.1-3.5-8.3ZM12.1 21.6c-1.7 0-3.3-.5-4.7-1.3l-.3-.2-3.9 1 1-3.8-.2-.4a9.7 9.7 0 1 1 8.1 4.7Zm5.3-7.3c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 6.2a6.4 6.4 0 0 1-4.1-4.1A6.8 6.8 0 0 1 15.2 0h-4.1v15.8a2.8 2.8 0 1 1-2.8-2.8c.4 0 .8.1 1.1.2V9a7.1 7.1 0 1 0 5.8 7V8a10.4 10.4 0 0 0 6.1 2V5.9c-.6.1-1.2.2-1.7.3Z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.4 2.2 19 21.1c-.3 1.3-1.1 1.6-2.2 1l-6-4.4-2.9 2.8c-.3.3-.6.6-1.2.6l.4-6.1L18.2 5.8c.5-.4-.1-.7-.7-.3L4.3 14.1l-5.8-1.8c-1.3-.4-1.3-1.3.3-1.9L21.1 1.2c1.1-.4 2 .3 1.3 1Z"/></svg>', 
    fluxer: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#4641D9" d="M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0M8.79 12.471q-1.092 0-2.078.493-.975.493-1.586 1.575-.395.712-.52 1.726c-.078.626.448 1.135 1.079 1.135.645 0 1.128-.543 1.284-1.17q.133-.531.429-.844.568-.6 1.435-.6.58 0 1.061.289.482.279 1.254.954 1.178 1.038 2.078 1.51.9.46 1.993.461 1.093 0 2.079-.493.985-.492 1.596-1.575.404-.714.522-1.734c.072-.623-.455-1.127-1.083-1.127-.65 0-1.134.549-1.307 1.176a2.1 2.1 0 0 1-.382.774q-.535.665-1.468.665-.579 0-1.05-.279-.46-.29-1.264-.964-1.19-.996-2.09-1.479a4 4 0 0 0-1.982-.493M8.79 6q-1.092 0-2.078.493-.975.492-1.586 1.575-.395.712-.52 1.726c-.078.625.448 1.135 1.079 1.135.645 0 1.128-.543 1.284-1.17q.133-.533.429-.845.568-.6 1.435-.6.58 0 1.061.29.482.278 1.254.953 1.178 1.04 2.078 1.51.9.462 1.993.462t2.079-.493q.985-.492 1.596-1.575.404-.716.522-1.734c.072-.624-.455-1.127-1.083-1.127-.65 0-1.134.549-1.307 1.175a2.1 2.1 0 0 1-.382.775q-.535.665-1.468.664-.579 0-1.05-.278-.46-.29-1.264-.965-1.19-.996-2.09-1.478A4 4 0 0 0 8.79 6"/></svg>'
  };
  container.innerHTML = socials.map(social => {
    const enabled = isUsableURL(social.url);
    const tag = enabled ? 'a' : 'span';
    const href = enabled ? `href="${safeURL(social.url)}" target="_blank" rel="noopener noreferrer"` : 'aria-disabled="true" title="Ajoutez le lien dans js/promos.js"';
    return `<${tag} ${href} class="social-link social-${escapeHTML(social.color || social.id)} ${enabled ? '' : 'is-unconfigured'}" aria-label="${escapeHTML(social.label)}">
      ${icons[social.id] || ''}<span>${escapeHTML(social.label)}</span>
    </${tag}>`;
  }).join('');
})();
