# Handoff - Formación y talleres + CV en navegación (2026-12-18)

## Contexto
Mientras se espera la respuesta de Michelle al testimonio, el usuario pidió avanzar en mejoras de apariencia del portafolio, inspiradas en la investigación de referentes (ver `docs/MEJORAS_MARKETING_WEB.md`, sección 9).

## Cambios
- **CV visible en la navegación:** botón compacto `CV` con ícono en la barra superior de escritorio (≥981 px; `aria-label="Ver CV — hoja de vida en PDF"`), y enlaces `Formación` y `Hoja de vida (PDF)` en el menú móvil. El menú móvil ahora tiene `max-height` y scroll propio si la pantalla es baja.
- **Nueva sección `#formacion` (“Formación y talleres”):** banda oscura premium entre Proceso y Proyectos, con titular de beneficio para instituciones, CTA de WhatsApp «Solicitar propuesta para mi institución» y tres tarjetas de vidrio:
  - IA aplicada al aula.
  - Robótica y pensamiento computacional (respaldo 1.er lugar mundial RoboRAVE 2026).
  - Microclases y recursos interactivos.
  El contenido se apoya en servicios y credenciales ya existentes en el sitio; no se inventaron métricas ni testimonios.
- **Renumeración automática:** los kickers usan contador CSS; Formación es 04, Proyectos 05, Trayectoria 06, FAQ 07 y Contacto 08.
- **Ajuste de peso:** para respetar el presupuesto de 250 KB se eliminaron comentarios y espacios en blanco del CSS embebido (sin cambiar reglas). El HTML quedó en 144,7 KB y el peso inicial en **248,8 KB** (1,2 KB de margen).
- **Documentación:** se registró la investigación de referentes y lo aplicado/pendiente en `docs/MEJORAS_MARKETING_WEB.md` (sección 9), además de `CHANGELOG.md`, `docs/PLAN_FASES.md` y `README.md` (cifras de rendimiento).

## Verificación
- `npm run verify`: **OK** — HTML válido, 36/36 enlaces/recursos, 0 secretos.
- `axe-core`: **0 violaciones** (48 pases en portada); sin errores de consola.
- Interacciones: filtros, «ver más», búsqueda, limpieza y formulario de contacto OK.
- Móvil 390 px sin desbordes; capturas de escritorio y móvil revisadas con Playwright (barra con CV, sección Formación y talleres, menú móvil desplegado).
- Rendimiento local: LCP 616 ms, CLS 0, **248,8 KB** (límite 250 KB), 1.235 nodos DOM.
- `check:prod`: 9/9 OK tras publicar; CI y Pages en verde.

## Riesgos y pendientes
- El presupuesto de peso queda ajustado (248,8/250 KB): futuras iteraciones (testimonial, casos de estudio, capturas, ES/EN) deben minificar/extraer CSS o justificar ajuste de presupuesto antes de agregar contenido pesado.
- Los talleres descritos usan la oferta existente de Tecnología e IA educativa; si Estiben quiere precisar formatos, duración o modalidades, se ajusta el copy.
- El espacio de testimonios no se tocó hasta recibir el comentario y la autorización de Michelle.
- Pendientes del backlog: casos de estudio de los 3 proyectos propios, capturas reales, versión EN bajo demanda y dominio propio.

## Rollback
- Revertir el commit de esta iteración en `main` y push; GitHub Pages republica en ~30–60 s. Verificar con `npm run check:prod`.
