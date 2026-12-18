# Plan de fases — Portafolio profesional

Basado en el Playbook de Desarrollo de Software de Alto Nivel v2 (Parte 4: auditoría de 15 dimensiones).
Proyecto: `ecapdevilla/portafolio-ecapdevilla` · Nivel 1 (MVP / pequeño).
Fecha de inicio: 2026-12-17.

> **Regla de trabajo:** una fase se cierra solo con evidencia verificable (comando, captura, medición o resultado de herramienta) registrada en la bitácora. Lo que no aplica se marca **N/A con justificación**.

## Resumen de fases

| Fase | Objetivo | Estado | Criterio de salida |
|---|---|---|---|
| **F0 · Gobierno y documentación base** | Repo entendible y operable por cualquier persona o agente | ✅ Completada | README reproducible, AGENTS.md, LICENSE, ADR, operación documentada |
| **F1 · Privacidad, seguridad y accesibilidad crítica** | Eliminar riesgo de datos y barreras de accesibilidad | ✅ Completada | `repos_list.json` fuera del sitio; axe sin violaciones críticas/serias; contraste AA en controles |
| **F2 · Verificación automática y CI** | Gates repetibles que impidan regresiones | ✅ Completada | Workflow verde en `main` (HTML, enlaces, axe, secretos) + ejecución semanal de enlaces + plantilla PR |
| **F3 · Rendimiento, privacidad y operación** | Presupuesto medido y monitoreo básico | ✅ Completada | Presupuesto documentado y cumplido; 0 terceros en runtime; monitoreo diario con alertas y privacidad publicada |
| **F4 · Release y mejora continua** | Ciclo de vida gestionado y reauditoría periódica | ✅ Completada | Release `v1.0.0` etiquetado, CHANGELOG, rollback ensayado, scorecard actualizado (72,7 % Sólido) |

---

## Fase 0 · Gobierno y documentación base — ✅ Completada (2026-12-17, commit `94d5242`)

**Objetivo:** que una persona o agente nuevo entienda el repositorio, pueda actualizar proyectos/CV/foto y desplegar o revertir sin depender del historial de chat.

- [x] `README.md` reproducible (previsualizar, actualizar proyectos, CV/PDF, foto, contacto, deploy y rollback, presupuestos).
- [x] `AGENTS.md` con reglas de trabajo, seguridad, accesibilidad y Definition of Done.
- [x] `LICENSE` (aviso de autoría: todos los derechos reservados) y nota de fuentes OFL.
- [x] `.gitignore` y `.editorconfig`.
- [x] `docs/adr/ADR-001-sitio-estatico-github-pages.md` (decisión de stack y consecuencias).
- [x] `docs/AUDITORIA_PLAYBOOK.md` (línea base de 15 dimensiones con evidencia).
- [x] `docs/OPERACION.md` (runbook de despliegue, rollback, recuperación y verificación).
- [x] `CHANGELOG.md` y `docs/handoffs/` (protocolo de continuidad).

**Evidencia de cierre:** documentación revisada y enlazada desde `README.md`; commit `94d5242` (F0) y cierre documental en el commit de cierre de F1.

## Fase 1 · Privacidad, seguridad y accesibilidad crítica — ✅ Completada (2026-12-17, commit `75dd5bd`)

**Objetivo:** cerrar los hallazgos de riesgo irreversible y las barreras de accesibilidad detectadas por axe-core antes de seguir agregando funciones.

- [x] Eliminar `repos_list.json` (volcado de API con metadata de 2 repositorios privados) del repositorio y verificar HTTP 404 en producción.
- [x] Corregir violación crítica de ARIA: `#filters` de `role="tablist"` a `role="group"` con `aria-pressed` en los botones.
- [x] Corregir contraste insuficiente: `.stack-label` (3,09:1 → ≥5:1), `.wa-fab-label` y botones verdes (`#16a34a` 3,3:1 → `#15803d` 5,02:1), gradiente primario (oscurecido a `#1d4ed8 → #4338ca`).
- [x] Reforzar contraste de portadas de proyectos con capa oscura (texto blanco sobre gradientes claros).
- [x] Envolver el botón flotante de WhatsApp y "Volver arriba" en un landmark `<aside aria-label="Acciones rápidas">`.
- [x] Cambiar `.hero-socials` de `<div aria-label>` a `<nav aria-label>`.
- [x] Añadir `type="button"` a todos los botones (filtros, menú, volver arriba, CV).
- [x] `cv.html`: `meta description`, Open Graph, `<main>`, dimensiones de imagen, `type="button"`.
- [x] Ejecutar `axe-core` en `index.html` y `cv.html` y registrar resultado (0 violaciones críticas/serias; idealmente 0 violaciones).
- [x] Confirmar que no hay credenciales/secretos en el repositorio.

**Evidencia de cierre:**
- `axe-core 4.10.2` sobre el sitio publicado: **0 violaciones** en `index.html` (42 pases) y **0 violaciones** en `cv.html` (24 pases).
- `https://ecapdevilla.github.io/portafolio-ecapdevilla/repos_list.json` → **HTTP 404**.
- Filtro de proyectos en vivo: "Reservas y comunidad" muestra 2 tarjetas y marca `aria-pressed="true"`; "Todos" restaura 19.
- Portada publicada con `role="group"`, `aria-pressed`, contraste actualizado (`#15803d`, `#57677f`), `<nav class="hero-socials">` y `<aside class="floating-tools">`.

## Fase 2 · Verificación automática y CI — ✅ Completada (2026-12-17, commits `9211e49` y `c10d852`)

**Objetivo:** que la calidad no dependa de la revisión manual.

- [x] GitHub Actions en `push`/`pull_request`: validador HTML (`html-validate`), chequeo de enlaces internos y de los 18 proyectos, auditoría `axe-core` (Playwright) con umbral 0 críticas/serias y escaneo de secretos.
- [x] Ejecución programada semanal del chequeo de enlaces externos (`.github/workflows/links-weekly.yml`, lunes 12:00 UTC).
- [x] Scripts de verificación local documentados (`package.json` + `scripts/`) sin añadir build al sitio publicado.
- [x] Plantilla de Pull Request e issues (bug/mejora) con checklist del playbook.
- [x] Presupuesto de rendimiento y accesibilidad versionado en `budgets.json` con medición reproducible.
- [x] Ajustes detectados por los propios gates: CLS 0,176 → 0 migrando fuentes a auto-hospedadas con `preload` + `font-display: optional`; `label-content-name-mismatch` (axe 4.14) corregido en `.brand` y `.wa-fab`; BOM UTF-8 eliminado de `index.html` y `cv.html` (detectado por `html-validate` en CI).
- [x] Fallo intencional detectado: secreto falso (`ghp_…`) bloqueado por `check:secrets`; BOM y errores HTML bloqueados por el pipeline.

**Evidencia de cierre:**
- Workflow **Quality gates** en verde sobre `main` (commit `c10d852`): https://github.com/ecapdevilla/portafolio-ecapdevilla/actions/runs/50172326945 — 3 jobs OK: HTML/enlaces/secretos, accesibilidad + rendimiento, enlaces externos (18 demos + GitHub OK; LinkedIn 999 = aviso anti-bots).
- `axe-core` publicado: 0 violaciones en `index.html` (42 pases) y `cv.html` (24 pases); móvil 390 px sin desbordes; filtros 2/18 OK.
- Presupuesto medido localmente: LCP ~488 ms, CLS 0, peso local 221,2 KB, DOM 1.067 nodos (todos dentro de `budgets.json`).

## Fase 3 · Rendimiento, privacidad y operación — ✅ Completada (2026-12-17, commit `7a70868`)

**Objetivo:** medir y operar el sitio como producto vivo.

- [x] Presupuesto formal en `budgets.json` (LCP ≤ 2.500 ms en CI / objetivo 1,5 s real, CLS ≤ 0,05, peso inicial local ≤ 250 KB, DOM ≤ 2.000, 0 violaciones axe) con medición reproducible en `npm run check:perf` y gate en CI.
- [x] Fuentes Inter y Sora auto-hospedadas en `fonts/` (WOFF2 variable, SIL OFL) con `preload` y `font-display: optional`: **CLS 0** (antes 0,176) y **0 solicitudes a terceros** en runtime. Decisión de mantener CSS/JS inline documentada y medida en ADR-001.
- [x] Analítica de terceros **descartada por privacidad** (sin cookies ni rastreadores; decisión documentada en ADR-001 y README). Se publicó `privacidad.html` enlazada en el footer; si en el futuro se requiere medición de conversiones se hará con solución privacy-friendly actualizando la política.
- [x] Monitoreo de disponibilidad con `.github/workflows/monitor.yml` (diario 06:00 Colombia + manual): `npm run check:prod` (9 comprobaciones: home, CV web, privacidad, PDF, foto, 2 fuentes, `repos_list.json` 404 y tamaño HTML) + enlaces externos; abre/comenta issue `monitor`, notifica al propietario y cierra el issue automáticamente al restablecerse. Runbook en `docs/OPERACION.md`.
- [x] Revisión de enlaces externos (19 OK + LinkedIn 999 esperado) y política de mantenimiento de dependencias/terceros en README y `docs/OPERACION.md`; `npm audit` revisado (2 avisos moderados en dependencia solo de desarrollo `minimatch`, aceptados y documentados).

**Evidencia de cierre:**
- `quality.yml` verde en `main` con commit `7a70868` (run `50173263227`).
- `monitor.yml` ejecutado con éxito (run `50173491532`).
- `npm run check:prod` en producción: **9/9 OK**; escenario de fallo verificado antes del despliegue (exit 1 por `privacidad.html` ausente).
- `axe-core` publicado: 0 violaciones en las 3 páginas; presupuesto local: LCP 484 ms, CLS 0, peso 221,2 KB, 1.068 nodos.

## Fase 4 · Release y mejora continua — ✅ Completada (2026-12-17, release `v1.0.0`)

- [x] Release `v1.0.0` etiquetado en Git + `CHANGELOG.md` depurado (consolida Fases 0–4).
- [x] Runbook de incidentes y rollback ensayado en producción: commit de prueba `f1cfe6f` publicado (`rollback-drill.txt` → HTTP 200) y revertido con `f169aff` (→ HTTP 404; home 200). Evidencia en la bitácora.
- [x] Reauditoría final del scorecard de 15 dimensiones registrada en `docs/AUDITORIA_PLAYBOOK.md`: **32/44 aplicables = 72,7 % (Sólido)** y revisión trimestral programada.
- [x] Deuda técnica priorizada: CSS/JS inline (decisión medida, revisar si crece el sitio), contenido editado a mano, sin 404/sitemap propios, `minimatch` moderado solo en desarrollo, historial de Git con `repos_list.json` (purga opcional con aprobación), sin analítica de tráfico por privacidad.
- [x] Política de mantenimiento y dependencias documentada (revisión trimestral de enlaces, CV, foto, dependencias, accesibilidad y scorecard) + handoff final en `docs/handoffs/2026-12-17-release-v1.0.0.md`.

**Criterio de salida:** release publicado y etiquetado, reauditoría registrada y deuda con prioridad documentada.

---

## Bitácora de avance

| Fecha | Fase | Hito | Commit | Evidencia |
|---|---|---|---|---|
| 2026-12-17 | F0 | Documentación base, ADR-001, licencia, operación, auditoría y reglas para agentes | `94d5242` | `README.md`, `AGENTS.md`, `LICENSE`, `.gitignore`, `.editorconfig`, `docs/`, `CHANGELOG.md` |
| 2026-12-17 | F1 | Privacidad y accesibilidad corregidas; `repos_list.json` eliminado | `75dd5bd` | axe publicado: 0 violaciones en index (42 pases) y cv (24 pases); `repos_list.json` 404; filtros con `aria-pressed` operativos |
| 2026-12-17 | F0–F1 | Cierre documental de fases y actualización de bitácora | `65fb0ca` | `docs/PLAN_FASES.md`, `docs/AUDITORIA_PLAYBOOK.md`, `docs/handoffs/` actualizados |
| 2026-12-17 | F2 | Verificación automática y CI: scripts, workflows, fuentes auto-hospedadas, presupuesto y plantillas | `9211e49` | `npm run verify` local OK; axe 0 violaciones; CLS 0; 18 demos + GitHub OK |
| 2026-12-17 | F2 | Corrección de BOM UTF-8 detectada por `html-validate` en CI | `c10d852` | Quality gates verde en `main`: run `50172326945` (3 jobs OK) |
| 2026-12-17 | F2 | Cierre documental de Fase 2 | `1f6470d` | PLAN_FASES actualizado con evidencia de CI |
| 2026-12-17 | F3 | Privacidad, fuentes locales, `check:prod` y monitoreo diario con issues | `7a70868` | `privacidad.html` publicada; `check:prod` 9/9 OK; `monitor.yml` run `50173491532` OK; quality gates run `50173263227` OK |
| 2026-12-17 | F4 | Changelog y auditoría final del release v1.0.0 (72,7 % Sólido) | `34b27b6` | `CHANGELOG.md` y `docs/AUDITORIA_PLAYBOOK.md` actualizados |
| 2026-12-17 | F4 | Ensayo de rollback: archivo de prueba publicado y revertido en producción | `f1cfe6f` → `f169aff` | Live `rollback-drill.txt`: HTTP 200 tras publicar y HTTP 404 tras revertir; home HTTP 200. Rollback verificado en ~45 s |
| 2026-12-17 | F4 | Cierre documental final, handoff de release y etiqueta `v1.0.0` | commit de cierre + tag `v1.0.0` | Documentación final, tag anotado en Git y verificación de producción |
| 2026-12-18 | F5 | Integración del proyecto PowerGym (demo https://powergym-beige.vercel.app/) y contador a 19 proyectos | commit de esta iteración | `npm run verify` OK; axe 0 violaciones; check-links 19 URLs; CI/CodeQL en cierre |
| 2026-12-18 | F5 | Rediseño de experiencia de la página principal: hero + ticker, bento de servicios, proceso, proyectos con buscador y «ver más», FAQ en dos columnas, contacto, footer y foto optimizada | commit de esta iteración | `npm run verify` OK (axe 0, CLS 0, 235,7 KB, 1.160 nodos); capturas escritorio 1440 px y móvil 390 px revisadas; CI en cierre |
| 2026-12-18 | F5 | Auditoría de marketing/UX/prospección/CV con Gemini y ajustes de conversión: H1 por beneficio, CTA WhatsApp en hero, «Ideal para» en servicios, formulario local sin backend, SEO `areaServed`/`knowsAbout` y guía reutilizable | commit de esta iteración | `npm run verify` OK (axe 0, 48 pases, formulario validado, CLS 0, 245,6 KB, 1.197 nodos); capturas escritorio y móvil revisadas; CI y `check:prod` en cierre |
| 2026-12-18 | F5 | Segunda revisión con Gemini (v2): veredicto «lista para prospección activa», promedio percibido 7,1→8,25; copy de botones del formulario y mensaje guiado de WhatsApp en el hero | commit de esta iteración | `npm run verify` OK; capturas móviles revisadas (H1 en 3 líneas, ambos CTA visibles); `check:prod` 9/9 y CI en cierre |
| 2026-12-18 | F5 | Tercera revisión con Gemini (v3, 10 capturas verificadas): promedio 8,55, veredicto 95 % listo; WhatsApp flotante oculto en Contacto, flotantes móviles compactos, RoboRAVE 2026 destacado primero, scrollspy corregido en FAQ | commit de esta iteración | `npm run verify` OK (axe 0, 48 pases, CLS 0, 246,8 KB, 1.197 nodos); prueba UI: activo Servicios/ninguno/Contacto y FAB oculto en Contacto; `check:prod` 9/9 y CI en cierre |
| 2026-12-18 | F5 | Revisión con ChatGPT (GPT-6 Luna, Plus): global 8,6, veredicto listo para clientes/colegios/reclutadores; oculto «volver arriba» en móvil, CV visible bajo botones del hero, descripciones por problema/resultado en 3 proyectos y filtros con salto de línea en móvil | commit de esta iteración | `npm run verify` OK (axe 0, 48 pases, CLS 0, 247,3 KB, 1.197 nodos); captura móvil 390 px revisada (CV visible, filtros sin cortes, sin botón volver arriba); `check:prod` 9/9 y CI en cierre |
| 2026-12-18 | F5 | Nueva foto de perfil profesional con saco y corbata generada con Gemini / Nano Banana 3 desde las fotos recientes del usuario; opción 3 elegida (saco azul marino, corbata verde, fondo gris), optimizada a 540×540 (33,2 KB) y PDF del CV regenerado | commit de esta iteración | `npm run verify` OK; capturas hero escritorio/móvil revisadas; foto nueva en producción; `check:prod` 9/9 y CI en cierre |
| 2026-12-18 | F5 | Mejora de apariencia de la foto de perfil con Gemini / Nano Banana 3: 4 variantes más simpáticas y luminosas sin cambiar rasgos; elegida la 4 (luz alta, piel más clara natural, sonrisa cálida), 540×540 (32,2 KB) y PDF del CV regenerado | commit de esta iteración | `npm run verify` OK (axe 0, CLS 0, peso dentro de límite); capturas hero escritorio/móvil revisadas; foto nueva en producción y `check:prod` 9/9 al cierre |
| 2026-12-18 | F5 | Apariencia inspirada en referentes: botón CV en navbar y menú móvil (Formación + Hoja de vida PDF), nueva sección oscura Formación y talleres con 3 enfoques y CTA WhatsApp para instituciones, limpieza de CSS para respetar presupuesto | commit de esta iteración | `npm run verify` OK (axe 0, 48 pases, 36/36 enlaces, CLS 0, 248,8 KB, 1.235 nodos DOM); capturas escritorio/móvil revisadas; `check:prod` 9/9 y CI en cierre |

## Riesgos abiertos y notas
- **Terceros en runtime:** ninguno (fuentes auto-hospedadas); los enlaces externos solo se abren por decisión del visitante.
- **Enlaces a demos:** 19 proyectos en Vercel + GitHub + LinkedIn monitoreados a diario por `monitor.yml`; si uno cae se abre issue automáticamente.
- **Historial de Git:** conserva versiones anteriores de `repos_list.json`; si se requiere purga total del historial, hacer reescritura coordinada con aprobación humana o rotar el repositorio.
- **Analítica de tráfico:** omitida deliberadamente por privacidad (sin cookies ni terceros); evaluar GoatCounter/Plausible si se necesita medición de conversiones.
- **Deuda aceptada:** `minimatch` moderado en dependencia de desarrollo de `html-validate` (no afecta runtime; revisar en revisión trimestral); CSS/JS inline (revisar si el sitio crece); sin página 404/sitemap propios.
- **Próxima revisión:** marzo de 2027 (scorecard trimestral, `npm outdated`, enlaces, CV/foto y axe).
