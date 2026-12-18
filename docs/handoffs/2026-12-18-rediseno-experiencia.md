# Handoff - Rediseño de experiencia de la página principal (2026-12-18)

## Objetivo
Elevar la percepción profesional del portafolio (`index.html`) para que la página principal destaque frente a plantillas genéricas y facilite el contacto, manteniendo el sitio 100 % estático, sin dependencias nuevas, dentro del presupuesto de rendimiento y con accesibilidad WCAG 2.2 AA.

## Cambios realizados
- **Hero:** fondo con aurora y halo vivo tras la fotografía, tarjetas de estadísticas en vidrio con cifras en degradado, foto optimizada a 540×540 (33,6 KB) y comportamiento móvil compacto (foto de 112 px, CTA visibles en el primer pantallazo).
- **Ticker de capacidades:** franja animada bajo el hero con servicios clave; se pausa al pasar el cursor y se desactiva con `prefers-reduced-motion`.
- **Navegación y acciones flotantes:** el botón de WhatsApp aparece al superar 360 px de scroll para no tapar el CTA del hero; énfasis visible de foco (`:focus-visible`) en fondos claros y oscuros.
- **Sobre mí:** párrafo inicial destacado, logros en tarjetas con ícono verde y datos rápidos con íconos de color.
- **Servicios:** bento asimétrico en escritorio (tarjeta oscura destacada de páginas web + tarjeta de sistemas de gestión + cuatro tarjetas compactas); la tarjeta oscura se conserva en móvil y tablet.
- **Proceso:** paso 1 «Diagnóstico sin costo» destacado en oscuro, íconos diferenciados por paso y conectores en escritorio.
- **Proyectos:** buscador en vivo (nombre, descripción, tecnologías y categoría), estado accesible `aria-live`, 6 destacados visibles al inicio (incluye Barbería El Corte), botón «Ver los 19 proyectos» / «Mostrar menos», estado vacío y tarjetas con línea superior de color por categoría.
- **Trayectoria:** fechas en píldora, títulos con barra de acento e íconos de formación diferenciados.
- **FAQ:** diseño en dos columnas con tarjeta de contacto directo por WhatsApp.
- **Contacto:** textura de plano, titular con degradado, botón de WhatsApp con pulsación suave, sellos de confianza y canales con hover.
- **Footer:** distribución en dos columnas equilibradas (marca a la izquierda; navegación y redes alineadas a la derecha).
- **Verificación:** `scripts/a11y.mjs` ahora comprueba filtros, «ver más» (6→19), búsqueda («PowerGym» → 1 resultado) y limpieza (vuelve a 6).
- **Documentación:** `README.md` (tamaño de foto), `CHANGELOG.md` y `docs/PLAN_FASES.md` actualizados.

## Archivos tocados
- `index.html` (estilos, ticker, FAQ, contacto, JS de proyectos y búsqueda)
- `cv.html` (atributos `width`/`height` de la foto)
- `foto-perfil.jpg` (optimizada)
- `scripts/a11y.mjs`
- `scripts/check-prod.mjs` (el chequeo «HTML gzip razonable» mide gzip real con `zlib.gzipSync`)
- `README.md`, `CHANGELOG.md`, `docs/PLAN_FASES.md`, este handoff

## Verificación
- `npm run verify` OK:
  - `html-validate`: 0 errores (sin BOM).
  - `check:links`: 35/35 enlaces internos/recursos OK; 19 URLs de proyectos.
  - `check:secrets`: sin secretos.
  - `axe-core`: 0 violaciones en `index.html` (46 pases), `cv.html` (24) y `privacidad.html` (23); consola sin errores.
  - Interacciones: filtros reservas=2, todos=19; ver más 6→19; búsqueda PowerGym=1; limpiar=6.
  - Móvil 390 px: `scrollWidth=390`, sin desbordes.
  - Rendimiento: LCP 632 ms, CLS 0, peso inicial **235,7 KB** (presupuesto ≤ 250 KB), 1.160 nodos DOM.
  - `npm run check:prod`: 9/9 OK; el chequeo de tamaño del HTML ahora mide gzip real (130,2 KB crudos → **28,5 KB gzip**, límite 100 KB) en lugar de bytes descomprimidos.
- Revisión visual con capturas Playwright en escritorio 1440×900 y móvil 390×844 de todas las secciones y footer.

## Riesgos residuales
- El CSS/JS sigue embebido en `index.html` (el peso ronda 236 KB de 250 KB); si se agregan muchas más secciones o animaciones, valorar extraer CSS a un archivo cacheable o revisar el presupuesto.
- La foto se redujo a 540×540; en pantallas retina de escritorio se ve levemente menos nítida que a 640, sin pérdida apreciable en el tamaño mostrado (360 px CSS). El original queda en el historial de Git.
- Las animaciones (halo, ticker, pulsación del CTA) se desactivan con `prefers-reduced-motion`; no afectan CLS.
- Sin analítica de conversión (decisión de privacidad vigente); el impacto del rediseño no se mide automáticamente.

## Rollback
- Revertir el commit de rediseño en `main` y hacer push: `git revert <commit>` (o `git revert` del rango) y `git push origin main`. GitHub Pages republica en 30–60 s; verificar con `npm run check:prod`.
