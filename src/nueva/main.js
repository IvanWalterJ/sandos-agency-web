import './style.css';
import {
  BRAND,
  CONTACT_CITIES,
  CONTACT_NEEDS,
  NUEVA_NAV,
  HERO_DATA,
  PROBLEM_DATA,
  SOLUTION_DATA,
  SERVICES_DATA,
  REEL_SHOWCASE_DATA,
  RESULTS_BENTO_DATA,
  PROCESS_DATA,
  TESTIMONIALS_DATA,
  MODALITIES_DATA,
  FAQ_DATA,
  ECOSYSTEM_DATA,
  FINAL_CTA_DATA,
  buildWhatsAppBriefUrl,
} from './data.js';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

const ICONS = {
  arrowUpRight: `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>`,
  spark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  trend: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.5 11.7L13 4.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  eye: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/></svg>`,
  verified: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.18"/><path d="M8.4 12.4l2.3 2.3 4.9-5.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

const TOOL_SVGS = {
  instagram: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>`,
  reels: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M8.5 4l2.2 5M14.5 4l2.2 5" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 12.2l4.4 2.4-4.4 2.4v-4.8Z" fill="currentColor"/></svg>`,
  studio: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.2M9 21.2h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  meta: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 14.2C4 10 6.5 7 9.1 7c1.9 0 3.1 1.7 4.2 3.8l.4.8c1.1 2.1 2.2 3.7 3.9 3.7 1.4 0 2.4-1.2 2.4-2.9 0-3-2-5.4-4.4-5.4-1.7 0-2.9 1.2-4 3.2l-.7 1.3c-1.2 2.2-2.4 3.8-4.2 3.8-1.5 0-2.7-1.1-2.7-1.1Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  google: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h4.6a4 4 0 0 1-1.7 2.6v2.2h2.8c1.6-1.5 2.5-3.8 2.5-6.5Z" fill="currentColor" fill-opacity="0.88"/><path d="M12 20.5c2.3 0 4.2-.8 5.6-2.1l-2.8-2.2c-.8.5-1.7.8-2.8.8-2.2 0-4-1.5-4.7-3.5H4.4v2.3A8.5 8.5 0 0 0 12 20.5Z" stroke="currentColor" stroke-width="1.5"/><path d="M7.3 13.5a5.1 5.1 0 0 1 0-3V8.2H4.4a8.5 8.5 0 0 0 0 7.6l2.9-2.3Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 7c1.3 0 2.4.4 3.3 1.3l2.4-2.4A8.4 8.4 0 0 0 4.4 8.2l2.9 2.3C8 8.5 9.8 7 12 7Z" stroke="currentColor" stroke-width="1.5"/></svg>`,
  tiktok: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 4v10.2a3.7 3.7 0 1 1-3-3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 4c.9 2.5 2.7 4 5.2 4.3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  drone: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="6.2" cy="6.2" r="2.7" stroke="currentColor" stroke-width="1.6"/><circle cx="17.8" cy="6.2" r="2.7" stroke="currentColor" stroke-width="1.6"/><circle cx="6.2" cy="17.8" r="2.7" stroke="currentColor" stroke-width="1.6"/><circle cx="17.8" cy="17.8" r="2.7" stroke="currentColor" stroke-width="1.6"/><path d="M8.3 8.3l2.2 2.2M15.7 8.3l-2.2 2.2M8.3 15.7l2.2-2.2M15.7 15.7l-2.2-2.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1.2" fill="currentColor"/></svg>`,
  web: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M3 9h18M7 6.8h.01M10 6.8h.01" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M9.5 13l-2 1.8 2 1.8M14.5 13l2 1.8-2 1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function renderButtonHtml({ label, variant = 'cc-btn-primary', size = '', extraClass = '', attrs = '', withArrow = true }) {
  const safeLabel = escapeHtml(label);
  const classes = ['cc-btn', variant, size, extraClass].filter(Boolean).join(' ');
  const arrowMarkup = withArrow ? `<span class="cc-btn-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>` : '';
  return `
    <button type="button" class="${classes}" ${attrs}>
      <span class="cc-btn-text-wrap">
        <span class="cc-btn-text">${safeLabel}</span>
        <span class="cc-btn-text" aria-hidden="true">${safeLabel}</span>
      </span>
      ${arrowMarkup}
    </button>
  `;
}

/* ==========================================================================
   HEADER & MOBILE NAVIGATION
   ========================================================================== */

function initHeader() {
  const header = document.getElementById('cc-header');
  const nav = document.getElementById('cc-nav-links');
  const mobileLinks = document.getElementById('cc-mobile-links');
  const burger = document.getElementById('cc-burger');
  const drawer = document.getElementById('cc-mobile-drawer');

  if (nav) {
    nav.innerHTML = NUEVA_NAV.map(
      (item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
    ).join('');
  }

  if (mobileLinks) {
    mobileLinks.innerHTML = `
      ${NUEVA_NAV.map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join('')}
      <div style="padding-top: 8px;">
        ${renderButtonHtml({
          label: 'Empezar proyecto',
          variant: 'cc-btn-primary',
          extraClass: 'cc-btn-block',
          attrs: 'data-open-brief',
        })}
      </div>
    `;
  }

  const updateScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  const setDrawerOpen = (open) => {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    drawer.hidden = !open;
  };

  burger?.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isOpen);
  });

  drawer?.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
    }
  });
}

/* ==========================================================================
   1. HERO COPY + 3D PERSPECTIVE CYLINDER CAROUSEL
   ========================================================================== */

function initHero() {
  const pill = document.getElementById('cc-trust-pill');
  if (pill) {
    pill.innerHTML = `<span class="cc-pill-dot" aria-hidden="true"></span><span>${escapeHtml(HERO_DATA.trustPill)}</span>`;
  }

  const title = document.getElementById('cc-hero-title');
  if (title) {
    title.innerHTML = `${escapeHtml(HERO_DATA.headlineBefore)}<span class="cc-gradient-accent">${escapeHtml(HERO_DATA.headlineAccent)}</span>`;
  }

  setText('cc-hero-sub', HERO_DATA.subcopy);
  setText('cc-hero-cta-1', HERO_DATA.primaryCta);
  setText('cc-hero-cta-1-dup', HERO_DATA.primaryCta);
  setText('cc-hero-cta-2', HERO_DATA.secondaryCta);
  setText('cc-hero-cta-2-dup', HERO_DATA.secondaryCta);

  const tagsEl = document.getElementById('cc-hero-tags');
  if (tagsEl) {
    tagsEl.innerHTML = HERO_DATA.tags
      .map((tag, idx) => {
        const iconSvg = ICONS[tag.icon] || ICONS.spark;
        const diamond = idx < HERO_DATA.tags.length - 1 ? `<span class="cc-tag-diamond" aria-hidden="true"></span>` : '';
        return `
          <div class="cc-tag-item">
            <span class="cc-tag-icon" aria-hidden="true">${iconSvg}</span>
            <span>${escapeHtml(tag.label)}</span>
          </div>
          ${diamond}
        `;
      })
      .join('');
  }

  initHeroCylinder();
}

function initHeroCylinder() {
  const stage = document.getElementById('cc-carousel-stage');
  const cylinder = document.getElementById('cc-cylinder');
  if (!stage || !cylinder) return;

  const baseItems = HERO_DATA.carouselItems;
  const items = [...baseItems, ...baseItems.slice(0, 5)];
  const count = items.length;
  const angleStep = 360 / count;

  cylinder.innerHTML = items
    .map(
      (item, index) => `
      <article
        class="cc-cyl-card"
        role="button"
        tabindex="0"
        data-cyl-index="${index}"
        aria-label="Explorar ${escapeHtml(item.title)} — ${escapeHtml(item.tag)}"
      >
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="eager" draggable="false" />
        <span class="cc-cyl-badge">${escapeHtml(item.metric)}</span>
        <div class="cc-cyl-meta">
          <span class="cc-cyl-tag">${escapeHtml(item.tag)}</span>
          <h3 class="cc-cyl-title">${escapeHtml(item.title)}</h3>
        </div>
      </article>
    `
    )
    .join('');

  const cards = Array.from(cylinder.querySelectorAll('.cc-cyl-card'));
  let radius = 330;

  const layoutCylinder = () => {
    const cardWidth = cylinder.offsetWidth || 220;
    const minRadius = Math.round(cardWidth / (2 * Math.tan(Math.PI / count)));
    radius = minRadius + (window.innerWidth < 780 ? 32 : 76);

    cards.forEach((card, i) => {
      const cardAngle = i * angleStep;
      card.style.transform = `rotateY(${cardAngle}deg) translateZ(${radius}px)`;
    });
  };

  layoutCylinder();
  window.addEventListener('resize', layoutCylinder, { passive: true });

  let rotation = 0;
  let velocity = 0;
  let isDragging = false;
  let isHovering = false;
  let startX = 0;
  let lastX = 0;
  let totalDragDistance = 0;
  let activePointerId = null;

  const applyTransform = () => {
    const zPush = -radius + (window.innerWidth < 780 ? 32 : 58);
    cylinder.style.transform = `translateZ(${zPush}px) rotateY(${rotation}deg)`;
  };

  stage.addEventListener('pointerenter', () => {
    isHovering = true;
  });

  stage.addEventListener('pointerleave', () => {
    isHovering = false;
  });

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    activePointerId = e.pointerId;
    startX = e.clientX;
    lastX = e.clientX;
    totalDragDistance = 0;
    velocity = 0;
    stage.classList.add('is-dragging');
    stage.setPointerCapture?.(e.pointerId);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    totalDragDistance += Math.abs(dx);
    const deltaAngle = dx * 0.28;
    rotation += deltaAngle;
    velocity = deltaAngle;
    applyTransform();
  });

  const endDrag = (e) => {
    if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
    isDragging = false;
    stage.classList.remove('is-dragging');
    if (activePointerId !== null && stage.hasPointerCapture?.(activePointerId)) {
      stage.releasePointerCapture(activePointerId);
    }
    activePointerId = null;

    if (totalDragDistance < 8) {
      const targetCard = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cc-cyl-card');
      if (targetCard) {
        const idx = Number(targetCard.dataset.cylIndex);
        openCarouselItemModal(items[idx]);
      }
    }
  };

  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  cards.forEach((card, idx) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCarouselItemModal(items[idx]);
      }
    });
  });

  let lastFrameTime = performance.now();
  const tick = (now) => {
    const dt = Math.min((now - lastFrameTime) / 16.67, 2.5);
    lastFrameTime = now;

    const modalOpen = Boolean(document.querySelector('dialog[open]'));
    if (!isDragging && !modalOpen) {
      if (Math.abs(velocity) > 0.02) {
        rotation += velocity * dt;
        velocity *= Math.pow(0.93, dt);
      } else if (!REDUCED_MOTION) {
        const autoSpeed = isHovering ? -0.045 : -0.14;
        rotation += autoSpeed * dt;
      }
      applyTransform();
    }

    requestAnimationFrame(tick);
  };

  applyTransform();
  requestAnimationFrame(tick);
}

/* ==========================================================================
   2. THE PROBLEM SECTION — 3 ANIMATED DIAGNOSTIC WIDGETS
   ========================================================================== */

function renderProblem() {
  setText('cc-problem-eyebrow', PROBLEM_DATA.eyebrow);
  setText('cc-problem-title', PROBLEM_DATA.headline);
  setText('cc-problem-sub', PROBLEM_DATA.subcopy);

  const grid = document.getElementById('cc-problem-grid');
  if (!grid) return;

  grid.innerHTML = PROBLEM_DATA.cards
    .map((card, index) => {
      let widgetHtml = '';

      if (card.id === 'retention') {
        widgetHtml = `
          <div class="cc-widget-box">
            <div class="cc-widget-top">
              <span>${escapeHtml(card.metricLabel)}</span>
              <span class="cc-chip-danger">${escapeHtml(card.metricValue)} · ${escapeHtml(card.metricNote)}</span>
            </div>
            <svg class="cc-chart-svg" viewBox="0 0 300 100" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="ccDropArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#db3c8a" stop-opacity="0.34"/>
                  <stop offset="100%" stop-color="#db3c8a" stop-opacity="0"/>
                </linearGradient>
                <linearGradient id="ccDropStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#f68cc1"/>
                  <stop offset="55%" stop-color="#db3c8a"/>
                  <stop offset="100%" stop-color="#db3c8a" stop-opacity="0.35"/>
                </linearGradient>
              </defs>
              <line x1="0" y1="24" x2="300" y2="24" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>
              <line x1="0" y1="56" x2="300" y2="56" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>
              <line x1="0" y1="86" x2="300" y2="86" stroke="rgba(255,255,255,0.06)" stroke-dasharray="4 4"/>
              <path d="M4 16 C 48 16, 62 34, 108 54 C 154 74, 212 78, 296 86 L 296 98 L 4 98 Z" fill="url(#ccDropArea)"/>
              <path class="cc-chart-line" d="M4 16 C 48 16, 62 34, 108 54 C 154 74, 212 78, 296 86" stroke="url(#ccDropStroke)" stroke-width="2.8" stroke-linecap="round"/>
              <circle cx="108" cy="54" r="4.5" fill="#f25aa4" stroke="#ffffff" stroke-width="1.6"/>
            </svg>
            <span class="cc-drop-pill">${escapeHtml(card.dropBadge)}</span>
            <div class="cc-chart-months">
              ${card.months.map((m) => `<span>${escapeHtml(m)}</span>`).join('')}
            </div>
          </div>
        `;
      } else if (card.id === 'vanity') {
        widgetHtml = `
          <div class="cc-widget-box">
            <div class="cc-widget-top">
              <span>Vanidad vs. conversión</span>
              <span class="cc-chip-danger">Desconectado</span>
            </div>
            <div class="cc-vanity-stack">
              <div class="cc-vanity-row">
                <div class="cc-vanity-head">
                  <span>Likes y vistas sueltas</span>
                  <strong>${escapeHtml(card.vanityLikes)}</strong>
                </div>
                <div class="cc-vanity-bar">
                  <div class="cc-vanity-fill cc-vanity-fill-high"></div>
                </div>
              </div>
              <div class="cc-vanity-row">
                <div class="cc-vanity-head">
                  <span>Consultas reales</span>
                  <strong>${escapeHtml(card.realLeads)}</strong>
                </div>
                <div class="cc-vanity-bar">
                  <div class="cc-vanity-fill cc-vanity-fill-low"></div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        widgetHtml = `
          <div class="cc-widget-box">
            <div class="cc-widget-top">
              <span>Ritmo de publicación</span>
              <span class="cc-chip-danger">Improvisado</span>
            </div>
            <div class="cc-cal-days">
              ${card.days
                .map(
                  (d) => `
                <div class="cc-cal-day ${d.active ? 'is-active' : ''}">
                  <span>${escapeHtml(d.day)}</span>
                  <span aria-hidden="true"></span>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="cc-cal-foot">
              <span><strong>${escapeHtml(card.outputCount)}</strong> ${escapeHtml(card.outputLabel)}</span>
              <strong>${escapeHtml(card.outputPercent)}</strong>
            </div>
          </div>
        `;
      }

      return `
        <article class="cc-glass-card cc-problem-card cc-reveal" data-reveal style="--stagger:${index * 90}ms">
          ${widgetHtml}
          <div class="cc-problem-copy">
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.desc)}</p>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   3. HOW WE FIX IT + ANIMATED KPI COUNTERS
   ========================================================================== */

function renderSolution() {
  setText('cc-solution-eyebrow', SOLUTION_DATA.eyebrow);
  setText('cc-solution-title', SOLUTION_DATA.headline);
  setText('cc-solution-sub', SOLUTION_DATA.subcopy);

  const grid = document.getElementById('cc-kpi-grid');
  if (!grid) return;

  grid.innerHTML = SOLUTION_DATA.kpis
    .map((kpi, index) => {
      const prefix = kpi.prefix || '';
      const suffix = kpi.suffix || '';
      const decimals = kpi.decimals || 0;
      const initialVal = REDUCED_MOTION
        ? `${prefix}${Number(kpi.target).toFixed(decimals)}${suffix}`
        : `${prefix}${Number(0).toFixed(decimals)}${suffix}`;

      return `
        <article class="cc-glass-card cc-kpi-card cc-reveal" data-reveal style="--stagger:${index * 80}ms">
          <span class="cc-kpi-label">${escapeHtml(kpi.label)}</span>
          <div
            class="cc-kpi-number"
            data-kpi-target="${kpi.target}"
            data-kpi-decimals="${decimals}"
            data-kpi-prefix="${escapeHtml(prefix)}"
            data-kpi-suffix="${escapeHtml(suffix)}"
          >${escapeHtml(initialVal)}</div>
          <p class="cc-kpi-desc">${escapeHtml(kpi.desc)}</p>
        </article>
      `;
    })
    .join('');

  if (REDUCED_MOTION) return;

  const counters = grid.querySelectorAll('.cc-kpi-number');
  if (!('IntersectionObserver' in window)) {
    counters.forEach((el) => {
      const prefix = el.dataset.kpiPrefix || '';
      const suffix = el.dataset.kpiSuffix || '';
      const decimals = Number(el.dataset.kpiDecimals || 0);
      el.textContent = `${prefix}${Number(el.dataset.kpiTarget).toFixed(decimals)}${suffix}`;
    });
    return;
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        counterObserver.unobserve(el);

        const target = Number(el.dataset.kpiTarget);
        const decimals = Number(el.dataset.kpiDecimals || 0);
        const prefix = el.dataset.kpiPrefix || '';
        const suffix = el.dataset.kpiSuffix || '';
        const duration = 1250;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
          }
        };

        requestAnimationFrame(step);
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((el) => counterObserver.observe(el));
}

/* ==========================================================================
   4. SERVICES WITH 3D SMOKED-GLASS ICONS + ESTUDIO SPOTLIGHT
   ========================================================================== */

function renderServices() {
  setText('cc-services-eyebrow', SERVICES_DATA.eyebrow);
  setText('cc-services-title', SERVICES_DATA.headline);
  setText('cc-services-sub', SERVICES_DATA.subcopy);

  const grid = document.getElementById('cc-services-grid');
  if (grid) {
    grid.innerHTML = SERVICES_DATA.cards
      .map(
        (service, index) => `
        <article class="cc-glass-card cc-service-card cc-reveal" data-reveal style="--stagger:${index * 70}ms">
          <div class="cc-service-icon-wrap">
            <img
              src="${escapeHtml(service.icon)}"
              alt="${escapeHtml(service.title)}"
              class="cc-service-icon"
              width="88"
              height="88"
              loading="lazy"
            />
          </div>
          <span class="cc-service-tag">${escapeHtml(service.tag)}</span>
          <h3>${escapeHtml(service.title)}</h3>
          <p>${escapeHtml(service.desc)}</p>
          <ul class="cc-service-bullets">
            ${service.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  const grow = document.getElementById('cc-grow-card');
  if (grow) {
    const s = SERVICES_DATA.spotlight;
    grow.innerHTML = `
      <div class="cc-grow-left">
        <span class="cc-eyebrow">${escapeHtml(s.eyebrow)}</span>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.desc)}</p>
        ${renderButtonHtml({
          label: s.cta,
          variant: 'cc-btn-primary',
          size: 'cc-btn-lg',
          attrs: 'data-open-brief data-preset-need="Estudio / entrevistas / podcast"',
        })}
      </div>
      <div class="cc-grow-pillars">
        ${s.pillars
          .map(
            (pillar) => `
          <div class="cc-grow-pillar">
            <h4>${escapeHtml(pillar.title)}</h4>
            <p>${escapeHtml(pillar.desc)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }
}

/* ==========================================================================
   5. CLIENT RESULTS — CONTINUOUS VERTICAL REEL MARQUEE
   ========================================================================== */

function renderReelsMarquee() {
  setText('cc-reels-eyebrow', REEL_SHOWCASE_DATA.eyebrow);
  setText('cc-reels-title', REEL_SHOWCASE_DATA.headline);
  setText('cc-reels-sub', REEL_SHOWCASE_DATA.subcopy);

  const track = document.getElementById('cc-reels-track');
  if (!track) return;

  const items = REEL_SHOWCASE_DATA.items;
  const doubled = [...items, ...items];

  track.innerHTML = doubled
    .map(
      (item, idx) => `
      <button
        type="button"
        class="cc-reel-card"
        data-reel-id="${escapeHtml(item.id)}"
        aria-label="Ver detalle de ${escapeHtml(item.client)} — ${escapeHtml(item.highlight)}"
        ${idx >= items.length ? 'aria-hidden="true" tabindex="-1"' : ''}
      >
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.client)}" decoding="async" />
        <div class="cc-reel-scrim" aria-hidden="true"></div>
        <div class="cc-reel-top">
          <span class="cc-reel-views">${ICONS.eye}<span>${escapeHtml(item.views)}</span></span>
          <span class="cc-reel-play" aria-hidden="true">${ICONS.play}</span>
        </div>
        <div class="cc-reel-info">
          <div class="cc-reel-highlight">${escapeHtml(item.highlight)}</div>
          <p class="cc-reel-summary">${escapeHtml(item.summary)}</p>
          <span class="cc-reel-client">${ICONS.verified}<span>${escapeHtml(item.client)}</span></span>
        </div>
      </button>
    `
    )
    .join('');

  track.addEventListener('click', (e) => {
    const btn = e.target.closest('.cc-reel-card');
    if (!btn) return;
    const item = items.find((entry) => entry.id === btn.dataset.reelId);
    if (item) openReelLightbox(item);
  });
}

/* ==========================================================================
   6. RESULTS BENTO BY SECTOR
   ========================================================================== */

function renderResultsBento() {
  setText('cc-results-eyebrow', RESULTS_BENTO_DATA.eyebrow);
  setText('cc-results-title', RESULTS_BENTO_DATA.headline);
  setText('cc-results-sub', RESULTS_BENTO_DATA.subcopy);

  const grid = document.getElementById('cc-results-grid');
  if (!grid) return;

  grid.innerHTML = RESULTS_BENTO_DATA.cards
    .map((card, index) => {
      const spanClass = card.span === 'wide' ? 'is-wide' : 'is-third';
      const bgHtml = card.image
        ? `<img src="${escapeHtml(card.image)}" alt="" class="cc-bento-bg" loading="lazy" aria-hidden="true" />`
        : '';

      return `
        <article class="cc-glass-card cc-bento-card ${spanClass} cc-reveal" data-reveal style="--stagger:${index * 70}ms">
          ${bgHtml}
          <span class="cc-bento-client">${ICONS.verified}<span>${escapeHtml(card.client)}</span></span>
          <h3 class="cc-bento-metric">${escapeHtml(card.metric)}</h3>
          <p class="cc-bento-desc">${escapeHtml(card.desc)}</p>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   7. PROCESS WE FOLLOW (INTERACTIVE BEFORE / AFTER + 6-STEP PIPELINE)
   ========================================================================== */

function renderProcess() {
  setText('cc-process-eyebrow', PROCESS_DATA.eyebrow);
  setText('cc-process-title', PROCESS_DATA.headline);
  setText('cc-process-sub', PROCESS_DATA.subcopy);

  const grid = document.getElementById('cc-process-grid');
  if (grid) {
    grid.innerHTML = PROCESS_DATA.steps
      .map((step, index) => {
        let visualHtml = '';

        if (step.chips) {
          visualHtml = `
            <div class="cc-process-visual">
              <div class="cc-step-chips">
                ${step.chips
                  .map((chip, cIdx) => {
                    const mod = cIdx === 0 ? 'is-accent' : cIdx === 2 ? 'is-gold' : '';
                    return `<span class="cc-mini-chip ${mod}">${escapeHtml(chip)}</span>`;
                  })
                  .join('')}
              </div>
              <div class="cc-notif-card">
                <span>Objetivo comercial definido</span>
                <strong>Listo para grabar</strong>
              </div>
            </div>
          `;
        } else if (step.beforeAfter) {
          visualHtml = `
            <div class="cc-process-visual" data-ba-widget>
              <div class="cc-ba-toggle" role="tablist" aria-label="Comparativa crudo vs editado">
                <button type="button" class="cc-ba-btn" role="tab" aria-selected="false" data-ba-mode="before">Crudo</button>
                <button type="button" class="cc-ba-btn is-active" role="tab" aria-selected="true" data-ba-mode="after">Editado Sandos</button>
              </div>
              <div class="cc-ba-screen is-after" data-ba-screen>
                <div class="cc-ba-status" data-ba-status>Gancho 0-3s · Subtítulos · Color &amp; Ritmo</div>
                <div class="cc-step-chips" data-ba-tags>
                  <span class="cc-mini-chip is-accent">74% retención</span>
                  <span class="cc-mini-chip is-gold">CTA claro</span>
                </div>
              </div>
            </div>
          `;
        } else if (step.results) {
          visualHtml = `
            <div class="cc-process-visual">
              ${step.results
                .map(
                  (r) => `
                <div class="cc-notif-card">
                  <span>${escapeHtml(r.label)}</span>
                  <strong>${escapeHtml(r.value)}</strong>
                </div>
              `
                )
                .join('')}
            </div>
          `;
        }

        return `
          <article class="cc-glass-card cc-process-card cc-reveal" data-reveal style="--stagger:${index * 90}ms">
            <div class="cc-process-top">
              <span class="cc-step-badge">${escapeHtml(step.num)}</span>
              <span class="cc-mini-chip">Etapa ${escapeHtml(step.num)}</span>
            </div>
            ${visualHtml}
            <div class="cc-process-copy">
              <h3>${escapeHtml(step.title)}</h3>
              <p>${escapeHtml(step.desc)}</p>
            </div>
          </article>
        `;
      })
      .join('');

    const baWidget = grid.querySelector('[data-ba-widget]');
    if (baWidget) {
      const buttons = baWidget.querySelectorAll('[data-ba-mode]');
      const screen = baWidget.querySelector('[data-ba-screen]');
      const status = baWidget.querySelector('[data-ba-status]');
      const tags = baWidget.querySelector('[data-ba-tags]');

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const isAfter = btn.dataset.baMode === 'after';
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          screen?.classList.toggle('is-after', isAfter);
          if (status) {
            status.textContent = isAfter
              ? 'Gancho 0-3s · Subtítulos · Color & Ritmo'
              : 'Video sin guion · Sin ritmo · Sin foco comercial';
          }
          if (tags) {
            tags.innerHTML = isAfter
              ? `<span class="cc-mini-chip is-accent">74% retención</span><span class="cc-mini-chip is-gold">CTA claro</span>`
              : `<span class="cc-mini-chip">18% retención</span><span class="cc-mini-chip">Sin consultas</span>`;
          }
        });
      });
    }
  }

  const pipeline = document.getElementById('cc-pipeline-strip');
  if (pipeline) {
    pipeline.innerHTML = PROCESS_DATA.fullPipeline
      .map((item, idx) => {
        const arrow = idx < PROCESS_DATA.fullPipeline.length - 1 ? `<span class="cc-pipe-arrow" aria-hidden="true">→</span>` : '';
        return `<span class="cc-pipe-step">${escapeHtml(item)}</span>${arrow}`;
      })
      .join('');
  }
}

/* ==========================================================================
   8. TESTIMONIALS SHOWCASE
   ========================================================================== */

function renderTestimonials() {
  setText('cc-test-eyebrow', TESTIMONIALS_DATA.eyebrow);
  setText('cc-test-title', TESTIMONIALS_DATA.headline);
  setText('cc-test-sub', TESTIMONIALS_DATA.subcopy);

  const shell = document.getElementById('cc-test-shell');
  if (!shell) return;

  const items = TESTIMONIALS_DATA.items;
  let current = 0;

  const paint = () => {
    const item = items[current];
    shell.innerHTML = `
      <div class="cc-test-grid">
        <div class="cc-test-stats">
          <div class="cc-test-stat-box">
            <div class="cc-test-stat-val">${escapeHtml(item.stat1Value)}</div>
            <div class="cc-test-stat-lbl">${escapeHtml(item.stat1Label)}</div>
          </div>
          <div class="cc-test-stat-box">
            <div class="cc-test-stat-val">${escapeHtml(item.stat2Value)}</div>
            <div class="cc-test-stat-lbl">${escapeHtml(item.stat2Label)}</div>
          </div>
        </div>
        <div class="cc-test-quote-box">
          <span class="cc-test-brand">${escapeHtml(item.brand)}</span>
          <blockquote class="cc-test-quote">${escapeHtml(item.quote)}</blockquote>
          <div class="cc-test-foot">
            <div class="cc-test-author">
              <strong>${escapeHtml(item.author)}</strong>
              <span>${escapeHtml(item.role)}</span>
            </div>
            <div class="cc-test-controls">
              <span style="font-size:12.5px;color:var(--text-muted);margin-right:4px;">${current + 1} / ${items.length}</span>
              <button type="button" class="cc-icon-btn" data-test-prev aria-label="Testimonio anterior">${ICONS.chevronLeft}</button>
              <button type="button" class="cc-icon-btn" data-test-next aria-label="Siguiente testimonio">${ICONS.chevronRight}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    shell.querySelector('[data-test-prev]')?.addEventListener('click', () => {
      current = (current - 1 + items.length) % items.length;
      paint();
    });
    shell.querySelector('[data-test-next]')?.addEventListener('click', () => {
      current = (current + 1) % items.length;
      paint();
    });
  };

  paint();
}

/* ==========================================================================
   9. WORK MODALITIES (3 GLASS CARDS — NO PUBLIC PRICES)
   ========================================================================== */

function renderModalities() {
  setText('cc-plans-eyebrow', MODALITIES_DATA.eyebrow);
  setText('cc-plans-title', MODALITIES_DATA.headline);
  setText('cc-plans-sub', MODALITIES_DATA.subcopy);

  const grid = document.getElementById('cc-plans-grid');
  if (!grid) return;

  grid.innerHTML = MODALITIES_DATA.plans
    .map((plan, index) => {
      const btnVariant = plan.featured ? 'cc-btn-primary' : 'cc-btn-glass';
      return `
        <article class="cc-glass-card cc-plan-card ${plan.featured ? 'is-featured' : ''} cc-reveal" data-reveal style="--stagger:${index * 90}ms">
          <span class="cc-plan-badge">${escapeHtml(plan.badge)}</span>
          <div>
            <h3 class="cc-plan-name">${escapeHtml(plan.name)}</h3>
            <p class="cc-plan-tagline">${escapeHtml(plan.tagline)}</p>
          </div>
          <div class="cc-plan-divider" aria-hidden="true"></div>
          <ul class="cc-plan-list">
            ${plan.features
              .map(
                (feat) => `
              <li>
                <span class="cc-check-icon" aria-hidden="true">${ICONS.check}</span>
                <span>${escapeHtml(feat)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
          ${renderButtonHtml({
            label: plan.cta,
            variant: btnVariant,
            size: 'cc-btn-lg',
            extraClass: 'cc-btn-block',
            attrs: `data-open-brief data-preset-need="${escapeHtml(plan.needPreset)}"`,
          })}
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   10. FAQ ACCORDION
   ========================================================================== */

function renderFaq() {
  setText('cc-faq-eyebrow', FAQ_DATA.eyebrow);
  setText('cc-faq-title', FAQ_DATA.headline);
  setText('cc-faq-sub', FAQ_DATA.subcopy);

  const list = document.getElementById('cc-faq-list');
  if (!list) return;

  list.innerHTML = FAQ_DATA.items
    .map((item, idx) => {
      const open = idx === 0;
      const panelId = `cc-faq-panel-${idx}`;
      return `
        <div class="cc-faq-item ${open ? 'is-open' : ''}">
          <button
            type="button"
            class="cc-faq-trigger"
            aria-expanded="${open}"
            aria-controls="${panelId}"
          >
            <span>${escapeHtml(item.q)}</span>
            <span class="cc-faq-plus" aria-hidden="true">${ICONS.plus}</span>
          </button>
          <div class="cc-faq-panel" id="${panelId}" role="region">
            <div>
              <p>${escapeHtml(item.a)}</p>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  list.addEventListener('click', (e) => {
    const trigger = e.target.closest('.cc-faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.cc-faq-item');
    if (!item) return;

    const wasOpen = item.classList.contains('is-open');
    list.querySelectorAll('.cc-faq-item').forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.cc-faq-trigger')?.setAttribute('aria-expanded', 'false');
    });

    if (!wasOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ==========================================================================
   11. GLOSSY GLASS PLATFORMS & TOOLS TICKER
   ========================================================================== */

function renderEcosystem() {
  setText('cc-eco-eyebrow', ECOSYSTEM_DATA.eyebrow);
  setText('cc-eco-title', ECOSYSTEM_DATA.headline);
  setText('cc-eco-sub', ECOSYSTEM_DATA.subcopy);

  const track = document.getElementById('cc-eco-track');
  if (!track) return;

  const tools = ECOSYSTEM_DATA.tools;
  const doubled = [...tools, ...tools];

  track.innerHTML = doubled
    .map(
      (tool, idx) => `
      <div class="cc-tool-tile" ${idx >= tools.length ? 'aria-hidden="true"' : ''}>
        <div class="cc-tool-squircle" style="--tool-accent: ${escapeHtml(tool.accent)}">
          ${TOOL_SVGS[tool.id] || ICONS.spark}
        </div>
        <div class="cc-tool-text">
          <strong>${escapeHtml(tool.name)}</strong>
          <span>${escapeHtml(tool.sub)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   12. FINAL CONVERSION CTA
   ========================================================================== */

function renderFinalCta() {
  const title = document.getElementById('cc-cta-title');
  if (title) {
    title.innerHTML = `${escapeHtml(FINAL_CTA_DATA.headlineBefore)}<span class="cc-gradient-accent">${escapeHtml(FINAL_CTA_DATA.headlineAccent)}</span>`;
  }
  setText('cc-cta-sub', FINAL_CTA_DATA.subcopy);
  setText('cc-cta-btn', FINAL_CTA_DATA.cta);
  setText('cc-cta-btn-dup', FINAL_CTA_DATA.cta);
  setText('cc-cta-note', FINAL_CTA_DATA.reassurance);
}

/* ==========================================================================
   INTERACTIVE EFFECTS: CURSOR SPOTLIGHT + SCROLL REVEAL
   ========================================================================== */

function initSpotlightCards() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest?.('.cc-glass-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );
}

function initScrollReveals() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.style.getPropertyValue('--stagger');
        if (delay) el.style.transitionDelay = delay;
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   MODALS: WHATSAPP BRIEF CONVERSION MODAL + REEL PREVIEW LIGHTBOX
   ========================================================================== */

let briefDialogEl = null;
let reelDialogEl = null;

function openBriefModal(presetNeed = '') {
  if (!briefDialogEl) return;
  if (reelDialogEl?.open) reelDialogEl.close();

  const errorEl = document.getElementById('cc-form-error');
  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  if (presetNeed) {
    const checkboxes = briefDialogEl.querySelectorAll('input[name="needs"]');
    checkboxes.forEach((cb) => {
      cb.checked = cb.value === presetNeed;
    });
  }

  if (!briefDialogEl.open) {
    briefDialogEl.showModal();
  }

  const firstInput = briefDialogEl.querySelector('input[name="fullName"]');
  firstInput?.focus();
}

function openReelLightbox(item) {
  if (!reelDialogEl) return;
  const body = document.getElementById('cc-reel-modal-body');
  if (!body) return;

  const formatsHtml = (item.formats || [])
    .map((f) => `<span class="cc-mini-chip is-accent">${escapeHtml(f)}</span>`)
    .join('');

  body.innerHTML = `
    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.client)}" class="cc-reel-modal-img" />
    <div class="cc-reel-modal-content">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <span class="cc-eyebrow" style="margin-bottom:0;">${escapeHtml(item.category || 'Producción Sandos')}</span>
        <button type="button" class="cc-dialog-close" data-close-dialog aria-label="Cerrar">${ICONS.close}</button>
      </div>
      <h3 id="cc-reel-dialog-title">${escapeHtml(item.highlight)}</h3>
      <p>${escapeHtml(item.summary)}</p>
      <div class="cc-step-chips">${formatsHtml}</div>
      <div class="cc-notif-card">
        <span>${escapeHtml(item.client)}</span>
        <strong>${escapeHtml(item.views)}</strong>
      </div>
      <div style="padding-top:4px;">
        ${renderButtonHtml({
          label: 'Quiero algo así para mi marca',
          variant: 'cc-btn-primary',
          size: 'cc-btn-lg',
          extraClass: 'cc-btn-block',
          attrs: 'data-open-brief data-preset-need="Producción audiovisual"',
        })}
      </div>
    </div>
  `;

  if (!reelDialogEl.open) {
    reelDialogEl.showModal();
  }
}

function openCarouselItemModal(item) {
  if (!item) return;
  openReelLightbox({
    image: item.image,
    category: item.tag,
    highlight: item.title,
    summary: `Producción integral pensada desde la estrategia hasta la edición final por ${BRAND.name} (${BRAND.locations.join(' + ')}).`,
    client: `${BRAND.name} · ${item.tag}`,
    views: item.metric,
    formats: ['Estrategia', 'Producción', 'Edición'],
  });
}

function initModals() {
  briefDialogEl = document.getElementById('cc-brief-dialog');
  reelDialogEl = document.getElementById('cc-reel-dialog');

  const citySelect = document.getElementById('cc-city-select');
  if (citySelect) {
    citySelect.innerHTML = CONTACT_CITIES.map(
      (city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`
    ).join('');
  }

  const needsGrid = document.getElementById('cc-needs-grid');
  if (needsGrid) {
    needsGrid.innerHTML = CONTACT_NEEDS.map(
      (need) => `
      <label class="cc-need-chip">
        <input type="checkbox" name="needs" value="${escapeHtml(need)}" />
        <span>${escapeHtml(need)}</span>
      </label>
    `
    ).join('');
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-brief]');
    if (openBtn) {
      e.preventDefault();
      openBriefModal(openBtn.dataset.presetNeed || '');
      return;
    }

    const closeBtn = e.target.closest('[data-close-dialog]');
    if (closeBtn) {
      closeBtn.closest('dialog')?.close();
    }
  });

  [briefDialogEl, reelDialogEl].forEach((dialog) => {
    dialog?.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  });

  const form = document.getElementById('cc-brief-form');
  const errorEl = document.getElementById('cc-form-error');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '').trim();
    const brand = String(formData.get('brand') || '').trim();
    const handleOrWeb = String(formData.get('handleOrWeb') || '').trim();
    const whatsapp = String(formData.get('whatsapp') || '').trim();
    const city = String(formData.get('city') || CONTACT_CITIES[0]);
    const needs = formData.getAll('needs').map((v) => String(v));

    if (!fullName || !brand || !whatsapp) {
      if (errorEl) {
        errorEl.textContent = 'Completá tu nombre, marca/empresa y WhatsApp para armar la consulta.';
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }

    const url = buildWhatsAppBriefUrl({
      fullName,
      brand,
      handleOrWeb,
      whatsapp,
      city,
      needs,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    briefDialogEl?.close();
    form.reset();
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */

function boot() {
  initHeader();
  initHero();
  renderProblem();
  renderSolution();
  renderServices();
  renderReelsMarquee();
  renderResultsBento();
  renderProcess();
  renderTestimonials();
  renderModalities();
  renderFaq();
  renderEcosystem();
  renderFinalCta();
  initModals();
  initSpotlightCards();
  initScrollReveals();
}

boot();
