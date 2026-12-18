# Handoff - Auditoría de marketing con Gemini y ajustes de conversión (2026-12-18)

## Contexto
Sesión real en Gemini web (navegador del usuario) con 9 capturas de la página (escritorio 1440 px y móvil 390 px) y la URL de producción. Rol: doctor senior en marketing digital, diseño/UX, prospección, copywriting de conversión y CV/marca personal. El detalle del diagnóstico, lo aplicado, el backlog y el checklist reutilizable están en `docs/MEJORAS_MARKETING_WEB.md`.

## Cambios realizados
- **Hero:** H1 orientado a beneficio («Software a medida que ordena y hace crecer tu negocio»), nombre en línea de presentación, público explícito (pymes, colegios e instituciones), CTA secundario de WhatsApp «Hablemos de tu proyecto» con mensaje prellenado y enlace discreto a la hoja de vida para reclutadores/docentes.
- **Servicios:** línea «Ideal para:» en las 6 tarjetas, con sectores y necesidades reales.
- **Contacto:** formulario local sin backend (nombre/empresa, necesidad, detalle opcional) que redacta el mensaje en el dispositivo y abre WhatsApp o el correo; validación accesible con `aria-live`, mensajes de estado, aviso de privacidad y dos botones («Enviar por WhatsApp», «Preparar correo»). No hay cookies, terceros ni envíos a servidor.
- **SEO:** meta y Open Graph description orientadas a resultado; JSON-LD `Person` ampliado con `url`, `image`, `description`, `areaServed` (Barranquilla, Soledad, Cartagena, Colombia) y `knowsAbout`.
- **Móvil:** separación de botones flotantes (`wa-fab` 16 px, `to-top` 88 px) y CTA del hero visibles en la primera pantalla con el copy recortado.
- **Privacidad:** `privacidad.html` actualizada al 18-dic-2026 para explicar el formulario local.
- **Pruebas:** `scripts/a11y.mjs` valida el formulario (error al enviar vacío, construcción del enlace de WhatsApp con nombre, necesidad y detalle, sin abrir red).
- **Segunda revisión con Gemini (v2):** promedio percibido 7,1 → 8,25; veredicto «lista para prospección activa». Ajustes finales: botones del formulario «Abrir WhatsApp con mi mensaje» / «Abrir correo con mi mensaje», microcopy de redirección y mensaje de WhatsApp del hero con cierre guía «Lo que necesito resolver es: ». Documentado en `docs/MEJORAS_MARKETING_WEB.md` (sección 5).
- **Tercera revisión con Gemini (v3, capturas confirmadas):** promedio 8,55; veredicto «lista al 95 %». Aplicados: ocultar WhatsApp flotante cuando Contacto está en el centro de la pantalla, flotantes móviles compactos (to-top 38 px semitransparente, WA 48 px) y bien separados, RoboRAVE 2026 como primer logro destacado en «Sobre mí» y scrollspy corregido (sin «Trayectoria» activo en FAQ). Se mantuvo «Inglés A2» por honestidad. Ver `docs/MEJORAS_MARKETING_WEB.md` (sección 6).
- **Revisión con ChatGPT (GPT-6 Luna, cuenta Plus de Edwin):** global 8,6; veredicto listo para clientes, colegios, reclutadores, LinkedIn y WhatsApp. Aplicados: ocultar «volver arriba» en móvil (solo queda WhatsApp, oculto en Contacto), enlace del CV justo debajo de los botones del hero (visible en la primera pantalla móvil), descripciones de los 3 primeros proyectos liderando con problema/resultado y filtros de proyectos sin cortes en móvil. No se añadieron etiquetas de propiedad de proyectos por falta de datos verificados. Ver `docs/MEJORAS_MARKETING_WEB.md` (secciones 7 y 8).
- **Documentación:** nueva guía `docs/MEJORAS_MARKETING_WEB.md` (diagnóstico Gemini, implementado, backlog y checklist para futuros proyectos); `README.md`, `docs/OPERACION.md`, `CHANGELOG.md` y `docs/PLAN_FASES.md` actualizados.

## Verificación
- `npm run verify` OK:
  - HTML válido; enlaces internos/recursos 35/35; 0 secretos.
  - axe-core: 0 violaciones en `index.html` (48 pases), `cv.html` (24) y `privacidad.html` (23).
  - Interacciones: filtros, búsqueda, «ver más» y formulario de contacto (validación + WhatsApp) OK.
  - Móvil 390 px: `scrollWidth=390`, sin desbordes.
  - Rendimiento: LCP 712 ms, CLS 0, peso inicial **245,6 KB** (≤ 250 KB), 1.197 nodos DOM; HTML gzip ~30 KB.
- Capturas locales revisadas en escritorio y móvil (hero, servicios, contacto).

## Riesgos y pendientes
- El presupuesto de peso está al límite (245,6 KB de 250 KB). Antes de añadir capturas reales de proyectos o nuevas secciones, extraer CSS/JS a archivos cacheables o revisar el presupuesto y cargar imágenes con `loading="lazy"`/WebP.
- El formulario abre WhatsApp o el cliente de correo; no persiste leads en base de datos (decisión de privacidad y de sitio estático). Si se requiere captación con backend, usar un servicio con política de privacidad explícita y actualizar `privacidad.html`.
- Backlog estratégico en `docs/MEJORAS_MARKETING_WEB.md`: capturas reales de demos, dominio propio, modo de visita empresa/reclutador, mini-casos de estudio, analítica respetuosa de privacidad y CV en dos enfoques.

## Rollback
- Revertir el commit de esta iteración en `main` y push a `origin/main`; GitHub Pages republica en ~30–60 s. Verificar con `npm run check:prod`.
