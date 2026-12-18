# Feature: Sandos Web Institucional (Clásica + Nueva)
Branch: `content/sandos-diciembre-2026` (additive files only; existing landings untouched)
Reference: `https://www.tishyagency.com/` + `clasica.html` + `nueva.html`

## Specs

- **S1 — Multi-section Institutional Architecture (Tishy Reference)**: Build a clear, direct, multi-section institutional website where visitors immediately understand Sandos's services without scrolling through an overly long landing page. Include dedicated views/sections (`Inicio`, `Servicios`, 6 individual service views, `Sobre nosotros`, `Contacto`) with clean navigation + dropdown, bento visual service showcase, compact institutional proof, founders story, testimonials, and direct contact/WhatsApp.
- **S2 — Two Brand-Aligned Style Variants (Additive)**: Deliver both style variants as standalone pages without deleting or modifying `clasica.html`, `nueva.html`, or `index.html`:
  - `institucional-clasica.html` matching `clasica.html` (`#F5F5F5` alabaster, `#FFFFFF` cards, `#0B0B0D` obsidian bands, `#DB3C8A` magenta, `#FDC415` yellow, `Inter` + italic `Instrument Serif` + `Alex Brush`).
  - `institucional-nueva.html` matching `nueva.html` (`#07050A` deep obsidian, dark glassmorphism, ambient magenta/gold glows, `#DB3C8A` magenta, `#F9C11C` gold, `Plus Jakarta Sans`).
- **S3 — Generated Service Flyer Visuals**: Generate 6 bespoke service flyer/poster artworks aligned to Sandos's brand palette and visual direction (`public/assets/servicios/flyer-*.png`) for the 6 core services: Reels y Producción Audiovisual, Estrategia y Manejo de Redes, Estudio Sandos (Podcast y Entrevistas), Publicidad Digital (Meta & Google Ads), Producción Aérea con Drone, and Diseño Gráfico y Web.
- **S4 — Vite Multi-Page Integration & Verification**: Register both new HTML entries in `vite.config.js` (excluding them from dev-only `brandFontPreviewPlugin`), verify `npm run build` passes cleanly, verify zero broken assets/routes/JS errors, and verify both versions render cleanly on desktop and mobile.

## Tasks

- [x] **T1** (S3) — Generate 6 brand-aligned service flyer images and install them under `public/assets/servicios/` — route: inline — verified: 6 JPEGs built to `dist/assets/servicios/`
- [x] **T2** (S1, S2) — Build shared institutional content module (`src/institucional/data.js`) and core multi-view renderer/router (`src/institucional/app.js`) — route: inline — verified: 6 services complete, 29/29 asset refs verified in `dist/`
- [x] **T3** (S1, S2) — Build Clásica institutional style (`institucional-clasica.html`, `src/institucional/clasica.css`, `src/institucional/clasica.js`) — route: inline — verified: `dist/institucional-clasica.html` 200 OK
- [x] **T4** (S1, S2) — Build Nueva institutional style (`institucional-nueva.html`, `src/institucional/nueva.css`, `src/institucional/nueva.js`) — route: inline — verified: `dist/institucional-nueva.html` 200 OK
- [x] **T5** (S4) — Wire `vite.config.js`, run `npm run build`, and verify both institutional versions + existing landings — route: inline — verified: `npm run build` clean (2.58s), `PREVIEW_OK`, `DEV_FONT_ISOLATION_OK`, `clasica.html`/`nueva.html`/`index.html` untouched

## Log

- **L1** (2026-12-18): User request verbatim:
  > Buenas aca fran quiere hacer una web mas tipo institucional con varias secciones, la landing se siente muy larga y con mucha info, el objetivo es el que entra entienda rapido los servicios, que sea mucho mas directo:
  > [17:26, 17/12/2026] Fran S: https://www.tishyagency.com/ esto es landing?
  > [17:26, 17/12/2026] Fran S: coincidiamos que con menos
  > [17:26, 17/12/2026] Fran S: podemos ser mas claros
  > [17:26, 17/12/2026] Fran S: como mas optimizada la info
  > Ahi me pasaron esa de referencia, que es mucho mas clara es verdad. Hagamosla asi con varias secciones, tipo "institucional".
  > Probemos haciendo los estilos de https://sandos-agency-web.vercel.app/clasica.html y nueva https://sandos-agency-web.vercel.app/nueva.html
  > Pero aparte, no las borres esas versiones por las dudas.
  > Si lo necesitas genera las imagenes que representarian a los servicios, tipo un flayer o algo asi. Alineado a la marca y al estilo de diseño usado en la landing
