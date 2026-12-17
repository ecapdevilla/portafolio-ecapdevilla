# ADR-001: Sitio estático en HTML/CSS/JS con despliegue en GitHub Pages

- Fecha: 2026-12-17
- Estado: aceptada
- Responsables: Estiben Rafael Capdevilla Pacheco

## Contexto
El portafolio profesional debe mostrar perfil, 18 demos externos, servicios y hoja de vida con carga rápida, costo cero y mantenimiento sencillo. No hay autenticación, base de datos ni lógica de servidor. La audiencia principal son empresas y reclutadores que abren el enlace desde el móvil o el escritorio.

## Opciones consideradas
1. **Next.js en Vercel** — ventajas: componentes y despliegue ya conocido; desventajas: build y dependencias para contenido casi estático, mayor superficie de mantenimiento.
2. **Generador estático con build (Astro/Eleventy)** — ventajas: plantillas y datos separados; desventajas: toolchain adicional para un sitio de una sola página.
3. **HTML/CSS/JS estático en GitHub Pages (elegida)** — ventajas: sin build, cero costo, CDN de GitHub, deploy automático en `git push`, fácil rollback y portable a cualquier hosting; desventajas: CSS/JS embebidos en `index.html`, sin minificación ni cache-busting por archivo (mitigado por compresión gzip de GitHub Pages).

## Decisión
Mantener un sitio estático con `index.html` + `cv.html` + recursos locales, desplegado automáticamente por GitHub Pages desde la rama `main`. Las fuentes se cargan desde Google Fonts con fallback del sistema. El proyecto Vercel `vercel-analisis` y los demás proyectos enlazados son independientes de este repositorio.

## Consecuencias
- **Positivas:** TTFB bajo, LCP ~0,4 s, CLS 0, operación y rollback simples, sin secretos ni backend.
- **Negativas / deuda aceptada:** CSS/JS inline (~98 KB sin comprimir, 22,5 KB gzip) poco cacheables por separado; dependencia de un CDN externo de fuentes; contenido editado a mano en `index.html`.
- **Cómo se revierte o evoluciona:** si el sitio crece a varias páginas o blog, migrar a un generador estático manteniendo el mismo dominio o redirecciones; separar `styles.css`/`app.js` con hashes de contenido si el presupuesto de rendimiento lo exige.
- **Métricas para revisar la decisión:** LCP < 1,5 s, CLS < 0,05, peso inicial < 250 KB, accesibilidad WCAG 2.2 AA sin violaciones críticas/serias y frecuencia de actualización de proyectos.
