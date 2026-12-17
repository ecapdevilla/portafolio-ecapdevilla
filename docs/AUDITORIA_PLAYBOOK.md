# Auditoría Playbook v2 — Portafolio profesional

- **Proyecto:** `ecapdevilla/portafolio-ecapdevilla` · https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Fecha de auditoría inicial:** 2026-12-17
- **Reauditoría de cierre:** 2026-12-17 (tras Fases 0–4)
- **Marco:** Playbook de Desarrollo de Software de Alto Nivel v2, Parte 4 (15 dimensiones, escala 0–4).
- **Nivel del proyecto:** **Nivel 1 — MVP / pequeño** (sitio estático público, sin autenticación ni base de datos; impacto bajo ante fallos; contacto profesional voluntario).
- **Alcance:** repositorio, sitio publicado, recursos, enlaces a 18 demos, accesibilidad, rendimiento, privacidad y operación.

## 1. Resultado global

| Momento | Puntaje | Ajustado | Estado playbook |
|---|---|---:|---|
| Línea base (inicio 2026-12-17) | 16 / 44 aplicables | **36,4 %** | Básico con deuda riesgosa (31–60 %) |
| Cierre Fases 0–1 | 25 / 44 aplicables | **56,8 %** | Básico con deuda riesgosa |
| **Cierre Fases 0–4 (release v1.0.0)** | **32 / 44 aplicables** | **72,7 %** | **Sólido (61–80 %)** |

Dimensiones no aplicables (4): D6, D8, D9 y D13 (máximo aplicable 4 × 11 = 44).

## 2. Scorecard final (15 dimensiones)

| # | Dimensión | Base | F0–F1 | **Final** | Evidencia observada | Brecha / acción |
|---|---|---:|---:|---:|---|---|
| D1 | Requisitos y trazabilidad | 1 | 2 | **3** | Plan de fases con criterios de salida y bitácora; presupuestos en `budgets.json`; gates de CI por requisito | Matriz formal req↔test para cambios futuros (plantilla PR) |
| D2 | Diseño y arquitectura | 1 | 2 | **3** | ADR-001 actualizado (estático, fuentes auto-hospedadas, CSS/JS inline justificado con medición) | Reevaluar separación CSS/JS solo si el sitio crece |
| D3 | Código y control de versiones | 2 | 3 | **3** | Git con commits por fase, `main`, `html-validate` en CI, `.editorconfig`, `.gitignore`, LICENSE, repo limpio sin volcados | Sin ramas protegidas ni revisión obligatoria (proyecto unipersonal) |
| D4 | Pruebas y verificación | 1 | 1 | **3** | Suite automática: HTML, enlaces internos/externos, secretos, axe (3 páginas), interacciones, móvil 390 px y presupuesto de rendimiento; gates en CI | Sin pruebas unitarias (no hay lógica de servidor); ampliar casos si crece el JS |
| D5 | CI/CD, releases y entorno | 2 | 2 | **3** | `quality.yml` verde en `main` (3 jobs); deploy automático GitHub Pages; rollback ensayado y documentado; release `v1.0.0` etiquetado + CHANGELOG | Sin entorno staging/preview (N/A en GitHub Pages; se previsualiza en local) |
| D6 | Errores y resiliencia | N/A | N/A | **N/A** | Sin backend ni APIs; sin solicitudes a terceros en runtime; fuentes locales con fallback del sistema | N/A justificado |
| D7 | Observabilidad y operación | 1 | 1 | **3** | `monitor.yml` diario: uptime de producción, recursos, fuentes, regresión de privacidad y 18 enlaces externos; alerta por issue + notificación; artifacts de calidad en CI; runbook en `docs/OPERACION.md` | Sin analítica de tráfico por decisión de privacidad (ADR-001); sin SLO formal (Nivel 1) |
| D8 | Datos, migraciones y calidad | N/A | N/A | **N/A** | Sin base de datos ni migraciones; contenido estático versionado | N/A justificado |
| D9 | Integraciones y contratos | N/A | N/A | **N/A** | Solo enlaces salientes y deep links (WhatsApp/correo); chequeo automático de enlaces | N/A justificado |
| D10 | Seguridad, privacidad y cumplimiento | 2 | 3 | **4** | `repos_list.json` eliminado (404 verificado y vigilado en monitoreo); HTTPS/HSTS; 0 secretos con escaneo en CI; 0 terceros en runtime (fuentes locales); `privacidad.html`; LICENSE; `noopener` 100 % | Revisión legal formal solo si se añaden formularios/analítica (nota del playbook) |
| D11 | UX y accesibilidad | 2 | 3 | **3** | axe-core 4.14: **0 violaciones** en index (42 pases), cv (24) y privacidad (23); contraste AA en controles; filtros con `aria-pressed`; móvil 390 px sin desbordes | Sin pruebas con lectores de pantalla ni usuarios reales (revisión trimestral) |
| D12 | Rendimiento, escalabilidad y FinOps | 3 | 3 | **3** | Presupuesto en `budgets.json` y gate en CI; LCP ~0,48 s, CLS 0, FCP ~0,48 s, payload local 221,2 KB, DOM 1.068; costo $0; fuentes auto-hospedadas | Decisión CSS/JS inline revisable si crece el contenido |
| D13 | Backups y recuperación (DR) | N/A | N/A | **N/A** | Sin datos en servidor; código en GitHub + clon local; recuperación documentada en `docs/OPERACION.md`; rollback ensayado en GitHub Pages | N/A justificado |
| D14 | Documentación, contexto y agentes IA | 0 | 3 | **3** | README reproducible, AGENTS.md, ADR, plan de fases, auditoría, operación, CHANGELOG, plantillas PR/issue, handoffs, scripts `npm run verify` | Sin banco de evaluación formal de agentes (F4 futuro si se trabaja con varios modelos) |
| D15 | Mantenimiento, soporte y ciclo de vida | 1 | 2 | **3** | Release `v1.0.0` etiquetado, CHANGELOG, monitoreo diario de enlaces/producción, política de dependencias y revisión trimestral, runbook de incidentes | SLA formal no aplica a Nivel 1; auditoría trimestral agendada |

## 3. Hallazgos prioritarios y estado final

| # | Hallazgo | Severidad | Estado | Evidencia |
|---|---|---|---|---|
| 1 | `repos_list.json` público con metadata de 2 repositorios privados | Crítica (privacidad) | **Corregido y vigilado** | Eliminado del repo; HTTP 404 verificado en producción y exigido por `check:prod` / monitoreo diario |
| 2 | `#filters` con `role="tablist"` sin hijos `role="tab"` | Crítica (accesibilidad) | **Corregido** | `role="group"` + `aria-pressed`; axe 0 violaciones en CI |
| 3 | Contraste insuficiente en `.stack-label`, `.wa-fab-label` y botones verdes | Seria | **Corregido** | `#57677f` (5,75:1); verde `#15803d` (5,02:1); gradiente `#1d4ed8→#4338ca` (≥6,7:1) |
| 4 | FAB fuera de landmark; `aria-label` en `<div>` sin rol; `label-content-name-mismatch` | Crítica/Serias | **Corregido** | `<aside aria-label="Acciones rápidas…">`, `<nav class="hero-socials">`, etiquetas alineadas con texto visible (axe 4.14) |
| 5 | 7 botones sin `type="button"`, `cv.html` sin metadatos/dimensiones y BOM UTF-8 | Menor/Media | **Corregido** | `html-validate` y auditoría estática en 0 fallos; BOM eliminado |
| 6 | Cero documentación del repositorio | Crítica (proceso) | **Corregido** | README, AGENTS, ADR, plan de fases, operación, CHANGELOG, handoffs |
| 7 | Sin CI, pruebas automáticas ni chequeo de enlaces | Alta | **Corregido** | `quality.yml` verde (run 50172326945 y posteriores); `monitor.yml` diario verde (run 50173491532) |
| 8 | Sin monitoreo de disponibilidad ni alertas | Media | **Corregido** | Monitor diario con issues `monitor`, notificación y cierre automático; `check:prod` 9/9 OK y fallo simulado detectado (exit 1) |
| 9 | CLS 0,176 por intercambio de fuentes y dependencia de Google Fonts | Media | **Corregido** | Fuentes auto-hospedadas con `preload` + `font-display: optional`: CLS 0, 0 terceros en runtime |
| 10 | Sin aviso de privacidad | Media | **Corregido** | `privacidad.html` enlazada en footer; monitoreo de privacidad |
| 11 | Vulnerabilidad moderada en dependencia de desarrollo (`minimatch` vía `glob` de `html-validate`) | Baja | **Aceptada y documentada** | Solo afecta herramientas de desarrollo (no se publica ni ejecuta en runtime); revisar/actualizar en revisión trimestral (`npm audit`) |

## 4. Evidencia técnica de línea base (antes)

- **Repositorio:** 9 commits en `main`, sin tags ni ramas; sin README/AGENTS/LICENSE/CI/tests; `repos_list.json` (162 KB, 26 entradas, 2 privadas) sin uso en el código.
- **HTML/SEO (index):** 1 H1, 7 H2, 19 H3, sin saltos de jerarquía; title, meta description, canonical, Open Graph, Twitter Card y 2 bloques JSON-LD; 49 enlaces, 0 sin texto accesible, 0 `target="_blank"` sin `noopener`; 21 anclas internas válidas; imagen con `alt`, `width`/`height` y `fetchpriority="high"`; sin IDs duplicados.
- **Rendimiento (navegador, 2026-12-17):** `responseStart` 151 ms, DOMContentLoaded 372 ms, FCP/LCP 408 ms (sin detectar CLS tardío), 1.067 nodos DOM; HTML 98.434 bytes sin comprimir → 22,5 KB gzip; `Cache-Control: max-age=600`, HSTS activo.
- **Accesibilidad antes (axe-core 4.10.2):** 1 violación crítica (`aria-required-children` en `#filters`), 2 serias de contraste (`.stack-label`, `.wa-fab-label`), 1 moderada (`region` en `.wa-fab`), 1 incompleta (`aria-prohibited-attr` en `.hero-socials`); 41 pases.

## 5. Evidencia final (Fases 0–4)

- **Accesibilidad (`axe-core` 4.14.1, CI y local):** 0 violaciones en `index.html` (42 pases), `cv.html` (24 pases) y `privacidad.html` (23 pases); 1 resultado incompleto por contraste sobre gradientes, revisado manualmente (textos ≥ 4,5:1 y capa oscura en portadas). Interacciones: filtro “Reservas y comunidad” = 2 tarjetas y “Todos” = 18; móvil 390 px sin desbordes; 0 errores de consola.
- **Rendimiento (local, navegador real, `npm run check:perf`):** TTFB 12 ms, DCL 189 ms, FCP 484 ms, LCP 484 ms, CLS 0, HTML 97,1 KB + recursos locales 124,1 KB = 221,2 KB (incluye ambas fuentes WOFF2), 1.068 nodos DOM. Presupuesto: LCP ≤ 2.500 ms (CI) / objetivo 1,5 s real, CLS ≤ 0,05, peso ≤ 250 KB, DOM ≤ 2.000.
- **Enlaces:** 35/35 comprobaciones internas OK (anclas, recursos, fuentes, PDF, 18 proyectos, HTTPS, `noopener`); 20 URLs externas: 19 OK + LinkedIn HTTP 999 (aviso anti-bots esperado); `repos_list.json` → 404.
- **Producción (`npm run check:prod`):** 9/9 OK (home, CV web, privacidad, PDF, foto, 2 fuentes, regresión de privacidad 404, tamaño HTML). Escenario de fallo verificado antes del despliegue de `privacidad.html`: exit 1 señalando el recurso faltante.
- **CI/CD:** `quality.yml` verde en `main` (run 50172326945 y posteriores); `monitor.yml` ejecutado manualmente con éxito (run 50173491532). Un fallo real de CI (BOM UTF-8 en `index.html`/`cv.html`) fue detectado y corregido en el commit `c10d852`.
- **Rollback ensayado:** ver bitácora en `docs/PLAN_FASES.md` (commit de prueba publicado → verificado 200 → revert → verificado 404; sitio restaurado).
- **Release:** etiqueta `v1.0.0` en Git + `CHANGELOG.md`.

## 6. Reauditoría y mejora continua

- **Cadencia:** reauditoría trimestral del scorecard (próxima: marzo de 2027) o tras un incidente relevante; revisión mensual de issues `monitor` y del estado de CI.
- **Criterio de mejora:** mantener el puntaje ajustado en ≥ 72 % y llevar a 4 las dimensiones con brecha (D1, D2, D3, D4, D5, D11, D12, D14, D15) cuando el proyecto lo justifique (por ejemplo, banco de evaluación de agentes, ramas protegidas o pruebas con usuarios reales).
- **Deuda conocida y aceptada:** dependencia de desarrollo `minimatch` moderada (no runtime); CSS/JS inline (decisión medida); ausencia de analítica de tráfico por privacidad; historial de Git conserva versiones previas de `repos_list.json` (purga opcional con aprobación humana).
