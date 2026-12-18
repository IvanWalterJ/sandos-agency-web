import {
  ABOUT_HOME,
  BRAND,
  CLIENT_LOGOS,
  CONTACT_CITIES,
  CONTACT_DATA,
  HISTORY_DATA,
  HOME_HERO,
  INST_NAV,
  SERVICES,
  TESTIMONIALS,
  buildWhatsAppBriefUrl,
} from './data.js';

const ICONS = {
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowLeft: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronDown: `<svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 7.5L10 12L14.5 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.5 11.7L13 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plus: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  whatsapp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.8A8.5 8.5 0 0 1 8.1 19.3L4 20.5l1.3-3.9A8.5 8.5 0 1 1 20.5 11.8Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.9"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor"/></svg>`,
  pin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.7 7-11.5a7 7 0 1 0-14 0C5 15.3 12 21 12 21Z" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="9.5" r="2.2" stroke="currentColor" stroke-width="1.9"/></svg>`,
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseRoute(hash) {
  const clean = (hash || '#inicio').replace(/^#\/?/, '').trim();
  if (!clean || clean === 'inicio') return { view: 'inicio', slug: null };
  if (clean === 'servicios') return { view: 'servicios', slug: null };
  if (clean.startsWith('servicios/')) {
    const slug = clean.slice('servicios/'.length).split('?')[0];
    const match = SERVICES.find((s) => s.slug === slug);
    if (match) return { view: 'servicio', slug: match.slug };
    return { view: 'servicios', slug: null };
  }
  if (clean === 'sobre-nosotros') return { view: 'sobre-nosotros', slug: null };
  if (clean === 'contacto') return { view: 'contacto', slug: null };
  return { view: 'inicio', slug: null };
}

function renderButtonLabel(label, variant) {
  if (variant === 'nueva') {
    return `
      <span class="si-btn-text-wrap">
        <span class="si-btn-text">${esc(label)}</span>
        <span class="si-btn-text" aria-hidden="true">${esc(label)}</span>
      </span>
    `;
  }
  return `<span class="si-btn-text">${esc(label)}</span>`;
}

function renderHeader(config) {
  const logoSrc = config.variant === 'clasica' ? BRAND.logoS2Magenta : BRAND.logoS2;
  const dropdownItems = SERVICES.map(
    (s) => `
      <li>
        <a href="#servicios/${s.slug}" class="si-dd-link" data-route-link>
          <span class="si-dd-num">${s.num}</span>
          <span class="si-dd-copy">
            <strong>${esc(s.shortName)}</strong>
            <small>${esc(s.cardTag)}</small>
          </span>
        </a>
      </li>
    `,
  ).join('');

  const navItems = INST_NAV.map((item) => {
    if (item.hasDropdown) {
      return `
        <li class="si-nav-item si-has-dd" id="si-services-dd">
          <a href="${item.href}" class="si-nav-link" data-nav="${item.id}" data-route-link>
            <span>${esc(item.label)}</span>
            <span class="si-nav-caret">${ICONS.chevronDown}</span>
          </a>
          <div class="si-dd-panel" role="menu" aria-label="Servicios de Sandos">
            <div class="si-dd-head">
              <span>Nuestros servicios</span>
              <a href="#servicios" class="si-dd-all" data-route-link>Ver todos ${ICONS.arrowRight}</a>
            </div>
            <ul class="si-dd-list">${dropdownItems}</ul>
          </div>
        </li>
      `;
    }
    return `
      <li class="si-nav-item">
        <a href="${item.href}" class="si-nav-link" data-nav="${item.id}" data-route-link>${esc(item.label)}</a>
      </li>
    `;
  }).join('');

  const mobileServices = SERVICES.map(
    (s) => `
      <a href="#servicios/${s.slug}" class="si-mobile-sublink" data-route-link>
        <span>${s.num}</span> ${esc(s.shortName)}
      </a>
    `,
  ).join('');

  return `
    <header class="si-header" id="si-header">
      <div class="si-container si-header-inner">
        <a href="#inicio" class="si-brand" aria-label="Sandos Inicio" data-route-link>
          <img src="${logoSrc}" alt="Sandos" class="si-brand-mark" width="30" height="30" />
          <span class="si-brand-word">SANDOS</span>
        </a>

        <nav class="si-nav" aria-label="Navegación principal">
          <ul class="si-nav-list">${navItems}</ul>
        </nav>

        <div class="si-header-actions">
          <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="si-btn si-btn-primary si-btn-sm">
            ${renderButtonLabel(HOME_HERO.primaryCta, config.variant)}
            <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
          </a>
          <button
            type="button"
            class="si-burger"
            id="si-burger"
            aria-label="Abrir menú"
            aria-expanded="false"
            aria-controls="si-mobile-drawer"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <div class="si-mobile-drawer" id="si-mobile-drawer" hidden>
        <div class="si-mobile-drawer-inner">
          <a href="#inicio" class="si-mobile-link" data-nav="inicio" data-route-link>Inicio</a>
          <a href="#servicios" class="si-mobile-link" data-nav="servicios" data-route-link>Servicios</a>
          <div class="si-mobile-subgrid">${mobileServices}</div>
          <a href="#sobre-nosotros" class="si-mobile-link" data-nav="sobre-nosotros" data-route-link>Sobre nosotros</a>
          <a href="#contacto" class="si-mobile-link" data-nav="contacto" data-route-link>Contacto</a>
          <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="si-btn si-btn-primary si-mobile-cta">
            ${renderButtonLabel(HOME_HERO.primaryCta, config.variant)}
            <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
          </a>
        </div>
      </div>
    </header>
  `;
}

function renderFlyerCard(service, slotClass = '') {
  return `
    <a href="#servicios/${service.slug}" class="si-flyer-card ${slotClass}" data-route-link>
      <img
        src="${service.flyerImage}"
        alt="${esc(service.flyerAlt)}"
        class="si-flyer-img"
        loading="lazy"
      />
      <div class="si-flyer-scrim" aria-hidden="true"></div>
      <div class="si-flyer-top">
        <span class="si-flyer-num">${service.num}</span>
        <span class="si-flyer-tag">${esc(service.cardTag)}</span>
      </div>
      <div class="si-flyer-bottom">
        <h3 class="si-flyer-title">${esc(service.shortName)}</h3>
        <p class="si-flyer-desc">${esc(service.cardSummary)}</p>
        <span class="si-flyer-more">
          <span>Más info</span>
          <span class="si-flyer-more-icon">${ICONS.arrowUpRight}</span>
        </span>
      </div>
    </a>
  `;
}

function renderHomeView(config) {
  const sHero = SERVICES.find((s) => s.bentoSlot === 'hero');
  const sColTop = SERVICES.find((s) => s.bentoSlot === 'col-top');
  const sColBottom = SERVICES.find((s) => s.bentoSlot === 'col-bottom');
  const sRow = SERVICES.filter((s) => s.bentoSlot.startsWith('row-'));

  const marqueeItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS]
    .map(
      (c) => `
        <div class="si-logo-item">
          <span class="si-logo-name">${esc(c.name)}</span>
          <span class="si-logo-sub">${esc(c.sub)}</span>
        </div>
      `,
    )
    .join('');

  const statsHtml = ABOUT_HOME.stats
    .map(
      (st) => `
        <div class="si-stat">
          <div class="si-stat-val">
            <span class="si-counter" data-target="${st.value}" data-start="${st.start}" data-prefix="${esc(st.prefix)}" data-suffix="${esc(st.suffix)}">${esc(st.prefix)}${st.value}${esc(st.suffix)}</span>
          </div>
          <div class="si-stat-label">${esc(st.label)}</div>
        </div>
      `,
    )
    .join('');

  const testimonialsHtml = TESTIMONIALS.map(
    (t, idx) => `
      <article class="si-review-card" data-review-index="${idx}">
        <div class="si-review-stars" aria-label="5 de 5 estrellas">★★★★★</div>
        <p class="si-review-quote">${esc(t.quote)}</p>
        <div class="si-review-author">
          <img src="${t.avatar}" alt="${esc(t.author)}" class="si-review-avatar" width="40" height="40" loading="lazy" />
          <div>
            <strong>${esc(t.author)}</strong>
            <span>${esc(t.role)}</span>
          </div>
        </div>
      </article>
    `,
  ).join('');

  return `
    <section class="si-view" data-view="inicio">
      <!-- 1. SPLIT HERO -->
      <div class="si-hero">
        <div class="si-container si-hero-grid">
          <div class="si-hero-copy">
            <span class="si-eyebrow-pill">
              <span class="si-eyebrow-dot" aria-hidden="true"></span>
              ${esc(HOME_HERO.eyebrow)}
            </span>
            <h1 class="si-h1">
              ${esc(HOME_HERO.titleLine1)}
              <span class="si-accent-word">${esc(HOME_HERO.titleAccent)}</span>
            </h1>
            <p class="si-hero-sub">${esc(HOME_HERO.subcopy)}</p>
            <div class="si-hero-actions">
              <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="si-btn si-btn-primary si-btn-lg">
                ${renderButtonLabel(HOME_HERO.primaryCta, config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
              </a>
              <a href="#servicios" class="si-btn si-btn-secondary si-btn-lg" data-route-link>
                ${renderButtonLabel(HOME_HERO.secondaryCta, config.variant)}
              </a>
            </div>
          </div>

          <div class="si-hero-media">
            <div class="si-hero-video-frame">
              <video
                class="si-hero-video"
                src="${HOME_HERO.video}"
                poster="${HOME_HERO.poster}"
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
              ></video>
              <button
                type="button"
                class="si-video-trigger"
                data-open-video="${HOME_HERO.video}"
                data-video-title="${esc(HOME_HERO.videoCaption)}"
                aria-label="Reproducir reel de Estudio Sandos en pantalla completa"
              >
                <span class="si-video-trigger-icon">${ICONS.play}</span>
                <span>${esc(HOME_HERO.videoCaption)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. QUIÉNES CONFIARON (MARQUEE) -->
      <section class="si-band-contrast si-clients" aria-label="Marcas y proyectos">
        <div class="si-container si-clients-head">
          <span class="si-clients-label">Marcas, empresas y proyectos que confiaron</span>
        </div>
        <div class="si-marquee" aria-hidden="false">
          <div class="si-marquee-track">${marqueeItems}</div>
        </div>
      </section>

      <!-- 3. NUESTROS SERVICIOS (BENTO FLYER GRID) -->
      <section class="si-section si-home-services" id="servicios-home">
        <div class="si-container">
          <div class="si-section-bar">
            <div class="si-section-bar-copy">
              <span class="si-eyebrow">Qué hacemos</span>
              <h2 class="si-h2">Nuestros <span class="si-accent-word">servicios</span></h2>
              <p class="si-lead">Todo lo que necesitás para ordenar tu comunicación, producir contenido de nivel y convertir consultas reales.</p>
            </div>
            <a href="#servicios" class="si-btn si-btn-secondary" data-route-link>
              ${renderButtonLabel('Ver detalle de servicios', config.variant)}
              <span class="si-btn-arrow">${ICONS.arrowRight}</span>
            </a>
          </div>

          <div class="si-bento-grid">
            ${renderFlyerCard(sHero, 'si-flyer-hero')}
            <div class="si-bento-col">
              ${renderFlyerCard(sColTop, 'si-flyer-wide')}
              ${renderFlyerCard(sColBottom, 'si-flyer-wide')}
            </div>
            <div class="si-bento-row">
              ${sRow.map((s) => renderFlyerCard(s, 'si-flyer-tile')).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 4. SOBRE SANDOS (CONTRAST BAND) -->
      <section class="si-band-contrast si-about-band">
        <div class="si-container si-about-grid">
          <div class="si-about-copy">
            <span class="si-eyebrow si-eyebrow-on-dark">${esc(ABOUT_HOME.eyebrow)}</span>
            <h2 class="si-h2 si-h2-on-dark">No somos una agencia de redes <span class="si-accent-word">más</span></h2>
            ${ABOUT_HOME.paragraphs.map((p) => `<p class="si-about-p">${esc(p)}</p>`).join('')}
            <div class="si-about-cta-wrap">
              <a href="#sobre-nosotros" class="si-link-inline si-link-on-dark" data-route-link>
                Conocé cómo trabajamos ${ICONS.arrowRight}
              </a>
            </div>
          </div>
          <div class="si-stats-stack">${statsHtml}</div>
        </div>
      </section>

      <!-- 5. NUESTRA HISTORIA -->
      <section class="si-section si-history">
        <div class="si-container si-history-grid">
          <div class="si-history-copy">
            <span class="si-eyebrow">${esc(HISTORY_DATA.eyebrow)}</span>
            <h2 class="si-h2">Nuestra <span class="si-accent-word">historia</span></h2>
            ${HISTORY_DATA.paragraphs.map((p) => `<p class="si-body-p">${esc(p)}</p>`).join('')}
            <div class="si-signature-row">
              <div class="si-signature-block">
                <span class="si-signature">${esc(HISTORY_DATA.signature)}</span>
                <span class="si-signature-role">${esc(HISTORY_DATA.signatureRole)}</span>
              </div>
              <a href="#sobre-nosotros" class="si-btn si-btn-secondary si-btn-sm" data-route-link>
                ${renderButtonLabel('Sobre nosotros', config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowRight}</span>
              </a>
            </div>
          </div>
          <div class="si-history-media">
            <div class="si-portrait-frame">
              <img src="${HISTORY_DATA.portrait}" alt="${esc(HISTORY_DATA.portraitAlt)}" loading="lazy" />
              <div class="si-portrait-badge">
                <strong>Estudio Sandos</strong>
                <span>Neuquén + Buenos Aires</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. RESEÑAS -->
      <section class="si-section si-reviews" aria-label="Reseñas de clientes">
        <div class="si-container">
          <div class="si-reviews-head">
            <div>
              <span class="si-eyebrow">Clientes reales</span>
              <h2 class="si-h2">Lo que dicen <span class="si-accent-word">quienes trabajan con nosotros</span></h2>
            </div>
            <div class="si-reviews-controls">
              <div class="si-rating-pill">
                <strong>5,0</strong>
                <span class="si-stars" aria-hidden="true">★★★★★</span>
              </div>
              <button type="button" class="si-circle-btn" id="si-rev-prev" aria-label="Reseña anterior">${ICONS.arrowLeft}</button>
              <button type="button" class="si-circle-btn" id="si-rev-next" aria-label="Reseña siguiente">${ICONS.arrowRight}</button>
            </div>
          </div>

          <div class="si-reviews-track" id="si-reviews-track">
            ${testimonialsHtml}
          </div>
        </div>
      </section>
    </section>
  `;
}

function renderServicesIndexView(config) {
  const cardsHtml = SERVICES.map(
    (s) => `
      <article class="si-catalog-card">
        <a href="#servicios/${s.slug}" class="si-catalog-media" data-route-link>
          <img src="${s.flyerImage}" alt="${esc(s.flyerAlt)}" loading="lazy" />
          <div class="si-flyer-scrim" aria-hidden="true"></div>
          <span class="si-flyer-num">${s.num}</span>
          <span class="si-catalog-badge">${esc(s.eyebrow)}</span>
        </a>
        <div class="si-catalog-body">
          <h3><a href="#servicios/${s.slug}" data-route-link>${esc(s.title)}</a></h3>
          <p>${esc(s.heroLead)}</p>
          <ul class="si-catalog-bullets">
            ${s.includes
              .slice(0, 3)
              .map((inc) => `<li><span class="si-bullet-icon">${ICONS.check}</span><span>${esc(inc.title)}</span></li>`)
              .join('')}
          </ul>
          <div class="si-catalog-actions">
            <a href="#servicios/${s.slug}" class="si-btn si-btn-primary si-btn-sm" data-route-link>
              ${renderButtonLabel('Ver servicio', config.variant)}
              <span class="si-btn-arrow">${ICONS.arrowRight}</span>
            </a>
            <button type="button" class="si-link-inline" data-consult-service="${esc(s.title)}">
              Pedir propuesta ${ICONS.arrowUpRight}
            </button>
          </div>
        </div>
      </article>
    `,
  ).join('');

  return `
    <section class="si-view" data-view="servicios">
      <div class="si-page-hero">
        <div class="si-container">
          <a href="#inicio" class="si-back-link" data-route-link>${ICONS.arrowLeft} Volver al inicio</a>
          <span class="si-eyebrow">Nuestros servicios</span>
          <h1 class="si-h1">Soluciones concretas para <span class="si-accent-word">cada etapa de tu marca</span></h1>
          <p class="si-lead">Elegí el servicio que necesitás resolver hoy o combiná estrategia, producción y pauta en un plan integral.</p>
        </div>
      </div>

      <section class="si-section si-catalog-section">
        <div class="si-container">
          <div class="si-catalog-grid">${cardsHtml}</div>
        </div>
      </section>
    </section>
  `;
}

function renderServiceDetailView(service, config) {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const includesHtml = service.includes
    .map(
      (inc, i) => `
        <article class="si-include-card">
          <span class="si-include-num">0${i + 1}</span>
          <h3>${esc(inc.title)}</h3>
          <p>${esc(inc.desc)}</p>
        </article>
      `,
    )
    .join('');

  const stepsHtml = service.steps
    .map(
      (st) => `
        <article class="si-step-card">
          <span class="si-step-num">${st.num}</span>
          <h3>${esc(st.title)}</h3>
          <p>${esc(st.desc)}</p>
        </article>
      `,
    )
    .join('');

  const worksHtml = service.works
    .map(
      (w) => `
        <article class="si-work-card">
          <button
            type="button"
            class="si-work-media"
            data-open-video="${w.video}"
            data-video-title="${esc(w.title + ' · ' + w.client)}"
            aria-label="Ver video de ${esc(w.title)}"
          >
            <img src="${w.image}" alt="${esc(w.title)}" loading="lazy" />
            <div class="si-work-overlay">
              <span class="si-work-play">${ICONS.play}</span>
            </div>
            <span class="si-work-tag">${esc(w.tag)}</span>
          </button>
          <div class="si-work-meta">
            <h3>${esc(w.title)}</h3>
            <span>${esc(w.client)}</span>
          </div>
        </article>
      `,
    )
    .join('');

  const faqsHtml = service.faqs
    .map(
      (f) => `
        <details class="si-faq-item">
          <summary class="si-faq-q">
            <span>${esc(f.q)}</span>
            <span class="si-faq-icon" aria-hidden="true">${ICONS.plus}</span>
          </summary>
          <div class="si-faq-a"><p>${esc(f.a)}</p></div>
        </details>
      `,
    )
    .join('');

  const othersHtml = otherServices
    .map(
      (s) => `
        <a href="#servicios/${s.slug}" class="si-other-pill" data-route-link>
          <span>${s.num}</span>
          <strong>${esc(s.shortName)}</strong>
          ${ICONS.arrowUpRight}
        </a>
      `,
    )
    .join('');

  return `
    <section class="si-view" data-view="servicio">
      <!-- SERVICE HERO -->
      <div class="si-service-hero">
        <div class="si-container si-service-hero-grid">
          <div class="si-service-hero-copy">
            <a href="#servicios" class="si-back-link" data-route-link>${ICONS.arrowLeft} Todos los servicios</a>
            <span class="si-eyebrow-pill">
              <span class="si-eyebrow-dot" aria-hidden="true"></span>
              ${service.num} · ${esc(service.eyebrow)}
            </span>
            <h1 class="si-h1">${esc(service.title)}</h1>
            <p class="si-hero-sub">${esc(service.heroLead)}</p>
            <div class="si-hero-actions">
              <button type="button" class="si-btn si-btn-primary si-btn-lg" data-consult-service="${esc(service.title)}">
                ${renderButtonLabel('Consultar por este servicio', config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowRight}</span>
              </button>
              <a
                href="${buildWhatsAppBriefUrl({ needs: [service.title] })}"
                target="_blank"
                rel="noopener noreferrer"
                class="si-btn si-btn-secondary si-btn-lg"
              >
                ${renderButtonLabel('Hablar por WhatsApp', config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
              </a>
            </div>
          </div>

          <div class="si-service-hero-visual">
            <div class="si-service-flyer-frame">
              <img src="${service.flyerImage}" alt="${esc(service.flyerAlt)}" />
              <div class="si-flyer-scrim" aria-hidden="true"></div>
              <div class="si-service-flyer-caption">
                <span>${esc(service.cardTag)}</span>
                <strong>${esc(service.shortName)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- QUÉ INCLUYE -->
      <section class="si-band-contrast si-includes-band">
        <div class="si-container">
          <div class="si-band-head">
            <span class="si-eyebrow si-eyebrow-on-dark">Alcance claro</span>
            <h2 class="si-h2 si-h2-on-dark">¿Qué <span class="si-accent-word">incluye</span>?</h2>
          </div>
          <div class="si-includes-grid">${includesHtml}</div>
        </div>
      </section>

      <!-- CÓMO LO TRABAJAMOS -->
      <section class="si-section si-steps-section">
        <div class="si-container">
          <div class="si-band-head">
            <span class="si-eyebrow">Proceso directo</span>
            <h2 class="si-h2">Cómo lo <span class="si-accent-word">trabajamos</span></h2>
          </div>
          <div class="si-steps-grid">${stepsHtml}</div>
        </div>
      </section>

      <!-- TRABAJOS RELACIONADOS -->
      <section class="si-band-contrast si-works-band">
        <div class="si-container">
          <div class="si-band-head">
            <span class="si-eyebrow si-eyebrow-on-dark">Producción real</span>
            <h2 class="si-h2 si-h2-on-dark">Trabajos <span class="si-accent-word">relacionados</span></h2>
          </div>
          <div class="si-works-grid">${worksHtml}</div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="si-section si-faq-section">
        <div class="si-container si-faq-layout">
          <div class="si-faq-intro">
            <span class="si-eyebrow">Dudas frecuentes</span>
            <h2 class="si-h2">Preguntas sobre <span class="si-accent-word">${esc(service.shortName)}</span></h2>
            <p class="si-body-p">¿Tenés un proyecto particular o querés combinar servicios? Escribinos y armamos una propuesta a medida.</p>
            <button type="button" class="si-btn si-btn-primary si-btn-sm" data-consult-service="${esc(service.title)}">
              ${renderButtonLabel('Armar propuesta', config.variant)}
              <span class="si-btn-arrow">${ICONS.arrowRight}</span>
            </button>
          </div>
          <div class="si-faq-list">${faqsHtml}</div>
        </div>
      </section>

      <!-- OTROS SERVICIOS -->
      <nav class="si-other-services" aria-label="Otros servicios">
        <div class="si-container">
          <span class="si-other-label">Explorá otros servicios</span>
          <div class="si-other-row">${othersHtml}</div>
        </div>
      </nav>
    </section>
  `;
}

function renderAboutView(config) {
  const pillarsHtml = HISTORY_DATA.pillars
    .map(
      (p) => `
        <article class="si-include-card">
          <span class="si-include-num">${p.num}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
        </article>
      `,
    )
    .join('');

  const sectorsHtml = HISTORY_DATA.sectors
    .map((sec) => `<div class="si-sector-pill">${esc(sec)}</div>`)
    .join('');

  return `
    <section class="si-view" data-view="sobre-nosotros">
      <div class="si-service-hero">
        <div class="si-container si-service-hero-grid">
          <div class="si-service-hero-copy">
            <a href="#inicio" class="si-back-link" data-route-link>${ICONS.arrowLeft} Volver al inicio</a>
            <span class="si-eyebrow-pill">
              <span class="si-eyebrow-dot" aria-hidden="true"></span>
              Sobre nosotros · Desde 2019
            </span>
            <h1 class="si-h1">Pensamos la estrategia y <span class="si-accent-word">tenemos la capacidad de producirla</span></h1>
            <p class="si-hero-sub">${esc(ABOUT_HOME.paragraphs[0])}</p>
            <div class="si-hero-actions">
              <a href="#servicios" class="si-btn si-btn-primary si-btn-lg" data-route-link>
                ${renderButtonLabel('Ver servicios', config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowRight}</span>
              </a>
              <a href="#contacto" class="si-btn si-btn-secondary si-btn-lg" data-route-link>
                ${renderButtonLabel('Hablemos', config.variant)}
              </a>
            </div>
          </div>

          <div class="si-service-hero-visual">
            <div class="si-portrait-frame">
              <img src="${HISTORY_DATA.portrait}" alt="${esc(HISTORY_DATA.portraitAlt)}" />
              <div class="si-portrait-badge">
                <strong>${esc(HISTORY_DATA.signature)}</strong>
                <span>${esc(HISTORY_DATA.signatureRole)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="si-band-contrast si-includes-band">
        <div class="si-container">
          <div class="si-band-head">
            <span class="si-eyebrow si-eyebrow-on-dark">Nuestra forma de trabajar</span>
            <h2 class="si-h2 si-h2-on-dark">Por qué elegir <span class="si-accent-word">Sandos</span></h2>
          </div>
          <div class="si-includes-grid si-includes-grid-3">${pillarsHtml}</div>
        </div>
      </section>

      <section class="si-section si-history">
        <div class="si-container si-about-story-grid">
          <div>
            <span class="si-eyebrow">Historia</span>
            <h2 class="si-h2">De Neuquén a <span class="si-accent-word">Buenos Aires</span></h2>
          </div>
          <div class="si-about-story-body">
            ${HISTORY_DATA.paragraphs.map((p) => `<p class="si-body-p">${esc(p)}</p>`).join('')}
            <div class="si-signature-block si-mt-sm">
              <span class="si-signature">${esc(HISTORY_DATA.signature)}</span>
              <span class="si-signature-role">${esc(HISTORY_DATA.signatureRole)}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="si-section si-sectors-section">
        <div class="si-container">
          <div class="si-band-head">
            <span class="si-eyebrow">Experiencia multisectorial</span>
            <h2 class="si-h2">Rubros con los que <span class="si-accent-word">trabajamos</span></h2>
          </div>
          <div class="si-sectors-grid">${sectorsHtml}</div>
        </div>
      </section>
    </section>
  `;
}

function renderContactView(config, selectedService = '') {
  const serviceOptions = [
    'Plan integral (Estrategia + Producción + Redes)',
    ...SERVICES.map((s) => s.title),
    'Consulta general / Otro',
  ];

  const optionsHtml = serviceOptions
    .map(
      (opt) =>
        `<option value="${esc(opt)}" ${opt === selectedService ? 'selected' : ''}>${esc(opt)}</option>`,
    )
    .join('');

  const cityOptionsHtml = CONTACT_CITIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');

  const channelIcons = [ICONS.whatsapp, ICONS.instagram, ICONS.pin];

  const channelsHtml = CONTACT_DATA.channels
    .map(
      (ch, idx) => `
        <a
          href="${ch.href}"
          class="si-channel-card"
          ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : 'data-route-link'}
        >
          <span class="si-channel-icon">${channelIcons[idx]}</span>
          <div>
            <small>${esc(ch.label)}</small>
            <strong>${esc(ch.value)}</strong>
          </div>
          <span class="si-channel-arrow">${ICONS.arrowUpRight}</span>
        </a>
      `,
    )
    .join('');

  return `
    <section class="si-view" data-view="contacto">
      <div class="si-page-hero si-contact-hero">
        <div class="si-container">
          <a href="#inicio" class="si-back-link" data-route-link>${ICONS.arrowLeft} Volver al inicio</a>
          <span class="si-eyebrow">${esc(CONTACT_DATA.eyebrow)}</span>
          <h1 class="si-h1">Hablemos sobre <span class="si-accent-word">tu marca</span></h1>
          <p class="si-lead">${esc(CONTACT_DATA.subcopy)}</p>
        </div>
      </div>

      <section class="si-section si-contact-section">
        <div class="si-container si-contact-grid">
          <div class="si-contact-info">
            <h2 class="si-h3">Canales directos</h2>
            <p class="si-body-p">Respondemos rápido y sin vueltas. Si ya sabés qué necesitás, escribinos directo por WhatsApp o completá el formulario.</p>
            <div class="si-channels-stack">${channelsHtml}</div>
          </div>

          <form class="si-contact-form" id="si-contact-form">
            <div class="si-form-row">
              <div class="si-field">
                <label for="si-name">Nombre y apellido</label>
                <input id="si-name" name="fullName" type="text" placeholder="Ej: Martín López" required />
              </div>
              <div class="si-field">
                <label for="si-brand">Marca / Empresa</label>
                <input id="si-brand" name="brand" type="text" placeholder="Ej: Estudio Austral" required />
              </div>
            </div>

            <div class="si-form-row">
              <div class="si-field">
                <label for="si-service">Servicio de interés</label>
                <select id="si-service" name="service">${optionsHtml}</select>
              </div>
              <div class="si-field">
                <label for="si-city">Ubicación</label>
                <select id="si-city" name="city">${cityOptionsHtml}</select>
              </div>
            </div>

            <div class="si-field">
              <label for="si-handle">Instagram o sitio web (opcional)</label>
              <input id="si-handle" name="handleOrWeb" type="text" placeholder="@tumarca o web" />
            </div>

            <div class="si-field">
              <label for="si-notes">Contanos brevemente tu objetivo</label>
              <textarea id="si-notes" name="notes" rows="3" placeholder="Ej: Queremos profesionalizar nuestros reels y activar campañas en Meta Ads."></textarea>
            </div>

            <div class="si-form-footer">
              <button type="submit" class="si-btn si-btn-primary si-btn-lg">
                ${renderButtonLabel('Enviar consulta por WhatsApp', config.variant)}
                <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
              </button>
              <p class="si-form-note" id="si-form-feedback">Se abrirá WhatsApp con tu consulta armada para responderte al toque.</p>
            </div>
          </form>
        </div>
      </section>
    </section>
  `;
}

function renderPreFooterCta(config, currentView) {
  if (currentView === 'contacto') return '';
  return `
    <section class="si-cta-band">
      <div class="si-container">
        <div class="si-cta-card">
          <div class="si-cta-copy">
            <span class="si-eyebrow si-eyebrow-on-dark">¿Empezamos?</span>
            <h2 class="si-h2 si-h2-on-dark">Dejá de improvisar tu comunicación. <span class="si-accent-word">Hablemos hoy.</span></h2>
            <p>Contanos en qué está tu marca y te proponemos un plan concreto de contenido, producción y pauta.</p>
          </div>
          <div class="si-cta-actions">
            <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="si-btn si-btn-primary si-btn-lg">
              ${renderButtonLabel('Agendar reunión', config.variant)}
              <span class="si-btn-arrow">${ICONS.arrowUpRight}</span>
            </a>
            <a href="#contacto" class="si-btn si-btn-outline-dark si-btn-lg" data-route-link>
              ${renderButtonLabel('Ir a contacto', config.variant)}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFooter(config) {
  const logoSrc = config.variant === 'clasica' ? BRAND.logoS2White : BRAND.logoS2;
  const altHref = config.variant === 'clasica' ? './institucional-nueva.html' : './institucional-clasica.html';
  const altLabel = config.variant === 'clasica' ? 'Ver estilo Nueva' : 'Ver estilo Clásica';

  return `
    <footer class="si-footer">
      <div class="si-container">
        <div class="si-footer-top">
          <div class="si-footer-brand">
            <a href="#inicio" class="si-brand si-brand-light" data-route-link>
              <img src="${logoSrc}" alt="Sandos" class="si-brand-mark" width="30" height="30" />
              <span class="si-brand-word">SANDOS</span>
            </a>
            <p class="si-footer-tagline">${esc(BRAND.tagline)}. Operando en ${esc(BRAND.locations)}.</p>
            <div class="si-footer-socials">
              <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" class="si-social-chip">${ICONS.instagram} @sandosagency</a>
              <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="si-social-chip">${ICONS.whatsapp} WhatsApp</a>
            </div>
          </div>

          <div class="si-footer-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#inicio" data-route-link>Inicio</a></li>
              <li><a href="#servicios" data-route-link>Servicios</a></li>
              <li><a href="#sobre-nosotros" data-route-link>Sobre nosotros</a></li>
              <li><a href="#contacto" data-route-link>Contacto</a></li>
            </ul>
          </div>

          <div class="si-footer-col">
            <h4>Servicios</h4>
            <ul>
              ${SERVICES.map((s) => `<li><a href="#servicios/${s.slug}" data-route-link>${esc(s.shortName)}</a></li>`).join('')}
            </ul>
          </div>

          <div class="si-footer-col">
            <h4>Versiones</h4>
            <ul>
              <li><a href="${altHref}">${altLabel} ↗</a></li>
              <li><a href="./clasica.html">Landing Clásica ↗</a></li>
              <li><a href="./nueva.html">Landing Nueva ↗</a></li>
            </ul>
          </div>
        </div>

        <div class="si-footer-bottom">
          <span>© ${new Date().getFullYear()} Sandos Agency · Neuquén + Buenos Aires</span>
          <span>Institucional · Estilo ${config.variant === 'clasica' ? 'Clásica' : 'Nueva'}</span>
        </div>
      </div>
    </footer>

    <dialog class="si-video-dialog" id="si-video-dialog" aria-label="Reproductor de trabajo Sandos">
      <div class="si-video-dialog-inner">
        <div class="si-video-dialog-head">
          <span id="si-video-dialog-title">Trabajo Sandos</span>
          <button type="button" class="si-circle-btn si-dialog-close" id="si-video-close" aria-label="Cerrar video">${ICONS.close}</button>
        </div>
        <video id="si-video-player" controls playsinline preload="metadata"></video>
      </div>
    </dialog>
  `;
}

export function mountInstitutionalApp(config) {
  const root = document.getElementById('app');
  if (!root) return;

  const state = {
    selectedService: '',
  };

  root.innerHTML = `
    ${config.variant === 'nueva' ? '<div class="si-ambient-top" aria-hidden="true"></div>' : ''}
    ${renderHeader(config)}
    <main id="si-main"></main>
    <div id="si-prefooter"></div>
    ${renderFooter(config)}
  `;

  const mainEl = document.getElementById('si-main');
  const prefooterEl = document.getElementById('si-prefooter');
  const burger = document.getElementById('si-burger');
  const drawer = document.getElementById('si-mobile-drawer');
  const header = document.getElementById('si-header');
  const dd = document.getElementById('si-services-dd');
  const videoDialog = document.getElementById('si-video-dialog');
  const videoPlayer = document.getElementById('si-video-player');
  const videoTitle = document.getElementById('si-video-dialog-title');
  const videoClose = document.getElementById('si-video-close');

  const closeMobileMenu = () => {
    if (!drawer || !burger) return;
    drawer.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.classList.remove('is-open');
  };

  const openVideoModal = (src, title) => {
    if (!videoDialog || !videoPlayer) return;
    videoTitle.textContent = title || 'Producción Sandos';
    videoPlayer.src = src;
    if (typeof videoDialog.showModal === 'function') {
      videoDialog.showModal();
    } else {
      videoDialog.setAttribute('open', '');
    }
    videoPlayer.play().catch(() => {});
  };

  const closeVideoModal = () => {
    if (!videoDialog || !videoPlayer) return;
    videoPlayer.pause();
    videoPlayer.removeAttribute('src');
    videoPlayer.load();
    if (typeof videoDialog.close === 'function' && videoDialog.open) {
      videoDialog.close();
    } else {
      videoDialog.removeAttribute('open');
    }
  };

  burger?.addEventListener('click', () => {
    const nextOpen = drawer.hidden;
    drawer.hidden = !nextOpen;
    burger.setAttribute('aria-expanded', String(nextOpen));
    burger.classList.toggle('is-open', nextOpen);
  });

  videoClose?.addEventListener('click', closeVideoModal);
  videoDialog?.addEventListener('click', (e) => {
    if (e.target === videoDialog) closeVideoModal();
  });
  videoDialog?.addEventListener('cancel', () => {
    videoPlayer.pause();
  });

  // Header scrolled state
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function initCounters() {
    const counters = mainEl.querySelectorAll('.si-counter');
    if (!counters.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          const target = Number(el.dataset.target || 0);
          const start = Number(el.dataset.start || 0);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const t0 = performance.now();

          const tick = (now) => {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(start + (target - start) * eased);
            el.textContent = `${prefix}${val}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.35 },
    );

    counters.forEach((c) => io.observe(c));
  }

  function initReviewCarousel() {
    const track = document.getElementById('si-reviews-track');
    const prev = document.getElementById('si-rev-prev');
    const next = document.getElementById('si-rev-next');
    if (!track || !prev || !next) return;

    const scrollByCard = (dir) => {
      const card = track.querySelector('.si-review-card');
      const step = card ? card.getBoundingClientRect().width + 20 : 340;
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    };

    prev.addEventListener('click', () => scrollByCard(-1));
    next.addEventListener('click', () => scrollByCard(1));
  }

  function initContactForm() {
    const form = document.getElementById('si-contact-form');
    const feedback = document.getElementById('si-form-feedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const service = String(fd.get('service') || '').trim();
      const notes = String(fd.get('notes') || '').trim();
      const needs = [service, notes ? `Objetivo: ${notes}` : ''].filter(Boolean);
      const url = buildWhatsAppBriefUrl({
        fullName: String(fd.get('fullName') || '').trim(),
        brand: String(fd.get('brand') || '').trim(),
        handleOrWeb: String(fd.get('handleOrWeb') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        needs,
      });
      window.open(url, '_blank', 'noopener,noreferrer');
      if (feedback) {
        feedback.textContent = '¡Listo! Abrimos WhatsApp con tu consulta prearmada. También podés escribirnos directo al +54 9 11 5859-1653.';
        feedback.classList.add('is-sent');
      }
    });
  }

  function updateActiveNav(route) {
    const activeId = route.view === 'servicio' ? 'servicios' : route.view;
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const isMatch = link.getAttribute('data-nav') === activeId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function renderCurrentRoute(scrollToTop = true) {
    const route = parseRoute(window.location.hash);
    closeMobileMenu();
    dd?.classList.remove('is-open');

    if (route.view === 'inicio') {
      document.title = `Sandos | Agencia Creativa de Marketing y Producción Audiovisual`;
      mainEl.innerHTML = renderHomeView(config);
    } else if (route.view === 'servicios') {
      document.title = `Servicios | Sandos Agency`;
      mainEl.innerHTML = renderServicesIndexView(config);
    } else if (route.view === 'servicio') {
      const svc = SERVICES.find((s) => s.slug === route.slug) || SERVICES[0];
      document.title = `${svc.title} | Sandos Agency`;
      mainEl.innerHTML = renderServiceDetailView(svc, config);
    } else if (route.view === 'sobre-nosotros') {
      document.title = `Sobre Nosotros | Sandos Agency`;
      mainEl.innerHTML = renderAboutView(config);
    } else if (route.view === 'contacto') {
      document.title = `Contacto | Sandos Agency`;
      mainEl.innerHTML = renderContactView(config, state.selectedService);
    }

    prefooterEl.innerHTML = renderPreFooterCta(config, route.view);
    updateActiveNav(route);
    initCounters();
    initReviewCarousel();
    initContactForm();

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  // Delegate dynamic clicks (video triggers, service consult buttons)
  root.addEventListener('click', (e) => {
    const videoBtn = e.target.closest('[data-open-video]');
    if (videoBtn) {
      e.preventDefault();
      openVideoModal(videoBtn.getAttribute('data-open-video'), videoBtn.getAttribute('data-video-title'));
      return;
    }

    const consultBtn = e.target.closest('[data-consult-service]');
    if (consultBtn) {
      e.preventDefault();
      state.selectedService = consultBtn.getAttribute('data-consult-service') || '';
      if (window.location.hash === '#contacto') {
        renderCurrentRoute(true);
      } else {
        window.location.hash = '#contacto';
      }
      return;
    }

    const routeLink = e.target.closest('[data-route-link]');
    if (routeLink) {
      const targetHash = routeLink.getAttribute('href');
      if (targetHash && targetHash === window.location.hash) {
        e.preventDefault();
        renderCurrentRoute(true);
      }
    }
  });

  window.addEventListener('hashchange', () => renderCurrentRoute(true));
  renderCurrentRoute(false);
}
