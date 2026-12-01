import './style.css';
import {
  BRAND,
  BRIEF_COPY,
  buildWhatsAppBriefUrl,
  COMPLEMENTARY_SERVICES,
  CONTACT_CITIES,
  CONTACT_NEEDS,
  CORE_SERVICES,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  NAV_ITEMS,
  PROCESS_CARDS,
} from '../data/sandosData.js';
import {
  SANDOS_WORDMARK_PATHS,
  SANDOS_WORDMARK_VIEWBOX,
} from '../data/sandosBrandVectors.js';

const state = {
  mobileMenuOpen: false,
  activeFilter: 'Todos',
  activeCaseId: null,
  activeStoryIndex: 0,
  lastBuiltWaUrl: '',
};

const appEl = document.getElementById('app');
const caseDialog = document.getElementById('classic-case-dialog');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const BENI_ACCENT_MAP = {
  Á: 'A',
  É: 'E',
  Í: 'I',
  Ó: 'O',
  Ú: 'U',
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ú: 'u',
};

function renderBeni(value) {
  return escapeHtml(value)
    .replace(/[ÁÉÍÓÚáéíóú]/g, (ch) => `<span class="b-acc">${BENI_ACCENT_MAP[ch]}</span>`)
    .replace(/[Ññ]/g, (ch) => `<span class="b-tilde">${ch === 'Ñ' ? 'N' : 'n'}</span>`)
    .replace(/¿/g, '<span class="b-inv-q" aria-hidden="true">?</span>')
    .replace(/°/g, '<span class="b-deg" aria-hidden="true"></span><span class="visually-hidden">°</span>');
}

function renderWordmarkSvg(className) {
  return `
    <svg class="${className}" viewBox="${SANDOS_WORDMARK_VIEWBOX}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${SANDOS_WORDMARK_PATHS.map(
        (item) => `<path d="${item.d}" fill="currentColor" fill-rule="evenodd" />`,
      ).join('')}
    </svg>
  `;
}

const PORTFOLIO_FILTERS = ['Todos', 'Producción', 'Estudio', 'Estrategia', 'Campañas'];

function renderPortfolioCards() {
  const items =
    state.activeFilter === 'Todos'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === state.activeFilter);

  return items
    .map(
      (proj, index) => `
      <article class="cl-work-card ${index === 0 && state.activeFilter === 'Todos' ? 'cl-work-card--wide' : ''}">
        <button
          type="button"
          class="cl-work-card__trigger"
          data-action="open-case"
          data-case-id="${escapeHtml(proj.id)}"
          aria-label="Ver detalle del proyecto ${escapeHtml(proj.title)}"
        >
          <figure class="cl-work-card__media">
            <img
              src="${proj.image}"
              alt="${escapeHtml(proj.subtitle)}"
              width="640"
              height="640"
              loading="lazy"
            />
            <span class="cl-work-card__badge">${escapeHtml(proj.categoryLabel)}</span>
            <span class="cl-work-card__open" aria-hidden="true">Ver caso ↗</span>
          </figure>
          <div class="cl-work-card__body">
            <h3>${renderBeni(proj.title)}</h3>
            <p>${escapeHtml(proj.subtitle)}</p>
            <div class="cl-work-card__tags">
              ${proj.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}
            </div>
          </div>
        </button>
      </article>
    `,
    )
    .join('');
}

function renderTemplate() {
  return `
    <!-- STICKY EDITORIAL HEADER -->
    <header class="cl-header">
      <div class="cl-container cl-header__inner">
        <a href="#inicio" class="cl-brand" aria-label="Sandos — Inicio">
          <img src="${BRAND.logoS2}" alt="" width="34" height="39" class="cl-brand__mark" />
          <span class="cl-brand__text">
            <strong>SANDOS</strong>
            <small>NQN + BUE</small>
          </span>
        </a>

        <nav class="cl-nav" aria-label="Navegación principal">
          <ul>
            ${NAV_ITEMS.map(
              (item) => `<li><a href="${item.href}">${escapeHtml(item.label)}</a></li>`,
            ).join('')}
          </ul>
        </nav>

        <div class="cl-header__actions">
          <a href="/" class="cl-switch-pill" aria-label="Ir a la versión interactiva con scroll animado">
            <span class="cl-switch-pill__dot" aria-hidden="true"></span>
            Versión interactiva ↗
          </a>
          <a href="#contacto" class="cl-btn cl-btn--magenta cl-btn--sm">Hablemos</a>
          <button
            type="button"
            class="cl-menu-btn"
            data-action="toggle-mobile-menu"
            aria-label="Abrir menú"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav-drawer" class="cl-mobile-nav" aria-label="Menú móvil" hidden>
        <div class="cl-container cl-mobile-nav__inner">
          <ul>
            ${NAV_ITEMS.map(
              (item) =>
                `<li><a href="${item.href}" data-action="close-mobile-menu">${escapeHtml(item.label)}</a></li>`,
            ).join('')}
          </ul>
          <div class="cl-mobile-nav__actions">
            <a href="#contacto" class="cl-btn cl-btn--magenta" data-action="close-mobile-menu">
              ${escapeHtml(BRIEF_COPY.heroCta)} →
            </a>
            <a href="/" class="cl-btn cl-btn--ghost">Ver versión interactiva ↗</a>
          </div>
        </div>
      </nav>
    </header>

    <main id="contenido">
      <!-- 01. HERO -->
      <section id="inicio" class="cl-hero">
        <div class="cl-container cl-hero__grid">
          <div class="cl-hero__copy">
            <div class="cl-eyebrow-row">
              <span class="cl-pill cl-pill--blush">NEUQUÉN + BUENOS AIRES</span>
              <span class="cl-eyebrow-note">Agencia creativa · Desde 2019</span>
            </div>

            <h1 class="cl-hero__title">
              <span class="cl-hero__line cl-hero__line--dark">${renderBeni(BRIEF_COPY.heroLines[0])}</span>
              <span class="cl-hero__line cl-hero__line--magenta">${renderBeni(BRIEF_COPY.heroLines[1])}</span>
              <span class="cl-hero__line cl-hero__line--soft">${renderBeni(BRIEF_COPY.heroLines[2])}</span>
            </h1>

            <p class="cl-hero__lead">${escapeHtml(BRIEF_COPY.heroSub)}</p>

            <div class="cl-hero__ctas">
              <a href="#contacto" class="cl-btn cl-btn--magenta cl-btn--lg">
                ${escapeHtml(BRIEF_COPY.heroCta)} →
              </a>
              <a href="#trabajos" class="cl-btn cl-btn--outline cl-btn--lg">
                Ver trabajos ↓
              </a>
            </div>
          </div>

          <div class="cl-hero__mosaic" aria-label="Producciones reales de Sandos">
            <figure class="cl-mosaic-card cl-mosaic-card--tall">
              <img
                src="/assets/ig/post-02-founders.jpg"
                alt="Equipo fundador de Sandos Agency en estudio"
                width="640"
                height="640"
                fetchpriority="high"
              />
              <figcaption>
                <span class="cl-mosaic-dot" aria-hidden="true"></span>
                Estrategia + Producción real
              </figcaption>
            </figure>

            <figure class="cl-mosaic-card cl-mosaic-card--top">
              <img
                src="/assets/ig/post-03-studio-mic.jpg"
                alt="Grabación profesional en Estudio Sandos"
                width="640"
                height="640"
                fetchpriority="high"
              />
              <figcaption>Estudio Sandos</figcaption>
            </figure>

            <figure class="cl-mosaic-card cl-mosaic-card--bottom">
              <img
                src="/assets/ig/post-01-empresa.jpg"
                alt="Cobertura audiovisual en locación en Neuquén"
                width="640"
                height="640"
              />
              <figcaption>Coberturas &amp; Campo · NQN + BUE</figcaption>
            </figure>
          </div>
        </div>

        <!-- Integrated Journey Strip -->
        <div class="cl-journey-band">
          <div class="cl-container">
            <ol class="cl-journey-list" aria-label="Recorrido integral de Sandos">
              ${BRIEF_COPY.serviceJourney
                .map(
                  (step, idx) => `
                  <li>
                    <span class="cl-journey-num">0${idx + 1}</span>
                    <span class="cl-journey-label">${escapeHtml(step.toUpperCase())}</span>
                  </li>
                `,
                )
                .join('')}
            </ol>
          </div>
        </div>
      </section>

      <!-- 02. QUIÉNES SOMOS + POSICIONAMIENTO + HISTORIA -->
      <section id="nosotros" class="cl-section cl-section--blush">
        <div class="cl-container">
          <div class="cl-section-head">
            <span class="cl-kicker">01 / QUIÉNES SOMOS</span>
            <h2 class="cl-display-h2">
              ${renderBeni('NO PUBLICAMOS POR PUBLICAR.')}
              <span class="cl-accent-magenta">${renderBeni('CADA PIEZA TIENE UN PORQUÉ.')}</span>
            </h2>
          </div>

          <div class="cl-about__grid">
            <div class="cl-about__copy">
              <blockquote class="cl-quote-banner">
                <p>“${escapeHtml(BRIEF_COPY.positioningQuote)}”</p>
              </blockquote>

              <div class="cl-prose">
                <p class="cl-prose__lead">${escapeHtml(BRIEF_COPY.aboutParagraphs[0])}</p>
                <p>${escapeHtml(BRIEF_COPY.aboutParagraphs[1])}</p>
                <p>${escapeHtml(BRIEF_COPY.aboutParagraphs[2])}</p>
              </div>

              <div class="cl-history-card">
                <span class="cl-kicker">NUESTRA HISTORIA · DESDE ${BRAND.foundedYear}</span>
                <p>${escapeHtml(BRIEF_COPY.historyParagraphs[0])} ${escapeHtml(BRIEF_COPY.historyParagraphs[1])}</p>
                <p><strong>${escapeHtml(BRIEF_COPY.historyParagraphs[2])}</strong></p>
              </div>
            </div>

            <div class="cl-about__visuals">
              <figure class="cl-photo-frame cl-photo-frame--primary">
                <img
                  src="/assets/ig/post-12-studio-dupla.jpg"
                  alt="Producción de entrevista en Estudio Sandos"
                  width="640"
                  height="640"
                  loading="lazy"
                />
              </figure>
              <div class="cl-about__subrow">
                <figure class="cl-photo-frame cl-photo-frame--secondary">
                  <img
                    src="/assets/ig/post-09-minivlog.jpg"
                    alt="Backstage de equipo Sandos en jornada de rodaje"
                    width="640"
                    height="640"
                    loading="lazy"
                  />
                </figure>
                <div class="cl-stat-tile">
                  <span class="cl-stat-tile__big">${BRAND.foundedYear}</span>
                  <span class="cl-stat-tile__label">Nacida en Neuquén. Proyectos y producciones en Neuquén y Buenos Aires.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 03. SERVICIOS INTEGRALES + COMPLEMENTARIOS -->
      <section id="servicios" class="cl-section cl-section--chalk">
        <div class="cl-container">
          <div class="cl-section-head cl-section-head--split">
            <div>
              <span class="cl-kicker">02 / SERVICIOS</span>
              <h2 class="cl-display-h2">
                ${renderBeni('SERVICIO INTEGRAL')}
                <span class="cl-accent-magenta">${renderBeni('DE PUNTA A PUNTA.')}</span>
              </h2>
            </div>
            <p class="cl-section-intro">
              ${escapeHtml(BRIEF_COPY.positioningBody)}
            </p>
          </div>

          <div class="cl-services-grid">
            ${CORE_SERVICES.map(
              (srv) => `
              <article class="cl-service-item">
                <span class="cl-service-item__num">${escapeHtml(srv.num)}</span>
                <h3>${escapeHtml(srv.title)}</h3>
                <p>${escapeHtml(srv.desc)}</p>
              </article>
            `,
            ).join('')}
          </div>

          <!-- Complementary Services -->
          <div class="cl-comp-block">
            <div class="cl-comp-block__head">
              <span class="cl-kicker">03 / PRODUCCIÓN Y COMPLEMENTOS</span>
              <h3 class="cl-sub-display">${renderBeni('SERVICIOS COMPLEMENTARIOS')}</h3>
            </div>

            <div class="cl-comp-grid">
              ${COMPLEMENTARY_SERVICES.map(
                (comp) => `
                <article class="cl-comp-card cl-comp-card--${comp.theme}">
                  <span class="cl-comp-card__eyebrow">${escapeHtml(comp.eyebrow)}</span>
                  <h4>${renderBeni(comp.title.toUpperCase())}</h4>
                  <p>${escapeHtml(comp.desc)}</p>
                </article>
              `,
              ).join('')}
            </div>
          </div>

          <!-- Geographic Coverage Banner -->
          <div class="cl-coverage-strip">
            <div class="cl-coverage-strip__copy">
              <span class="cl-pill cl-pill--yellow">COBERTURA GEOGRÁFICA</span>
              <h3>${renderBeni(BRIEF_COPY.coverageHeadline.toUpperCase())}</h3>
              <p>${escapeHtml(BRIEF_COPY.coverageBody)}</p>
            </div>
            <a href="#contacto" class="cl-btn cl-btn--yellow">Coordinar producción →</a>
          </div>
        </div>
      </section>

      <!-- 04. DIFERENCIAL + ESTUDIO SANDOS (OBSIDIAN SHOWCASE) -->
      <section id="estudio" class="cl-section cl-section--obsidian">
        <div class="cl-container">
          <div class="cl-diff-grid">
            <div>
              <span class="cl-kicker cl-kicker--yellow">04 / DIFERENCIAL</span>
              <h2 class="cl-display-h2 cl-display-h2--light">
                ${renderBeni('EL CONTENIDO ES')}
                <span class="cl-accent-yellow">${renderBeni('NUESTRA FORTALEZA.')}</span>
              </h2>
            </div>
            <div class="cl-diff-copy">
              <p class="cl-diff-copy__lead">${escapeHtml(BRIEF_COPY.differentialCopy[0])}</p>
              <p>${escapeHtml(BRIEF_COPY.differentialCopy[1])}</p>
              <p>${escapeHtml(BRIEF_COPY.differentialCopy[2])}</p>
            </div>
          </div>

          <div class="cl-formats-bar" aria-label="Formatos que producimos">
            <span class="cl-formats-bar__label">Formatos que producimos</span>
            <div class="cl-chip-cloud">
              ${BRIEF_COPY.differentialFormats
                .map((fmt) => `<span class="cl-chip cl-chip--dark">${escapeHtml(fmt)}</span>`)
                .join('')}
            </div>
          </div>

          <!-- Highlighted Estudio Sandos Block -->
          <div class="cl-studio-showcase">
            <div class="cl-studio-showcase__copy">
              <span class="cl-pill cl-pill--yellow">${escapeHtml(BRIEF_COPY.studio.eyebrow)}</span>
              <h3 class="cl-studio-showcase__title">${renderBeni(BRIEF_COPY.studio.title.toUpperCase())}</h3>
              <p class="cl-studio-showcase__desc">${escapeHtml(BRIEF_COPY.studio.desc)}</p>

              <div class="cl-studio-callout">
                <strong>${renderBeni(BRIEF_COPY.studio.tagline.toUpperCase())}</strong>
                <p>${escapeHtml(BRIEF_COPY.studio.note)}</p>
              </div>

              <div class="cl-chip-cloud">
                ${BRIEF_COPY.studio.outputs
                  .map((out) => `<span class="cl-chip cl-chip--magenta">${escapeHtml(out)}</span>`)
                  .join('')}
              </div>

              <div class="cl-studio-actions">
                <a href="#contacto" class="cl-btn cl-btn--yellow">Reservar jornada en estudio →</a>
              </div>
            </div>

            <div class="cl-studio-showcase__media">
              <figure class="cl-studio-img cl-studio-img--main">
                <img
                  src="/assets/ig/post-03-studio-mic.jpg"
                  alt="Estudio Sandos equipado con micrófonos e iluminación profesional"
                  width="640"
                  height="640"
                  loading="lazy"
                />
              </figure>
              <figure class="cl-studio-img cl-studio-img--inset">
                <img
                  src="/assets/ig/post-12-studio-dupla.jpg"
                  alt="Grabación conversacional y podcast en Estudio Sandos"
                  width="640"
                  height="640"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <!-- 05. MÉTODO EN 6 PASOS -->
      <section id="metodo" class="cl-section cl-section--chalk">
        <div class="cl-container">
          <div class="cl-section-head">
            <span class="cl-kicker">05 / MÉTODO</span>
            <h2 class="cl-display-h2">
              ${renderBeni('CÓMO')}
              <span class="cl-accent-magenta">${renderBeni('TRABAJAMOS.')}</span>
            </h2>
          </div>

          <ol class="cl-method-grid">
            ${PROCESS_CARDS.map(
              (step) => `
              <li class="cl-method-card">
                <span class="cl-method-card__num">${escapeHtml(step.num)}</span>
                <h3>${renderBeni(step.title)}</h3>
                <p>${escapeHtml(step.desc)}</p>
              </li>
            `,
            ).join('')}
          </ol>

          <div class="cl-method-closing">
            <p>${renderBeni(BRIEF_COPY.methodClosing.toUpperCase())}</p>
          </div>
        </div>
      </section>

      <!-- 06. PORTFOLIO / TRABAJOS + SECTORES -->
      <section id="trabajos" class="cl-section cl-section--blush">
        <div class="cl-container">
          <div class="cl-section-head cl-section-head--split">
            <div>
              <span class="cl-kicker">06 / PORTFOLIO &amp; TRABAJOS</span>
              <h2 class="cl-display-h2">
                ${renderBeni('TRABAJOS REALES,')}
                <span class="cl-accent-magenta">${renderBeni('MARCAS VISIBLES.')}</span>
              </h2>
            </div>
            <p class="cl-section-intro">
              ${escapeHtml(BRIEF_COPY.portfolioQuote)}
            </p>
          </div>

          <div class="cl-filter-row" role="tablist" aria-label="Filtrar trabajos por categoría">
            ${PORTFOLIO_FILTERS.map(
              (cat) => `
              <button
                type="button"
                role="tab"
                aria-selected="${cat === state.activeFilter ? 'true' : 'false'}"
                class="cl-filter-btn ${cat === state.activeFilter ? 'is-active' : ''}"
                data-action="filter-work"
                data-filter="${escapeHtml(cat)}"
              >
                ${escapeHtml(cat)}
              </button>
            `,
            ).join('')}
          </div>

          <div id="cl-portfolio-grid" class="cl-work-grid">
            ${renderPortfolioCards()}
          </div>

          <!-- Sectors & Experience -->
          <div class="cl-sectors-box">
            <div class="cl-sectors-box__head">
              <span class="cl-kicker">SECTORES &amp; EXPERIENCIA</span>
              <p>${escapeHtml(BRIEF_COPY.sectorsNote)}</p>
            </div>
            <ul class="cl-sectors-list">
              ${BRIEF_COPY.sectors
                .map((sector) => `<li>${escapeHtml(sector)}</li>`)
                .join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 07. FAQ COMPACT -->
      <section id="faq" class="cl-section cl-section--chalk cl-section--compact">
        <div class="cl-container cl-faq-layout">
          <div>
            <span class="cl-kicker">PREGUNTAS FRECUENTES</span>
            <h2 class="cl-display-h2">
              ${renderBeni('RESPUESTAS')}
              <span class="cl-accent-magenta">${renderBeni('CLARAS.')}</span>
            </h2>
          </div>

          <div class="cl-faq-list">
            ${FAQ_ITEMS.map(
              (item, idx) => `
              <details class="cl-faq-item" ${idx === 0 ? 'open' : ''}>
                <summary>
                  <span>${escapeHtml(item.q)}</span>
                  <span class="cl-faq-item__icon" aria-hidden="true">+</span>
                </summary>
                <div class="cl-faq-item__body">
                  <p>${escapeHtml(item.a)}</p>
                </div>
              </details>
            `,
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 08. CONTACTO & CIERRE COMERCIAL -->
      <section id="contacto" class="cl-section cl-section--contact">
        <div class="cl-container cl-contact-grid">
          <div class="cl-contact__info">
            <span class="cl-pill cl-pill--obsidian">07 / CONTACTO · NEUQUÉN + BUENOS AIRES</span>
            <h2 class="cl-display-h2 cl-contact__title">
              <span>${renderBeni(BRIEF_COPY.finalCtaTitle[0].toUpperCase())}</span>
              <span class="cl-contact__highlight">${renderBeni(BRIEF_COPY.finalCtaTitle[1].toUpperCase())}</span>
            </h2>
            <p class="cl-contact__sub">${escapeHtml(BRIEF_COPY.finalCtaSub)}</p>

            <div class="cl-contact__direct">
              <a
                href="${BRAND.whatsappUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="cl-btn cl-btn--dark"
              >
                Escribir directo por WhatsApp ↗
              </a>
              <a
                href="${BRAND.instagramUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="cl-link-inline"
              >
                Instagram ${BRAND.handle} ↗
              </a>
            </div>
          </div>

          <div class="cl-contact__card">
            <form id="classic-contact-form" class="cl-form" novalidate>
              <div class="cl-form__row">
                <div class="cl-field">
                  <label for="cl-fullname">Nombre y apellido *</label>
                  <input
                    id="cl-fullname"
                    name="fullName"
                    type="text"
                    autocomplete="name"
                    placeholder="Ej: Martín López"
                    required
                  />
                </div>
                <div class="cl-field">
                  <label for="cl-brand">Marca / Empresa *</label>
                  <input
                    id="cl-brand"
                    name="brand"
                    type="text"
                    autocomplete="organization"
                    placeholder="Ej: Estudio Austral"
                    required
                  />
                </div>
              </div>

              <div class="cl-form__row">
                <div class="cl-field">
                  <label for="cl-handle">Instagram o sitio web</label>
                  <input
                    id="cl-handle"
                    name="handleOrWeb"
                    type="text"
                    placeholder="@tumarca o tumarca.com.ar"
                  />
                </div>
                <div class="cl-field">
                  <label for="cl-whatsapp">WhatsApp</label>
                  <input
                    id="cl-whatsapp"
                    name="whatsapp"
                    type="tel"
                    autocomplete="tel"
                    placeholder="+54 9 299 ..."
                  />
                </div>
              </div>

              <fieldset class="cl-fieldset">
                <legend>Ciudad</legend>
                <div class="cl-choice-row">
                  ${CONTACT_CITIES.map(
                    (city, idx) => `
                    <label class="cl-choice-pill">
                      <input type="radio" name="city" value="${escapeHtml(city)}" ${idx === 0 ? 'checked' : ''} />
                      <span>${escapeHtml(city)}</span>
                    </label>
                  `,
                  ).join('')}
                </div>
              </fieldset>

              <fieldset class="cl-fieldset">
                <legend>¿Qué necesitás?</legend>
                <div class="cl-choice-row">
                  ${CONTACT_NEEDS.map(
                    (need, idx) => `
                    <label class="cl-choice-pill">
                      <input type="checkbox" name="needs" value="${escapeHtml(need)}" ${idx === 0 ? 'checked' : ''} />
                      <span>${escapeHtml(need)}</span>
                    </label>
                  `,
                  ).join('')}
                </div>
              </fieldset>

              <p id="cl-form-error" class="cl-form-error" role="alert" hidden></p>

              <button type="submit" class="cl-btn cl-btn--magenta cl-btn--full cl-btn--lg">
                ${escapeHtml(BRIEF_COPY.finalCtaBtn)} →
              </button>

              <div id="cl-form-feedback" class="cl-form-feedback" aria-live="polite" hidden>
                <p><strong>¡Listo!</strong> Armamos tu resumen para WhatsApp.</p>
                <div class="cl-form-feedback__actions">
                  <a id="cl-wa-fallback" href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="cl-btn cl-btn--dark cl-btn--sm">
                    Abrir WhatsApp ↗
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER -->
    <footer class="cl-footer">
      <div class="cl-container">
        <div class="cl-footer__top">
          <div class="cl-footer__brand">
            <img src="${BRAND.logoS2}" alt="Sandos S2" width="44" height="51" />
            <div>
              <strong>SANDOS</strong>
              <p>Agencia creativa de marketing, contenido y producción audiovisual. Neuquén + Buenos Aires.</p>
            </div>
          </div>

          <div class="cl-footer__links">
            ${NAV_ITEMS.map((item) => `<a href="${item.href}">${escapeHtml(item.label)}</a>`).join('')}
            <a href="/">Versión interactiva ↗</a>
          </div>
        </div>

        <div class="cl-footer__wordmark">
          ${renderWordmarkSvg('cl-footer__wordmark-svg')}
        </div>

        <div class="cl-footer__bottom">
          <span>© 2026 SANDOS · Desde 2019 · Neuquén + Buenos Aires</span>
          <div class="cl-footer__socials">
            <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram (${BRAND.handle})</a>
            <a href="${BRAND.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function openCaseDialog(caseId) {
  const proj = FEATURED_PROJECTS.find((p) => p.id === caseId) || FEATURED_PROJECTS[0];
  if (!proj || !caseDialog) return;

  state.activeCaseId = proj.id;
  state.activeStoryIndex = 0;

  const stories = proj.stories || [proj.image];
  document.getElementById('cl-dialog-cat').textContent = proj.categoryLabel.toUpperCase();
  document.getElementById('cl-dialog-sub').textContent = proj.subtitle;
  document.getElementById('cl-dialog-title').innerHTML = renderBeni(proj.title);
  document.getElementById('cl-dialog-desc').textContent = proj.summary;
  document.getElementById('cl-dialog-ig').href = proj.url;
  document.getElementById('cl-dialog-tags').innerHTML = proj.tags
    .map((t) => `<span class="cl-chip cl-chip--blush">${escapeHtml(t)}</span>`)
    .join('');

  const imgEl = document.getElementById('cl-dialog-img');
  imgEl.src = stories[0];
  imgEl.alt = proj.title;

  const thumbsEl = document.getElementById('cl-dialog-thumbs');
  thumbsEl.innerHTML = stories
    .map(
      (src, idx) => `
      <button
        type="button"
        class="cl-dialog__thumb ${idx === 0 ? 'is-active' : ''}"
        data-action="select-story"
        data-story-idx="${idx}"
        aria-label="Ver foto ${idx + 1} de ${escapeHtml(proj.title)}"
      >
        <img src="${src}" alt="" width="80" height="80" />
      </button>
    `,
    )
    .join('');

  caseDialog.showModal();
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      const drawer = document.getElementById('mobile-nav-drawer');
      if (drawer) drawer.hidden = !state.mobileMenuOpen;
      trigger.setAttribute('aria-expanded', state.mobileMenuOpen ? 'true' : 'false');
      trigger.classList.toggle('is-open', state.mobileMenuOpen);
    } else if (action === 'close-mobile-menu') {
      state.mobileMenuOpen = false;
      const drawer = document.getElementById('mobile-nav-drawer');
      const btn = document.querySelector('[data-action="toggle-mobile-menu"]');
      if (drawer) drawer.hidden = true;
      btn?.setAttribute('aria-expanded', 'false');
      btn?.classList.remove('is-open');
    } else if (action === 'filter-work') {
      const nextFilter = trigger.dataset.filter || 'Todos';
      state.activeFilter = nextFilter;
      document.querySelectorAll('.cl-filter-btn').forEach((btn) => {
        const active = btn.dataset.filter === nextFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      const grid = document.getElementById('cl-portfolio-grid');
      if (grid) grid.innerHTML = renderPortfolioCards();
    } else if (action === 'open-case') {
      openCaseDialog(trigger.dataset.caseId);
    } else if (action === 'select-story') {
      const idx = Number(trigger.dataset.storyIdx);
      const proj = FEATURED_PROJECTS.find((p) => p.id === state.activeCaseId);
      const stories = proj?.stories || [];
      if (!Number.isNaN(idx) && stories[idx]) {
        state.activeStoryIndex = idx;
        const imgEl = document.getElementById('cl-dialog-img');
        if (imgEl) imgEl.src = stories[idx];
        document.querySelectorAll('.cl-dialog__thumb').forEach((btn, i) => {
          btn.classList.toggle('is-active', i === idx);
        });
      }
    } else if (action === 'dialog-to-contact') {
      caseDialog?.close();
    }
  });

  const form = document.getElementById('classic-contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const errorEl = document.getElementById('cl-form-error');
    const feedbackEl = document.getElementById('cl-form-feedback');
    const fallbackLink = document.getElementById('cl-wa-fallback');

    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '').trim();
    const brand = String(formData.get('brand') || '').trim();

    if (!fullName || !brand) {
      if (errorEl) {
        errorEl.textContent = 'Completá tu nombre y el nombre de tu marca o empresa para continuar.';
        errorEl.hidden = false;
      }
      if (!fullName) form.querySelector('#cl-fullname')?.focus();
      else form.querySelector('#cl-brand')?.focus();
      return;
    }

    if (errorEl) errorEl.hidden = true;

    const waUrl = buildWhatsAppBriefUrl({
      fullName,
      brand,
      handleOrWeb: String(formData.get('handleOrWeb') || '').trim(),
      whatsapp: String(formData.get('whatsapp') || '').trim(),
      city: String(formData.get('city') || '').trim(),
      needs: formData.getAll('needs').map(String),
    });

    state.lastBuiltWaUrl = waUrl;
    if (fallbackLink) fallbackLink.href = waUrl;
    if (feedbackEl) feedbackEl.hidden = false;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  if (caseDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    caseDialog.addEventListener('click', (event) => {
      if (event.target !== caseDialog) return;
      const rect = caseDialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) caseDialog.close();
    });
  }
}

appEl.innerHTML = renderTemplate();
bindEvents();
