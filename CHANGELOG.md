# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado semántico para releases.

## [Sin publicar] - 2026-12-18 - Rediseño de experiencia, auditoría de marketing e integración de PowerGym

### Añadido
- Nuevo proyecto destacado **PowerGym · Gestión de gimnasio** en `PROJECTS` (categoría `gestion`), con demo en https://powergym-beige.vercel.app/ y stack Next.js + TypeScript + Supabase con RLS. Contador de proyectos actualizado a **19** (`statProjects`, README y CI); verificación de enlaces y axe ajustada a 19 proyectos.
- Rediseño visual y de experiencia de la página principal: hero con halo vivo, ticker de capacidades, estadísticas en tarjetas de cristal, servicios en formato bento asimétrico (tarjeta destacada oscura + tarjeta de sistemas + cuatro tarjetas compactas) y proceso con paso inicial destacado y conectores.
- Proyectos: buscador en vivo por nombre, descripción, tecnología o categoría; estado accesible con `aria-live`; carga inicial de 6 proyectos destacados (incluye **Barbería El Corte**) con botón «Ver los 19 proyectos»; estado vacío cuando no hay coincidencias.
- Sobre mí con logros en tarjetas y datos con íconos de color; trayectoria con fechas en píldora y formación diferenciada; FAQ en dos columnas con tarjeta de contacto directo por WhatsApp; contacto con textura de plano, titular con degradado y sellos de confianza; pie de página en dos columnas equilibradas.
- Accesibilidad: foco visible (`:focus-visible`) de alto contraste en fondos claros y oscuros; pruebas de interacción ampliadas en `scripts/a11y.mjs` (filtros, ver más, búsqueda, limpieza y formulario de contacto).
- **Auditoría de marketing con Gemini (doctor en marketing web, prospección y CV):** hero con H1 orientado a beneficio («Software a medida que ordena y hace crecer tu negocio»), nombre en línea de presentación, CTA secundario «Hablemos de tu proyecto» por WhatsApp y enlace discreto a la hoja de vida para reclutadores/docentes; línea «Ideal para:» en las 6 tarjetas de servicios; formulario de contacto local sin backend que redacta el mensaje y abre WhatsApp o correo; JSON-LD `Person` ampliado con `areaServed` (Barranquilla, Soledad, Cartagena, Colombia), `knowsAbout`, `url` e `image`; meta y Open Graph orientadas a resultado.
- Guía reutilizable `docs/MEJORAS_MARKETING_WEB.md` con el diagnóstico, lo aplicado, el backlog priorizado y un checklist de marketing web, prospección, CV, SEO, privacidad y rendimiento para futuros proyectos.

### Cambiado
- `foto-perfil.jpg` optimizada de 640×640 (52,2 KB) a 540×540 (33,6 KB) manteniendo la calidad visual; atributos `width`/`height` actualizados en `index.html` y `cv.html`.
- `privacidad.html` actualizada al 18-dic-2026: el formulario de contacto funciona localmente en el navegador y no envía ni almacena datos en el sitio; sin cookies ni terceros.
- Botones flotantes en móvil separados (WhatsApp a 16 px y volver arriba a 88 px) y CTA del hero visibles en la primera pantalla.
- Segunda revisión con Gemini (v2): botones del formulario con copy explícito de redirección («Abrir WhatsApp con mi mensaje» / «Abrir correo con mi mensaje»), microcopy de privacidad y mensaje prellenado del hero con cierre guía; comparativa v1→v2 y veredicto documentados en `docs/MEJORAS_MARKETING_WEB.md`.
- Tercera revisión con Gemini (v3, con 10 capturas verificadas): promedio percibido **8,55** y veredicto «lista al 95 %». Ajustes aplicados: el botón flotante de WhatsApp se oculta cuando la sección de Contacto está en el centro de la pantalla, botones flotantes móviles más compactos (volver arriba 38 px semitransparente, WhatsApp 48 px) y separados; logro **RoboRAVE 2026** promovido al primer lugar de «Sobre mí» con tarjeta destacada; corregido el scrollspy para que «Trayectoria» no quede activo al estar en FAQ (sin enlace activo en secciones fuera del menú). Se mantuvo «Inglés A2» por honestidad y consistencia con el CV.
- Revisión con ChatGPT (GPT-6 Luna, cuenta Plus de Edwin): global **8,6** y veredicto «listo para clientes, colegios y reclutadores». Ajustes aplicados: oculto el botón flotante «volver arriba» en móvil (solo queda WhatsApp, oculto en Contacto), enlace de hoja de vida movido justo debajo de los botones del hero para que se vea en la primera pantalla móvil, descripciones de los 3 primeros proyectos liderando con problema/resultado y filtros de proyectos con salto de línea en móvil sin cortes. No se añadieron etiquetas de propiedad de proyectos por falta de información verificada. Documentado en `docs/MEJORAS_MARKETING_WEB.md` (secciones 7 y 8).
- Nueva foto de perfil profesional (2026-12-18): retrato corporativo con saco azul marino, corbata verde y fondo gris de estudio, generado con Gemini / Nano Banana 3 a partir de las fotos recientes del usuario; se eligió la opción 3 entre 4 variantes y se optimizó a 540×540 (33,2 KB, sin EXIF). `HV_Estiben_Capdevilla.pdf` regenerado desde `cv.html` con la nueva foto.
- Mejora de apariencia de la foto de perfil (2026-12-18): segunda iteración con Gemini / Nano Banana 3 para vernos más simpáticos y luminosos sin cambiar los rasgos; 4 variantes nuevas, elegida la 4 (luz alta, fondo gris perla más claro, piel más clara natural y sonrisa más cálida), optimizada a 540×540 (32,2 KB) y `HV_Estiben_Capdevilla.pdf` regenerado (394.941 bytes).
- Mejora de apariencia e inspiración en referentes (2026-12-18): botón `CV` en la barra superior de escritorio y enlaces `Formación` + `Hoja de vida (PDF)` en el menú móvil; nueva sección oscura `#formacion` «Formación y talleres» con IA aplicada al aula, robótica/pensamiento computacional y microclases, CTA de WhatsApp para instituciones; limpieza de comentarios/espacios del CSS embebido para mantener el peso inicial en 248,8 KB (límite 250 KB). Investigación de referentes documentada en `docs/MEJORAS_MARKETING_WEB.md` (sección 9).

## [1.0.0] — 2026-12-17 · Release formal (Fases 0–4 del plan de madurez)

Primer release gestionado del portafolio tras la auditoría con el Playbook de Desarrollo de Software de Alto Nivel v2 (Nivel 1 — MVP/pequeño).

### Añadido
- Portafolio profesional completo: hero con foto y redes, servicios, proceso de trabajo, 18 proyectos desplegados con filtros y destacados, trayectoria, FAQ, contacto, WhatsApp flotante, barra de progreso, botón volver arriba y footer renovado.
- Hoja de vida web (`cv.html`) y PDF descargable (`HV_Estiben_Capdevilla.pdf`).
- Página de privacidad (`privacidad.html`) y enlace en el pie de página.
- Documentación base: `README.md`, `AGENTS.md`, `docs/PLAN_FASES.md`, `docs/AUDITORIA_PLAYBOOK.md`, `docs/OPERACION.md`, ADR-001, `CHANGELOG.md`, `LICENSE` y handoffs.
- Verificación automática local y en CI: `html-validate`, chequeo de enlaces internos/externos, escaneo de secretos, `axe-core` con Playwright, presupuesto de rendimiento, chequeo de producción y workflow de monitoreo diario con alertas por issue.
- Presupuesto versionado en `budgets.json`, plantilla de Pull Request e issues.

### Seguridad y privacidad
- Eliminado `repos_list.json` del repositorio y del sitio publicado (metadata de repositorios privados); el monitoreo verifica que siga respondiendo 404.
- Fuentes Inter y Sora auto-hospedadas en `fonts/` (WOFF2 variable, SIL OFL): cero solicitudes a terceros en tiempo de ejecución.
- Sin cookies, sin analítica de terceros y sin formularios; política de privacidad publicada.
- HTTPS/HSTS de GitHub Pages; 100 % de enlaces externos con `rel="noopener"`; escaneo de secretos en CI.

### Accesibilidad (WCAG 2.2 AA)
- Filtros migrados de `role="tablist"` inválido a `role="group"` con `aria-pressed`.
- Contraste corregido en etiquetas, botones de WhatsApp y gradiente primario; capa oscura en portadas de proyectos.
- Landmarks correctos (`<nav>` para redes, `<aside>` para acciones flotantes), `type="button"` en todos los botones y metadatos/estructura en `cv.html`.
- `axe-core`: 0 violaciones en `index.html`, `cv.html` y `privacidad.html`; pruebas de filtros, consola y móvil 390 px integradas en CI.

### Rendimiento
- Fuentes auto-hospedadas con `preload` y `font-display: optional`: CLS 0,176 → **0**.
- Dentro de presupuesto: LCP ~0,48 s, CLS 0, peso inicial local 221,2 KB (límite 250 KB), 1.068 nodos DOM; HTML ~22,6 KB gzip.

### CI/CD y operación
- Workflow `quality.yml`: gates en cada push/PR (calidad estática, accesibilidad/rendimiento y enlaces externos) con reportes como artefacto.
- Workflow `monitor.yml`: chequeo diario de producción y enlaces externos, apertura/cierre automático de issues con etiqueta `monitor` y notificación al propietario.
- Runbook de despliegue, rollback y recuperación en `docs/OPERACION.md`; rollback ensayado con GitHub Pages.

### Documentación
- Plan de fases con bitácora de avance, auditoría de 15 dimensiones con línea base y cierre (36,4 % → 72,7 %, estado “Sólido”), ADR de arquitectura, handoff final y política de mantenimiento/dependencias.

## Historial previo (base del release)
- **2026-12-17 · 0.x** — Portafolio inicial y mejoras iterativas: rediseño visual, foto profesional, 18 proyectos, servicios, proceso, FAQ, contacto, WhatsApp flotante, barra de progreso, botón volver arriba y footer renovado. Auditoría Playbook v2: 36,4 % (línea base).
