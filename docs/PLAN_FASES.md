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
| **F3 · Rendimiento, privacidad y operación** | Presupuesto medido y monitoreo básico | Pendiente | Presupuesto documentado y cumplido; analítica privacy-friendly y uptime activos; terceros revisados |
| **F4 · Release y mejora continua** | Ciclo de vida gestionado y reauditoría periódica | Pendiente | Release `v1.0.0` etiquetado, CHANGELOG, runbook validado, scorecard actualizado |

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
- Filtro de proyectos en vivo: "Reservas y comunidad" muestra 2 tarjetas y marca `aria-pressed="true"`; "Todos" restaura 18.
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

## Fase 3 · Rendimiento, privacidad y operación (pendiente)

**Objetivo:** medir y operar el sitio como producto vivo.

- [ ] Presupuesto formal (LCP < 1,5 s en 4G, CLS < 0,05, peso inicial < 250 KB) con medición periódica.
- [ ] Auto-hospedar fuentes o documentar formalmente la dependencia de Google Fonts y su impacto de privacidad; evaluar separar CSS/JS con cache-busting.
- [ ] Analítica privacy-friendly (Plausible/GoatCounter) opcional + medición de clics a WhatsApp y descarga de CV; aviso breve de privacidad si se añade.
- [ ] Monitoreo de disponibilidad (UptimeRobot/Better Stack) con alerta al correo.
- [ ] Revisión de enlaces externos y política de actualización de dependencias/terceros.

**Criterio de salida:** métricas dentro de presupuesto, monitoreo activo y dependencias de terceros documentadas.

## Fase 4 · Release y mejora continua (pendiente)

- [ ] Release `v1.0.0` etiquetado en Git + `CHANGELOG.md` depurado.
- [ ] Runbook de incidentes y rollback ensayado (revertir un commit de prueba y verificar Pages).
- [ ] Plantilla de release y revisión trimestral del scorecard de 15 dimensiones.
- [ ] Deuda técnica priorizada (CSS/JS inline, contenido manual, 404 propia, sitemap/robots, JSON validado de proyectos).
- [ ] Política de mantenimiento: revisión trimestral de enlaces, CV, foto, dependencias y accesibilidad.

**Criterio de salida:** release publicado, reauditoría trimestral registrada y deuda con responsable/prioridad.

---

## Bitácora de avance

| Fecha | Fase | Hito | Commit | Evidencia |
|---|---|---|---|---|
| 2026-12-17 | F0 | Documentación base, ADR-001, licencia, operación, auditoría y reglas para agentes | `94d5242` | `README.md`, `AGENTS.md`, `LICENSE`, `.gitignore`, `.editorconfig`, `docs/`, `CHANGELOG.md` |
| 2026-12-17 | F1 | Privacidad y accesibilidad corregidas; `repos_list.json` eliminado | `75dd5bd` | axe publicado: 0 violaciones en index (42 pases) y cv (24 pases); `repos_list.json` 404; filtros con `aria-pressed` operativos |
| 2026-12-17 | F0–F1 | Cierre documental de fases y actualización de bitácora | `65fb0ca` | `docs/PLAN_FASES.md`, `docs/AUDITORIA_PLAYBOOK.md`, `docs/handoffs/` actualizados |
| 2026-12-17 | F2 | Verificación automática y CI: scripts, workflows, fuentes auto-hospedadas, presupuesto y plantillas | `9211e49` | `npm run verify` local OK; axe 0 violaciones; CLS 0; 18 demos + GitHub OK |
| 2026-12-17 | F2 | Corrección de BOM UTF-8 detectada por `html-validate` en CI | `c10d852` | Quality gates verde en `main`: run `50172326945` (3 jobs OK) |

## Riesgos abiertos y notas
- La dependencia de Google Fonts es el único tercero en tiempo de ejecución (Fase 3).
- Los 18 enlaces a demos en Vercel pueden cambiar o expirar sin aviso: se automatizará su chequeo en Fase 2.
- El historial de Git conserva versiones anteriores de `repos_list.json`; si se requiere purga total del historial, hacer reescritura coordinada (aprobación humana) o rotar el repositorio.
