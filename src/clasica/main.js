import './style.css';
import {
  BRAND,
  BRIEF_COPY,
  CONTACT_CITIES,
  CONTACT_NEEDS,
  FAQ_ITEMS,
  buildWhatsAppBriefUrl,
} from '../data/sandosData.js';
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  ECOSYSTEM_CARDS,
  HERO_BG_ROW_BOTTOM,
  HERO_BG_ROW_TOP,
  HERO_REELS,
  MISSION_DATA,
  PROCESS_STEPS,
  QUOTE_MID,
  QUOTE_TOP,
  RK_NAV,
  SHOWCASE_REELS,
  SOCIAL_ICONS,
  TESTIMONIALS,
} from './data.js';

const ICONS = {
  verified: `<svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.3L4.9 8.7L9.6 3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronDown: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 7.5L10 12L14.5 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronLeft: `<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12.5 5.5L8 10L12.5 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronRight: `<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 5.5L12 10L7.5 14.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  heart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  comment: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>`,
  share: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 12l-7-7v4C7 10 4 15 3 20c2.5-3.5 6-5.1 11-5.1V19l7-7z"/></svg>`,
  trendUp: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 12.5L10 7.5L15 12.5M5 17L10 12L15 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  folder: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`,
  checkDouble: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  checkLarge: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>`,
  video: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M16 10l5-3v10l-5-3v-4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  inbox: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="2"/><path d="M3 13h5l2 2h4l2-2h5" stroke="currentColor" stroke-width="2"/></svg>`,
  user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M5 20c1.4-3.4 4.2-5 7-5s5.6 1.6 7 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  music: `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3v10.55A4 4 0 1014 17V7h4V3h-6z"/></svg>`,
};

function renderReelSlideOverlay(reel) {
  return `
    <div class="rk-iphone-scrim" aria-hidden="true"></div>
    <div class="rk-iphone-rail">
      <div class="rk-rail-avatar">
        <img src="${reel.avatar || '/assets/ig/avatar.jpg'}" alt="${reel.client}" />
      </div>
      <div class="rk-rail-stat">
        ${ICONS.heart}
        <span>${reel.likes}</span>
      </div>
      <div class="rk-rail-stat">
        ${ICONS.comment}
        <span>${reel.comments}</span>
      </div>
      <div class="rk-rail-stat">
        ${ICONS.share}
        <span>${reel.shares}</span>
      </div>
    </div>
    <div class="rk-iphone-bottom">
      <div class="rk-reel-client-pill">${reel.client}</div>
      <p class="rk-reel-handle">${reel.handle}</p>
      <p class="rk-reel-caption">${reel.caption}</p>
      <div class="rk-reel-audio">
        ${ICONS.music}
        <span>${reel.audio}</span>
      </div>
    </div>
  `;
}

function renderHeroPhoneMockup(reels) {
  // Clone last before index 0 and first after last for seamless infinite vertical Instagram swipe
  const slides = [
    { reel: reels[reels.length - 1], realIdx: reels.length - 1, clone: true },
    ...reels.map((reel, realIdx) => ({ reel, realIdx, clone: false })),
    { reel: reels[0], realIdx: 0, clone: true },
  ];

  return `
    <div class="rk-iphone rk-iphone--hero" data-phone-id="hero-phone">
      <div class="rk-iphone-screen rk-iphone-screen--swipe" id="hero-phone-screen">
        <div class="rk-iphone-island" aria-hidden="true"></div>
        <div class="rk-iphone-top">
          <span>Siguiendo</span>
          <span>|</span>
          <strong>Para vos</strong>
        </div>

        <div class="rk-reels-viewport">
          <div class="rk-reels-vtrack" id="hero-reels-track">
            ${slides
              .map(
                ({ reel, realIdx, clone }, slotIdx) => `
              <div
                class="rk-reel-vslide"
                data-slot="${slotIdx}"
                data-real-idx="${realIdx}"
                ${clone ? 'aria-hidden="true"' : ''}
              >
                <video
                  class="rk-reel-video"
                  src="${reel.video}"
                  poster="${reel.image}"
                  muted
                  loop
                  playsinline
                  preload="${slotIdx === 1 || slotIdx === 2 ? 'auto' : 'metadata'}"
                ></video>
                ${renderReelSlideOverlay(reel)}
              </div>
            `,
              )
              .join('')}
          </div>
        </div>

        <div class="rk-iphone-tabbar" aria-hidden="true">
          ${ICONS.home}
          ${ICONS.search}
          <span class="rk-tab-plus">+</span>
          ${ICONS.inbox}
          ${ICONS.user}
        </div>
      </div>
    </div>
  `;
}

function renderShowcaseHollowPhone(reel) {
  return `
    <div class="rk-iphone rk-iphone--hollow" data-phone-id="sc-phone" aria-hidden="true">
      <div class="rk-iphone-screen rk-iphone-screen--hollow">
        <div class="rk-iphone-island"></div>
        <div class="rk-iphone-scrim rk-iphone-scrim--hollow"></div>
        <div class="rk-iphone-top">
          <span>Siguiendo</span>
          <span>|</span>
          <strong>Para vos</strong>
        </div>
        <div class="rk-iphone-rail" id="sc-phone-hud-rail">
          <div class="rk-rail-avatar">
            <img id="sc-phone-avatar" src="${reel.avatar || '/assets/ig/avatar.jpg'}" alt="${reel.client}" />
          </div>
          <div class="rk-rail-stat">
            ${ICONS.heart}
            <span id="sc-phone-likes">${reel.likes}</span>
          </div>
          <div class="rk-rail-stat">
            ${ICONS.comment}
            <span id="sc-phone-comments">${reel.comments}</span>
          </div>
          <div class="rk-rail-stat">
            ${ICONS.share}
            <span id="sc-phone-shares">${reel.shares}</span>
          </div>
        </div>
        <div class="rk-iphone-bottom" id="sc-phone-hud-bottom">
          <div class="rk-reel-client-pill" id="sc-phone-client">${reel.client}</div>
          <p class="rk-reel-handle" id="sc-phone-handle">${reel.handle}</p>
          <p class="rk-reel-caption" id="sc-phone-caption">${reel.caption}</p>
          <div class="rk-reel-audio">
            ${ICONS.music}
            <span id="sc-phone-audio">${reel.audio}</span>
          </div>
        </div>
        <div class="rk-iphone-tabbar">
          ${ICONS.home}
          ${ICONS.search}
          <span class="rk-tab-plus">+</span>
          ${ICONS.inbox}
          ${ICONS.user}
        </div>
      </div>
    </div>
  `;
}

function renderBgThumbRow(items, direction) {
  const doubled = [...items, ...items];
  return `
    <div class="rk-bg-track rk-bg-track--${direction}" aria-hidden="true">
      ${doubled
        .map(
          (item) => `
        <div class="rk-bg-thumb">
          <img src="${item.image}" alt="" loading="lazy" />
        </div>
      `,
        )
        .join('')}
    </div>
  `;
}

function renderProcessCard(step, index) {
  const num = index + 1;
  let visualHtml = '';
  let iconSvg = ICONS.phone;

  if (step.type === 'discovery') {
    iconSvg = ICONS.phone;
    visualHtml = `
      <div class="rk-proc-photo-frame">
        <img class="rk-proc-photo" src="${step.image}" alt="Equipo Sandos en reunión de diagnóstico" loading="lazy" />
        <div class="rk-call-badge rk-call-badge--tl" title="Google Meet">
          <img src="${SOCIAL_ICONS.meet}" alt="Google Meet" />
        </div>
        <div class="rk-call-badge rk-call-badge--br" title="Zoom">
          <img src="${SOCIAL_ICONS.zoom}" alt="Zoom" />
        </div>
      </div>
    `;
  } else if (step.type === 'footage') {
    iconSvg = ICONS.folder;
    visualHtml = `
      <div class="rk-folder-stage" aria-hidden="true">
        <div class="rk-folder-back"></div>
        <div class="rk-folder-icons">
          <div class="rk-folder-icon rk-folder-icon--ig">
            <img src="${SOCIAL_ICONS.instagram}" alt="" />
          </div>
          <div class="rk-folder-icon rk-folder-icon--tt">
            <img src="${SOCIAL_ICONS.tiktok}" alt="" />
          </div>
          <div class="rk-folder-icon rk-folder-icon--yt">
            <img src="${SOCIAL_ICONS.youtube}" alt="" />
          </div>
        </div>
        <div class="rk-folder-front"></div>
      </div>
    `;
  } else if (step.type === 'shorts') {
    iconSvg = ICONS.play;
    visualHtml = `
      <div class="rk-fan-stage" aria-hidden="true">
        <div class="rk-mini-phone rk-mini-phone--1">
          <img src="${step.phones[0]}" alt="" loading="lazy" />
        </div>
        <div class="rk-mini-phone rk-mini-phone--2">
          <img src="${step.phones[1]}" alt="" loading="lazy" />
        </div>
        <div class="rk-mini-phone rk-mini-phone--3">
          <img src="${step.phones[2]}" alt="" loading="lazy" />
        </div>
        <span class="rk-mini-chip rk-mini-chip--l">Reels 9:16</span>
        <span class="rk-mini-chip rk-mini-chip--r">Estudio 4K</span>
      </div>
    `;
  } else {
    iconSvg = ICONS.checkDouble;
    visualHtml = `
      <div class="rk-approve-stage" aria-hidden="true">
        <div class="rk-approve-seal">${ICONS.checkLarge}</div>
        <div class="rk-approve-pills">
          <span class="rk-approve-pill">Meta Ads</span>
          <span class="rk-approve-pill">Google Ads</span>
        </div>
      </div>
    `;
  }

  return `
    <article class="rk-proc-card rk-proc-card--${num} rk-reveal">
      <div class="rk-proc-visual">${visualHtml}</div>
      <div class="rk-proc-foot">
        <div class="rk-proc-title-row">
          <span class="rk-proc-icon">${iconSvg}</span>
          <h3 class="rk-proc-title">${step.title}</h3>
        </div>
        <p class="rk-proc-sub">${step.subtitle}</p>
      </div>
    </article>
  `;
}

function renderQuoteBand(quote) {
  return `
    <section class="rk-quote-band rk-reveal">
      <div class="rk-container">
        <div class="rk-quote-brand">${quote.brand}</div>
        <blockquote class="rk-quote-text">${quote.quote}</blockquote>
        <div class="rk-author-pill">
          <img src="${quote.avatar}" alt="${quote.author}" loading="lazy" />
          <div>
            <div class="rk-author-name">
              <span>${quote.author}</span>
              <span class="rk-verified" title="Cliente verificado">${ICONS.verified}</span>
            </div>
            <div class="rk-author-role">${quote.role}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderApp() {
  const logosDoubled = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];
  const initialShowcaseIdx = 2;
  const initialShowcaseReel = SHOWCASE_REELS[initialShowcaseIdx];

  return `
    <!-- STICKY HEADER -->
    <header class="rk-header">
      <div class="rk-header-inner">
        <a href="#inicio" class="rk-brand" aria-label="Sandos Agency Inicio">
          <span class="rk-brand-mark">
            <img src="${BRAND.logoS2Magenta}" alt="S2" />
          </span>
          <span class="rk-brand-name">Sandos</span>
        </a>

        <nav class="rk-nav" aria-label="Navegación principal">
          ${RK_NAV.map((item) => `<a href="${item.href}">${item.label}</a>`).join('')}
        </nav>

        <div class="rk-header-actions">
          <a href="#contacto" class="rk-btn-primary rk-btn-sm rk-header-cta-desktop">Agendar llamada</a>
          <button
            type="button"
            class="rk-burger"
            id="rk-burger"
            aria-label="Abrir menú"
            aria-expanded="false"
            aria-controls="rk-mobile-drawer"
          >
            ${ICONS.menu}
          </button>
        </div>
      </div>
    </header>

    <div class="rk-mobile-drawer" id="rk-mobile-drawer" aria-hidden="true">
      ${RK_NAV.map((item) => `<a class="rk-drawer-link" href="${item.href}">${item.label}</a>`).join('')}
      <a href="#contacto" class="rk-btn-primary" style="margin-top: 8px">Agendar llamada</a>
    </div>

    <main id="inicio">
      <!-- 1. HERO + IPHONE REELS STAGE + CLIENT MARQUEE -->
      <section class="rk-hero">
        <div class="rk-hero-copy">
          <div class="rk-status-pill">
            <span class="rk-status-badge">NQN + BUE</span>
            <span>Agenda abierta · Cupos disponibles</span>
          </div>

          <h1 class="rk-hero-title">
            Convertí tu <span class="rk-serif">Contenido</span><br />
            <span class="rk-serif">Orgánico</span>
            <span class="rk-inline-socials" aria-label="Instagram, TikTok y YouTube">
              <span class="rk-social-orb rk-social-orb--ig">
                <img src="${SOCIAL_ICONS.instagram}" alt="Instagram" />
              </span>
              <span class="rk-social-orb rk-social-orb--tt">
                <img src="${SOCIAL_ICONS.tiktok}" alt="TikTok" />
              </span>
              <span class="rk-social-orb rk-social-orb--yt">
                <img src="${SOCIAL_ICONS.youtube}" alt="YouTube" />
              </span>
            </span>
            en tu mejor<br />
            canal de <span class="rk-serif">Ventas</span>
          </h1>

          <p class="rk-hero-sub">
            Creamos la estrategia, producimos el contenido y hacemos que tu marca se vea. Reels,
            estudio propio, redes sociales y publicidad digital de punta a punta.
          </p>

          <div class="rk-hero-cta">
            <a href="#contacto" class="rk-btn-primary">Hablemos sobre tu marca</a>
          </div>
        </div>

        <div class="rk-hero-stage" id="hero-reel-stage">
          <div class="rk-hero-bg-rows">
            ${renderBgThumbRow(HERO_BG_ROW_TOP, 'left')}
            ${renderBgThumbRow(HERO_BG_ROW_BOTTOM, 'right')}
          </div>

          <div class="rk-phone-wrap">
            ${renderHeroPhoneMockup(HERO_REELS)}
            <div class="rk-phone-controls" aria-label="Cambiar reel de muestra">
              <button type="button" class="rk-phone-arrow" id="hero-prev" aria-label="Reel anterior">
                ${ICONS.chevronLeft}
              </button>
              <div class="rk-phone-dots" id="hero-dots">
                ${HERO_REELS.map(
                  (r, i) => `
                  <button
                    type="button"
                    class="rk-phone-dot ${i === 0 ? 'is-active' : ''}"
                    data-hero-dot="${i}"
                    aria-label="Ver ${r.client}"
                  ></button>
                `,
                ).join('')}
              </div>
              <button type="button" class="rk-phone-arrow" id="hero-next" aria-label="Siguiente reel">
                ${ICONS.chevronRight}
              </button>
            </div>
          </div>
        </div>

        <div class="rk-logos">
          <p class="rk-logos-label">
            Marcas, empresas y proyectos que impulsamos en Neuquén y Buenos Aires
          </p>
          <div class="rk-logos-marquee">
            <div class="rk-logos-track">
              ${logosDoubled
                .map(
                  (logo) => `
                <div class="rk-logo-word">
                  <span class="rk-logo-main rk-logo-main--${logo.style}">${logo.name}</span>
                  <span class="rk-logo-sub">${logo.sub}</span>
                </div>
              `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 2. OUR MISSION — 3-COLUMN BENTO -->
      <section class="rk-section" id="mision">
        <div class="rk-container">
          <div class="rk-section-head rk-reveal">
            <span class="rk-eyebrow-pill">${MISSION_DATA.eyebrow}</span>
            <h2 class="rk-h2">
              Ayudamos a las <span class="rk-serif">marcas a crecer</span> con<br />
              estrategia, no <span class="rk-serif">solo tendencias.</span>
            </h2>
          </div>

          <div class="rk-mission-grid">
            <article class="rk-mission-dark rk-reveal">
              <div>
                <span class="rk-mission-dark-eyebrow">${MISSION_DATA.eyebrow}</span>
                <h3>${MISSION_DATA.darkTitle}</h3>
                <p>${MISSION_DATA.darkBody}</p>
              </div>
              <div class="rk-signature-wrap">
                <div class="rk-signature">${MISSION_DATA.signature}</div>
                <div class="rk-signature-role">${MISSION_DATA.signatureRole}</div>
              </div>
            </article>

            <div class="rk-mission-photo rk-reveal">
              <img src="${MISSION_DATA.portrait}" alt="${MISSION_DATA.portraitAlt}" loading="lazy" />
              <div class="rk-mission-aura" aria-hidden="true"></div>
              <div class="rk-mission-badge" title="Sandos Agency">
                <img src="${BRAND.logoS2Magenta}" alt="Sandos S2" />
              </div>
            </div>

            <div class="rk-mission-right rk-reveal">
              <article class="rk-orbital-card">
                <div>
                  <h3>${MISSION_DATA.topCardTitle}</h3>
                  <p>${MISSION_DATA.topCardBody}</p>
                </div>
                <div class="rk-orbital-stage" aria-hidden="true">
                  <svg class="rk-orbital-svg" viewBox="0 0 360 180" fill="none">
                    <path
                      d="M 28 175 A 152 135 0 0 1 332 175"
                      stroke="rgba(219, 60, 138, 0.32)"
                      stroke-width="1.5"
                    />
                  </svg>
                  <div class="rk-orbit-node rk-orbit-node--ig">
                    <img src="${SOCIAL_ICONS.instagram}" alt="" />
                  </div>
                  <div class="rk-orbit-node rk-orbit-node--yt">
                    <img src="${SOCIAL_ICONS.youtube}" alt="" />
                  </div>
                  <div class="rk-orbit-node rk-orbit-node--tt">
                    <img src="${SOCIAL_ICONS.tiktok}" alt="" />
                  </div>
                </div>
              </article>

              <div class="rk-mission-kpis">
                ${MISSION_DATA.kpis
                  .map(
                    (kpi) => `
                  <article class="rk-kpi-card">
                    <div class="rk-kpi-top">
                      <span class="rk-kpi-val">${kpi.value}${kpi.suffix}</span>
                      ${
                        kpi.icon === 'star'
                          ? `<span class="rk-kpi-star" aria-hidden="true">★</span>`
                          : `<span class="rk-kpi-trend" aria-hidden="true">${ICONS.trendUp}</span>`
                      }
                    </div>
                    <div class="rk-kpi-label">${kpi.label}</div>
                  </article>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. FEATURED CLIENT QUOTE #1 -->
      ${renderQuoteBand(QUOTE_TOP)}

      <!-- 4. CASE STUDIES -->
      <section class="rk-section" id="casos">
        <div class="rk-container">
          <div class="rk-cases-header rk-reveal">
            <div>
              <span class="rk-eyebrow-pill">Casos de Éxito</span>
              <h2 class="rk-h2">Historias de <span class="rk-serif">Éxito</span> Real</h2>
            </div>
            <p>
              Así transformamos la comunicación de marcas, empresas y profesionales en contenido
              real que genera posicionamiento y consultas.
            </p>
          </div>

          <div class="rk-cases-shell">
            ${CASE_STUDIES.map(
              (cs) => `
              <article class="rk-case-row ${cs.layout === 'photo-left' ? 'rk-case-row--reverse' : ''} rk-reveal">
                <div class="rk-case-body">
                  <div class="rk-case-badge">
                    <span class="rk-case-brand-serif">${cs.brandWordmark}</span>
                    <img src="${cs.avatar}" alt="${cs.author}" loading="lazy" />
                    <div>
                      <div class="rk-author-name">
                        <span>${cs.author}</span>
                        <span class="rk-verified">${ICONS.verified}</span>
                      </div>
                      <div class="rk-author-role">${cs.role}</div>
                    </div>
                  </div>

                  <h3 class="rk-case-title">${cs.title}</h3>
                  <p class="rk-case-desc">${cs.description}</p>

                  <div class="rk-case-metrics">
                    ${cs.metrics
                      .map(
                        (m) => `
                      <div class="rk-metric-tile">
                        <div class="rk-metric-val">${m.value}</div>
                        <div class="rk-metric-lbl">${m.label}</div>
                        <div class="rk-metric-sub">${m.sub}</div>
                      </div>
                    `,
                      )
                      .join('')}
                  </div>
                </div>

                <div class="rk-case-media">
                  <img src="${cs.image}" alt="${cs.imageAlt}" loading="lazy" />
                  <span class="rk-case-media-word">${cs.overlayWord}</span>
                </div>
              </article>
            `,
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 5. MID-PAGE CTA + 5-CARD PHONE REELS CAROUSEL -->
      <section class="rk-showcase" id="showcase">
        <div class="rk-container rk-reveal">
          <div class="rk-status-pill">
            <span class="rk-status-badge">Producción In-House</span>
            <span>Neuquén + Buenos Aires</span>
          </div>

          <h2 class="rk-h2">
            ¿<span class="rk-serif">Listo</span> para ver estos resultados<br />
            en tu <span class="rk-serif">marca</span>?
          </h2>

          <p class="rk-section-sub">
            Combinamos estrategia, rodaje, edición y gestión continua para que vos te enfoques en
            hacer crecer tu negocio.
          </p>

          <div class="rk-hero-cta">
            <a href="#contacto" class="rk-btn-primary">Agendar llamada estratégica</a>
          </div>
        </div>

        <div class="rk-showcase-stage rk-reveal" id="showcase-stage">
          <div class="rk-sc-deck">
            <!-- Layer 1: Continuous horizontal card track that slides directly into the phone screen -->
            <div class="rk-sc-viewport" id="sc-viewport">
              <div class="rk-sc-track" id="sc-track">
                ${[0, 1, 2]
                  .flatMap((copyIdx) =>
                    SHOWCASE_REELS.map((reel, reelIdx) => {
                      const slotIdx = copyIdx * SHOWCASE_REELS.length + reelIdx;
                      return `
                        <button
                          type="button"
                          class="rk-sc-card"
                          data-sc-slot="${slotIdx}"
                          data-reel-idx="${reelIdx}"
                          aria-label="Ver ${reel.client} en el mockup"
                        >
                          <img class="rk-sc-poster" src="${reel.image}" alt="${reel.client}" loading="lazy" />
                          <video
                            class="rk-sc-video"
                            src="${reel.video}"
                            poster="${reel.image}"
                            muted
                            loop
                            playsinline
                            preload="none"
                          ></video>
                          <span class="rk-side-card-tag">${reel.client}</span>
                        </button>
                      `;
                    }),
                  )
                  .join('')}
              </div>
            </div>

            <!-- Layer 2 & 3: Fixed hollow iPhone bezel + gliding floating metric cards -->
            <div
              class="rk-sc-phone-anchor"
              id="sc-phone-anchor"
              data-chip-pose="${initialShowcaseReel.chipPose ?? 0}"
            >
              ${renderShowcaseHollowPhone(initialShowcaseReel)}

              <div class="rk-float-chip rk-float-chip--a" id="sc-chip-a">
                <div class="rk-float-chip-val" id="sc-badge-top-val">${initialShowcaseReel.badgeTop.value}</div>
                <div class="rk-float-chip-lbl" id="sc-badge-top-lbl">${initialShowcaseReel.badgeTop.label}</div>
              </div>

              <div class="rk-float-chip rk-float-chip--b" id="sc-chip-b">
                <div class="rk-float-chip-val" id="sc-badge-bot-val">${initialShowcaseReel.badgeBottom.value}</div>
                <div class="rk-float-chip-lbl" id="sc-badge-bot-lbl">${initialShowcaseReel.badgeBottom.label}</div>
              </div>
            </div>
          </div>

          <div class="rk-phone-controls" style="margin-top: 22px" aria-label="Controles del carrusel de proyectos">
            <button type="button" class="rk-phone-arrow" id="sc-prev" aria-label="Proyecto anterior">
              ${ICONS.chevronLeft}
            </button>
            <div class="rk-phone-dots" id="sc-dots">
              ${SHOWCASE_REELS.map(
                (r, i) => `
                <button
                  type="button"
                  class="rk-phone-dot ${i === initialShowcaseIdx ? 'is-active' : ''}"
                  data-sc-dot="${i}"
                  aria-label="Ver ${r.client}"
                ></button>
              `,
              ).join('')}
            </div>
            <button type="button" class="rk-phone-arrow" id="sc-next" aria-label="Siguiente proyecto">
              ${ICONS.chevronRight}
            </button>
          </div>
        </div>
      </section>

      <!-- 6. FEATURED CLIENT QUOTE #2 -->
      ${renderQuoteBand(QUOTE_MID)}

      <!-- 7. WORK PROCESS — 5-COLUMN VERTICAL TIMELINE -->
      <section class="rk-section" id="proceso">
        <div class="rk-container">
          <div class="rk-section-head rk-reveal">
            <span class="rk-eyebrow-pill">Nuestro Proceso</span>
            <h2 class="rk-h2">
              Cómo trabaja Sandos<br />
              Sistema <span class="rk-serif">Simple</span> de punta a punta
            </h2>
          </div>

          <div class="rk-process-board">
            <div class="rk-process-grid-lines" aria-hidden="true">
              <div class="rk-process-col-line"><span class="rk-process-week">Paso 01</span></div>
              <div class="rk-process-col-line"><span class="rk-process-week">Paso 02</span></div>
              <div class="rk-process-col-line"><span class="rk-process-week">Paso 03</span></div>
              <div class="rk-process-col-line"><span class="rk-process-week">Paso 04</span></div>
              <div class="rk-process-col-line"><span class="rk-process-week">Escala</span></div>
            </div>

            <div class="rk-process-cards">
              ${PROCESS_STEPS.map((step, i) => renderProcessCard(step, i)).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 8. TESTIMONIALS — REAL SANDOS CLIENT QUOTES -->
      <section class="rk-section" id="testimonios">
        <div class="rk-container">
          <div class="rk-section-head rk-reveal">
            <span class="rk-eyebrow-pill">Testimonios</span>
            <h2 class="rk-h2">
              Historias <span class="rk-serif">Reales,</span><br />
              Resultados <span class="rk-serif">Reales</span>
            </h2>
            <p class="rk-section-sub">
              Mensajes reales de marcas, empresas y profesionales que confían en Sandos para su
              estrategia, producción audiovisual y crecimiento digital.
            </p>
          </div>

          <div class="rk-testi-grid">
            ${TESTIMONIALS.map(
              (t) => `
              <article class="rk-testi-card rk-reveal">
                <div>
                  <div class="rk-stars" aria-label="5 de 5 estrellas">★★★★★</div>
                  <p class="rk-testi-quote">${t.quote}</p>
                </div>
                <div class="rk-testi-foot">
                  <div class="rk-testi-person">
                    <img src="${t.avatar}" alt="${t.name}" loading="lazy" />
                    <div>
                      <div class="rk-testi-name">${t.name}</div>
                      <div class="rk-testi-role">${t.role}</div>
                    </div>
                  </div>
                  <img class="rk-testi-mark" src="${BRAND.logoS2Magenta}" alt="" aria-hidden="true" />
                </div>
              </article>
            `,
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 9. SERVICES ECOSYSTEM (RANKUP 3-CARD EDITORIAL SHOWCASE) -->
      <section class="rk-section" id="servicios">
        <div class="rk-container">
          <div class="rk-eco-head rk-reveal">
            <div>
              <span class="rk-eyebrow-pill">Servicios Integrales</span>
              <h2 class="rk-h2">Todo nuestro <span class="rk-serif">Ecosistema</span></h2>
            </div>
            <a href="#contacto" class="rk-btn-primary rk-btn-sm">Consultar por mi marca</a>
          </div>

          <div class="rk-eco-grid">
            ${ECOSYSTEM_CARDS.map(
              (card) => `
              <article class="rk-eco-card rk-reveal">
                <div class="rk-eco-img">
                  <img src="${card.image}" alt="${card.alt}" loading="lazy" />
                </div>
                <div class="rk-eco-body">
                  <div class="rk-eco-meta">
                    <span>${card.meta}</span>
                    <span class="rk-eco-dot" aria-hidden="true"></span>
                    <span>${card.tag}</span>
                  </div>
                  <h3>${card.title}</h3>
                  <p>${card.desc}</p>
                </div>
              </article>
            `,
            ).join('')}
          </div>

          <div class="rk-sectors-bar rk-reveal">
            <span class="rk-sectors-label">Sectores con los que trabajamos:</span>
            <div class="rk-sectors-pills">
              ${BRIEF_COPY.sectors.map((s) => `<span class="rk-sector-pill">${s}</span>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 10. FAQ — SPLIT 2-COLUMN -->
      <section class="rk-section" id="faq">
        <div class="rk-container">
          <div class="rk-faq-grid">
            <div class="rk-faq-sticky rk-reveal">
              <span class="rk-eyebrow-pill">FAQ</span>
              <h2 class="rk-h2">
                Todo lo que<br />
                necesitás <span class="rk-serif">Saber</span>
              </h2>
              <p>
                Te ayudamos a ordenar tu comunicación, producir contenido profesional y sostener un
                sistema que genere resultados reales.
              </p>
            </div>

            <div class="rk-faq-list" id="rk-faq-list">
              ${FAQ_ITEMS.map(
                (item, idx) => `
                <article class="rk-faq-item ${idx === 0 ? 'is-open' : ''} rk-reveal">
                  <button
                    type="button"
                    class="rk-faq-btn"
                    aria-expanded="${idx === 0 ? 'true' : 'false'}"
                    aria-controls="rk-faq-panel-${idx}"
                  >
                    <span class="rk-faq-q">${item.q}</span>
                    <span class="rk-faq-chevron">${ICONS.chevronDown}</span>
                  </button>
                  <div class="rk-faq-panel" id="rk-faq-panel-${idx}">
                    <div class="rk-faq-panel-inner">
                      <div class="rk-faq-answer">${item.a}</div>
                    </div>
                  </div>
                </article>
              `,
              ).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 11. FINAL CONTACT / BRIEF SECTION -->
      <section class="rk-contact-section" id="contacto">
        <div class="rk-container">
          <div class="rk-reveal">
            <div class="rk-status-pill">
              <span class="rk-status-badge">NQN + BUE</span>
              <span>Respuesta directa por WhatsApp</span>
            </div>
            <h2 class="rk-h2">
              ¿Listo para escalar<br />
              tu <span class="rk-serif">Crecimiento</span>?
            </h2>
            <p class="rk-section-sub">
              Tu marca ya tiene algo para contar. Contanos sobre tu proyecto y armemos una
              estrategia clara con producción real.
            </p>
          </div>

          <div class="rk-contact-frame rk-reveal">
            <div class="rk-contact-card">
              <aside class="rk-contact-side">
                <div>
                  <div class="rk-contact-logo">
                    <img src="${BRAND.logoS2White}" alt="Sandos S2" />
                  </div>
                  <h3>Llamada de Diagnóstico</h3>
                  <p>
                    Completá este brief en 1 minuto y lo recibimos directo en nuestro WhatsApp para
                    coordinar una charla enfocada en tu marca.
                  </p>

                  <div class="rk-contact-meta">
                    <div class="rk-meta-row">
                      <span class="rk-meta-dot">${ICONS.clock}</span>
                      <span>20 min · Sin cargo</span>
                    </div>
                    <div class="rk-meta-row">
                      <span class="rk-meta-dot">${ICONS.video}</span>
                      <span>Google Meet / Zoom o Estudio Sandos</span>
                    </div>
                    <div class="rk-meta-row">
                      <span class="rk-meta-dot">${ICONS.pin}</span>
                      <span>Neuquén + Buenos Aires</span>
                    </div>
                  </div>
                </div>

                <div class="rk-contact-quick">
                  <a
                    href="${BRAND.whatsappUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rk-btn-ghost"
                  >
                    Escribir directo por WhatsApp ↗
                  </a>
                  <a
                    href="${BRAND.instagramUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="rk-btn-ghost"
                  >
                    Ver Instagram ${BRAND.handle} ↗
                  </a>
                </div>
              </aside>

              <div class="rk-contact-form-wrap">
                <form id="rk-brief-form" novalidate>
                  <div class="rk-form-grid">
                    <div class="rk-field">
                      <label for="rk-name">Tu nombre *</label>
                      <input
                        class="rk-input"
                        id="rk-name"
                        name="fullName"
                        type="text"
                        placeholder="Ej. Martín Gómez"
                        required
                      />
                    </div>
                    <div class="rk-field">
                      <label for="rk-brand">Marca o empresa *</label>
                      <input
                        class="rk-input"
                        id="rk-brand"
                        name="brand"
                        type="text"
                        placeholder="Ej. Solvento / Estudio..."
                        required
                      />
                    </div>
                    <div class="rk-field">
                      <label for="rk-handle">Instagram o web</label>
                      <input
                        class="rk-input"
                        id="rk-handle"
                        name="handleOrWeb"
                        type="text"
                        placeholder="@tumarca o tumarca.com"
                      />
                    </div>
                    <div class="rk-field">
                      <label for="rk-whatsapp">WhatsApp</label>
                      <input
                        class="rk-input"
                        id="rk-whatsapp"
                        name="whatsapp"
                        type="tel"
                        placeholder="+54 9 299 ..."
                      />
                    </div>

                    <div class="rk-field rk-field--full">
                      <label>¿Desde dónde nos escribís?</label>
                      <div class="rk-chip-group" id="rk-city-chips" role="radiogroup" aria-label="Ciudad">
                        ${CONTACT_CITIES.map(
                          (city, i) => `
                          <button
                            type="button"
                            class="rk-choice-chip ${i === 0 ? 'is-selected' : ''}"
                            data-city="${city}"
                            aria-pressed="${i === 0 ? 'true' : 'false'}"
                          >
                            ${city}
                          </button>
                        `,
                        ).join('')}
                      </div>
                    </div>

                    <div class="rk-field rk-field--full">
                      <label>¿Qué necesitás potenciar?</label>
                      <div class="rk-chip-group" id="rk-need-chips" aria-label="Servicios de interés">
                        ${CONTACT_NEEDS.map(
                          (need, i) => `
                          <button
                            type="button"
                            class="rk-choice-chip ${i < 2 ? 'is-selected' : ''}"
                            data-need="${need}"
                            aria-pressed="${i < 2 ? 'true' : 'false'}"
                          >
                            ${need}
                          </button>
                        `,
                        ).join('')}
                      </div>
                    </div>
                  </div>

                  <div class="rk-form-footer">
                    <span class="rk-form-note">Se abrirá WhatsApp con tu brief listo para enviar.</span>
                    <button type="submit" class="rk-btn-primary">Enviar brief por WhatsApp →</button>
                  </div>

                  <div class="rk-form-feedback" id="rk-form-feedback" role="status" aria-live="polite"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 12. FOOTER -->
    <div class="rk-footer-wrap">
      <footer class="rk-footer">
        <div class="rk-footer-top">
          <div>
            <div class="rk-footer-squircle">
              <img src="${BRAND.logoS2Magenta}" alt="Sandos S2" />
            </div>
            <p class="rk-footer-desc">
              Agencia creativa de marketing, contenido y producción audiovisual en Neuquén y Buenos
              Aires.
            </p>
            <a href="#contacto" class="rk-btn-primary rk-btn-sm">Agendar llamada estratégica</a>
          </div>

          <div class="rk-footer-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#mision">Nuestra Misión</a></li>
              <li><a href="#casos">Casos de Éxito</a></li>
              <li><a href="#proceso">Proceso</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#faq">Preguntas Frecuentes</a></li>
            </ul>
          </div>

          <div class="rk-footer-col">
            <h4>Contacto & Redes</h4>
            <ul>
              <li>
                <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a>
              </li>
              <li>
                <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </li>
              <li><a href="#contacto">Estudio Sandos</a></li>
            </ul>
          </div>

          <div class="rk-footer-col">
            <h4>Versiones</h4>
            <ul>
              <li><a href="/clasica.html">Versión Clásica</a></li>
              <li><a href="/nueva.html">Versión Oscura</a></li>
              <li><a href="/">Portada Sandos</a></li>
            </ul>
          </div>
        </div>

        <div class="rk-footer-bar">
          <span>© 2026 Sandos Agency. Todos los derechos reservados.</span>
          <span>Neuquén + Buenos Aires · Desde 2019</span>
        </div>

        <div class="rk-footer-watermark" aria-hidden="true">SANDOS</div>
      </footer>
    </div>
  `;
}

function updateShowcaseHud(reel) {
  const avatar = document.getElementById('sc-phone-avatar');
  const likes = document.getElementById('sc-phone-likes');
  const comments = document.getElementById('sc-phone-comments');
  const shares = document.getElementById('sc-phone-shares');
  const client = document.getElementById('sc-phone-client');
  const handle = document.getElementById('sc-phone-handle');
  const caption = document.getElementById('sc-phone-caption');
  const audio = document.getElementById('sc-phone-audio');
  const hudBottom = document.getElementById('sc-phone-hud-bottom');

  if (hudBottom) {
    hudBottom.classList.remove('is-swapping');
    void hudBottom.offsetWidth;
    hudBottom.classList.add('is-swapping');
  }

  if (avatar && reel.avatar) avatar.src = reel.avatar;
  if (likes) likes.textContent = reel.likes;
  if (comments) comments.textContent = reel.comments;
  if (shares) shares.textContent = reel.shares;
  if (client) client.textContent = reel.client;
  if (handle) handle.textContent = reel.handle;
  if (caption) caption.textContent = reel.caption;
  if (audio) audio.textContent = reel.audio;
}

function initHeroPhone() {
  const track = document.getElementById('hero-reels-track');
  const screen = document.getElementById('hero-phone-screen');
  const stage = document.getElementById('hero-reel-stage');
  if (!track || !screen) return;

  const total = HERO_REELS.length;
  const slides = Array.from(track.querySelectorAll('.rk-reel-vslide'));
  const dots = Array.from(document.querySelectorAll('[data-hero-dot]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Slots: 0 = clone(last), 1..total = real slides, total+1 = clone(first)
  let slot = 1;
  let timer = null;
  let inView = true;
  let dragging = false;
  let dragStartY = 0;
  let dragDeltaY = 0;

  function realIndexFromSlot(s) {
    if (s <= 0) return total - 1;
    if (s >= total + 1) return 0;
    return s - 1;
  }

  function applyTrackPosition(animate, extraPx = 0) {
    track.style.transition = animate && !reducedMotion
      ? 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    const basePct = -(slot * 100);
    track.style.transform = extraPx
      ? `translate3d(0, calc(${basePct}% + ${extraPx}px), 0)`
      : `translate3d(0, ${basePct}%, 0)`;
  }

  function syncVideos() {
    const activeReal = realIndexFromSlot(slot);
    const nextReal = (activeReal + 1) % total;

    slides.forEach((slideEl, i) => {
      const video = slideEl.querySelector('video');
      if (!video) return;
      const isCurrent = i === slot;
      const isNext = Number(slideEl.dataset.realIdx) === nextReal;

      if (isCurrent && inView) {
        if (video.preload === 'none') video.preload = 'auto';
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        if (!video.paused) video.pause();
        if (isNext && video.preload !== 'auto') video.preload = 'auto';
      }
    });

    dots.forEach((d, i) => d.classList.toggle('is-active', i === activeReal));
  }

  function normalizeBoundaryIfNeeded() {
    if (slot === total + 1) {
      slot = 1;
      applyTrackPosition(false);
      void track.offsetHeight;
    } else if (slot === 0) {
      slot = total;
      applyTrackPosition(false);
      void track.offsetHeight;
    }
  }

  function stepBy(delta) {
    normalizeBoundaryIfNeeded();
    slot += delta;
    if (slot > total + 1) slot = total + 1;
    if (slot < 0) slot = 0;
    applyTrackPosition(true);
    syncVideos();
  }

  function goToReal(targetReal) {
    normalizeBoundaryIfNeeded();
    const clamped = ((targetReal % total) + total) % total;
    slot = clamped + 1;
    applyTrackPosition(true);
    syncVideos();
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    if (slot === total + 1 || slot === 0) {
      normalizeBoundaryIfNeeded();
      syncVideos();
    }
  });

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    if (reducedMotion || !inView) return;
    stopAuto();
    timer = window.setInterval(() => stepBy(1), 4600);
  }

  document.getElementById('hero-prev')?.addEventListener('click', () => {
    stepBy(-1);
    startAuto();
  });
  document.getElementById('hero-next')?.addEventListener('click', () => {
    stepBy(1);
    startAuto();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToReal(Number(dot.dataset.heroDot));
      startAuto();
    });
  });

  // Instagram-style vertical swipe / drag inside the hero phone screen
  screen.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    dragStartY = e.clientY;
    dragDeltaY = 0;
    stopAuto();
    normalizeBoundaryIfNeeded();
    screen.setPointerCapture?.(e.pointerId);
  });

  screen.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dragDeltaY = Math.max(-180, Math.min(180, e.clientY - dragStartY));
    applyTrackPosition(false, dragDeltaY * 0.55);
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (dragDeltaY <= -42) {
      stepBy(1);
    } else if (dragDeltaY >= 42) {
      stepBy(-1);
    } else {
      applyTrackPosition(true);
    }
    dragDeltaY = 0;
    startAuto();
  }

  screen.addEventListener('pointerup', endDrag);
  screen.addEventListener('pointercancel', endDrag);

  stage?.addEventListener('mouseenter', stopAuto);
  stage?.addEventListener('mouseleave', startAuto);

  if ('IntersectionObserver' in window && stage) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncVideos();
        if (inView) startAuto();
        else stopAuto();
      },
      { threshold: 0.15 },
    );
    io.observe(stage);
  }

  applyTrackPosition(false);
  syncVideos();
  startAuto();
}

function initShowcaseCarousel() {
  const stage = document.getElementById('showcase-stage');
  const track = document.getElementById('sc-track');
  const anchor = document.getElementById('sc-phone-anchor');
  if (!stage || !track || !anchor) return;

  const total = SHOWCASE_REELS.length;
  const cards = Array.from(track.querySelectorAll('.rk-sc-card'));
  const dots = Array.from(document.querySelectorAll('[data-sc-dot]'));
  const topVal = document.getElementById('sc-badge-top-val');
  const topLbl = document.getElementById('sc-badge-top-lbl');
  const botVal = document.getElementById('sc-badge-bot-val');
  const botLbl = document.getElementById('sc-badge-bot-lbl');
  const chipA = document.getElementById('sc-chip-a');
  const chipB = document.getElementById('sc-chip-b');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Middle copy starts at index `total` (6..11 for 6 reels)
  let slot = total + 2;
  let timer = null;
  let inView = false;

  function getMetrics() {
    const firstCard = cards[0];
    const cardWidth = firstCard ? firstCard.offsetWidth : 266;
    const gap = parseFloat(window.getComputedStyle(track).gap || '4') || 4;
    return { cardWidth, gap, step: cardWidth + gap };
  }

  function applyCardClasses() {
    cards.forEach((card, i) => {
      const diff = i - slot;
      card.classList.toggle('is-center', diff === 0);
      card.classList.toggle('is-prev-1', diff === -1);
      card.classList.toggle('is-next-1', diff === 1);
      card.classList.toggle('is-prev-2', diff === -2);
      card.classList.toggle('is-next-2', diff === 2);
      card.classList.toggle('is-far', Math.abs(diff) > 2);

      const video = card.querySelector('video');
      if (!video) return;
      if (diff === 0 && inView) {
        if (video.preload === 'none') video.preload = 'auto';
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        if (!video.paused) video.pause();
      }
    });
  }

  function applyTrackTransform(animate) {
    const { cardWidth, step } = getMetrics();
    const offsetX = -(slot * step + cardWidth / 2);
    track.style.transition = animate && !reducedMotion
      ? 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    track.style.transform = `translate3d(${offsetX}px, -50%, 0)`;
  }

  function syncHudAndChips(animateChips) {
    const realIdx = ((slot % total) + total) % total;
    const centerReel = SHOWCASE_REELS[realIdx];

    updateShowcaseHud(centerReel);
    anchor.dataset.chipPose = String(centerReel.chipPose ?? realIdx);

    if (animateChips) {
      [chipA, chipB].forEach((chip) => {
        if (!chip) return;
        chip.classList.remove('is-popping');
        void chip.offsetWidth;
        chip.classList.add('is-popping');
      });
    }

    if (topVal) topVal.textContent = centerReel.badgeTop.value;
    if (topLbl) topLbl.textContent = centerReel.badgeTop.label;
    if (botVal) botVal.textContent = centerReel.badgeBottom.value;
    if (botLbl) botLbl.textContent = centerReel.badgeBottom.label;

    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === realIdx));
  }

  function recenterMiddleRingIfNeeded() {
    if (slot < total || slot >= total * 2) {
      const normalized = total + (((slot % total) + total) % total);
      slot = normalized;
      track.classList.add('is-instant');
      applyCardClasses();
      applyTrackTransform(false);
      void track.offsetWidth;
      track.classList.remove('is-instant');
    }
  }

  function moveToSlot(nextSlot, animate = true) {
    recenterMiddleRingIfNeeded();
    // Keep target within [2, total*3 - 3] so 2 side cards always exist on both sides
    const minSlot = 2;
    const maxSlot = cards.length - 3;
    slot = Math.max(minSlot, Math.min(maxSlot, nextSlot));
    applyCardClasses();
    applyTrackTransform(animate);
    syncHudAndChips(animate);
  }

  function stepBy(delta) {
    recenterMiddleRingIfNeeded();
    moveToSlot(slot + delta, true);
  }

  function goToReal(targetReal) {
    recenterMiddleRingIfNeeded();
    const curReal = ((slot % total) + total) % total;
    let delta = targetReal - curReal;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    if (delta === 0) return;
    moveToSlot(slot + delta, true);
  }

  track.addEventListener('transitionend', (e) => {
    if (e.target !== track || e.propertyName !== 'transform') return;
    recenterMiddleRingIfNeeded();
  });

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startAuto() {
    if (reducedMotion || !inView) return;
    stopAuto();
    timer = window.setInterval(() => stepBy(1), 3900);
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      const diff = i - slot;
      if (diff === 0) return;
      stepBy(Math.max(-2, Math.min(2, diff)));
      startAuto();
    });
  });

  document.getElementById('sc-prev')?.addEventListener('click', () => {
    stepBy(-1);
    startAuto();
  });
  document.getElementById('sc-next')?.addEventListener('click', () => {
    stepBy(1);
    startAuto();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToReal(Number(dot.dataset.scDot));
      startAuto();
    });
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);

  window.addEventListener('resize', () => {
    applyTrackTransform(false);
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        applyCardClasses();
        if (inView) startAuto();
        else stopAuto();
      },
      { threshold: 0.15 },
    );
    io.observe(stage);
  } else {
    inView = true;
  }

  track.classList.add('is-instant');
  applyCardClasses();
  applyTrackTransform(false);
  syncHudAndChips(false);
  void track.offsetWidth;
  track.classList.remove('is-instant');
}

function initFaq() {
  const items = Array.from(document.querySelectorAll('#rk-faq-list .rk-faq-item'));
  items.forEach((item) => {
    const btn = item.querySelector('.rk-faq-btn');
    btn?.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.rk-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initMobileMenu() {
  const burger = document.getElementById('rk-burger');
  const drawer = document.getElementById('rk-mobile-drawer');
  if (!burger || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    burger.innerHTML = open ? ICONS.close : ICONS.menu;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initBriefForm() {
  const form = document.getElementById('rk-brief-form');
  const feedback = document.getElementById('rk-form-feedback');
  if (!form || !feedback) return;

  let selectedCity = CONTACT_CITIES[0];
  const selectedNeeds = new Set(CONTACT_NEEDS.slice(0, 2));

  const cityButtons = Array.from(document.querySelectorAll('#rk-city-chips [data-city]'));
  cityButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCity = btn.dataset.city || CONTACT_CITIES[0];
      cityButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-selected', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
    });
  });

  const needButtons = Array.from(document.querySelectorAll('#rk-need-chips [data-need]'));
  needButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.need;
      if (!val) return;
      if (selectedNeeds.has(val)) {
        selectedNeeds.delete(val);
        btn.classList.remove('is-selected');
        btn.setAttribute('aria-pressed', 'false');
      } else {
        selectedNeeds.add(val);
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const fullName = String(data.get('fullName') || '').trim();
    const brand = String(data.get('brand') || '').trim();
    const handleOrWeb = String(data.get('handleOrWeb') || '').trim();
    const whatsapp = String(data.get('whatsapp') || '').trim();

    feedback.className = 'rk-form-feedback';
    if (!fullName || !brand) {
      feedback.classList.add('is-error');
      feedback.textContent = 'Completá tu nombre y el de tu marca o empresa para armar el brief.';
      return;
    }

    const url = buildWhatsAppBriefUrl({
      fullName,
      brand,
      handleOrWeb,
      whatsapp,
      city: selectedCity,
      needs: Array.from(selectedNeeds),
    });

    feedback.classList.add('is-success');
    feedback.innerHTML = `¡Listo, ${fullName}! Abrimos tu brief en WhatsApp. Si no se abrió automáticamente, <a href="${url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 700">hacelo desde acá</a>.`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

function initReveals() {
  const nodes = Array.from(document.querySelectorAll('.rk-reveal'));
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 40px 0px' },
  );

  nodes.forEach((n) => observer.observe(n));
}

const appRoot = document.getElementById('app');
if (appRoot) {
  appRoot.innerHTML = renderApp();
  initHeroPhone();
  initShowcaseCarousel();
  initFaq();
  initMobileMenu();
  initBriefForm();
  initReveals();
}
