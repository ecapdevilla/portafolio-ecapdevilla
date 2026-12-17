# Auditoría Playbook v2 — Portafolio profesional

- **Proyecto:** `ecapdevilla/portafolio-ecapdevilla` · https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Fecha de auditoría:** 2026-12-17
- **Marco:** Playbook de Desarrollo de Software de Alto Nivel v2, Parte 4 (15 dimensiones, escala 0–4).
- **Nivel del proyecto:** **Nivel 1 — MVP / pequeño** (sitio estático público, sin autenticación ni base de datos; impacto bajo ante fallos; contacto profesional voluntario).
- **Alcance:** repositorio, sitio publicado, recursos, enlaces a 18 demos, accesibilidad y rendimiento.

## 1. Resultado global

| Momento | Puntaje | Ajustado | Estado playbook |
|---|---|---:|---|
| Línea base (inicio 2026-12-17) | 16 / 44 aplicables | **36,4 %** | Básico con deuda riesgosa (31–60 %) |
| Tras Fases 0 y 1 | 25 / 44 aplicables | **56,8 %** | Básico con deuda riesgosa → avanzando a sólido con Fase 2 |

Dimensiones no aplicables (4): D6, D8, D9 y D13 (máximo aplicable 4 × 11 = 44).

## 2. Scorecard (15 dimensiones)

| # | Dimensión | Base | Tras F0–F1 | Evidencia observada | Brecha / acción |
|---|---|---:|---:|---|---|
| D1 | Requisitos y trazabilidad | 1 | 2 | Plan de fases con criterios de salida, README con alcance y presupuestos | Requisitos funcionales numerados y matriz req↔verificación (F2) |
| D2 | Diseño y arquitectura | 1 | 2 | ADR-001 documenta stack estático, alternativas y consecuencias | Separar CSS/JS o justificar inline con presupuesto (F3) |
| D3 | Código y control de versiones | 2 | 3 | Git con historial claro, `main`, borrado de `repos_list.json`, `.gitignore`, `.editorconfig`, `LICENSE`, README/AGENTS | Sin lint/formato automatizado ni tags (F2/F4) |
| D4 | Pruebas y verificación | 1 | 1 | Verificación manual + axe-core puntual; sin suite automatizada | Suite/gates en CI y chequeo de enlaces (F2) |
| D5 | CI/CD, releases y entornos | 2 | 2 | Deploy automático GitHub Pages reproducible y verificado; runbook de rollback en `docs/OPERACION.md` | Pipeline CI con gates, previews, tags y changelog (F2/F4) |
| D6 | Errores y resiliencia | N/A | N/A | Sin backend ni APIs; Google Fonts con fallback del sistema | N/A justificado |
| D7 | Observabilidad y operación | 1 | 1 | Sin errores de consola; operación documentada; sin analítica ni uptime | Analítica privacy-friendly y monitoreo (F3) |
| D8 | Datos, migraciones y calidad | N/A | N/A | Sin base de datos ni migraciones; contenido estático versionado | N/A justificado |
| D9 | Integraciones y contratos | N/A | N/A | Solo enlaces salientes y deep links (WhatsApp/correo) | N/A justificado; chequeo de enlaces en F2 |
| D10 | Seguridad, privacidad y cumplimiento | 2 | 3 | HTTPS+HSTS, 0 secretos, `noopener` 100 %; `repos_list.json` eliminado del sitio (metadata de 2 repos privados); LICENSE y reglas de agentes | Historial Git conserva el archivo (purga opcional con aprobación); Google Fonts CDN; aviso de privacidad si se añade analítica (F3) |
| D11 | UX y accesibilidad | 2 | 3 | Responsive 360–1440 px, skip link, contraste corregido, landmarks y ARIA corregidos; **axe-core: 0 violaciones** en index (42 pases) y cv (24 pases) | Pruebas con usuarios/lector de pantalla y auditoría periódica (F2+) |
| D12 | Rendimiento, escalabilidad y FinOps | 3 | 3 | FCP/LCP ~0,41 s, TTFB ~151 ms, CLS 0, HTML 22,5 KB gzip, imagen 53 KB, 1.067 nodos DOM, costo $0; presupuesto escrito en README | Medición continua y decisión sobre fuentes/caché (F3) |
| D13 | Backups y recuperación (DR) | N/A | N/A | Sin datos en servidor; repo en GitHub + clon local; recuperación documentada en `docs/OPERACION.md` | N/A justificado; ensayo de recuperación en F4 |
| D14 | Documentación, contexto y agentes IA | 0 | 3 | `README.md`, `AGENTS.md`, `docs/PLAN_FASES.md`, `docs/OPERACION.md`, ADR-001, `CHANGELOG.md`, handoff y este informe | Scripts automáticos de verificación y banco de evaluación de agentes (F2/F4) |
| D15 | Mantenimiento, soporte y ciclo de vida | 1 | 2 | Responsable y contacto definidos; runbook de incidentes; política de revisión trimestral | Chequeo automático de enlaces, política de dependencias y release etiquetado (F2/F4) |

## 3. Hallazgos prioritarios y estado

| # | Hallazgo | Severidad | Estado tras Fase 1 | Evidencia |
|---|---|---|---|---|
| 1 | `repos_list.json` público con volcado de API (incluía metadata de 2 repositorios privados) | Crítica (privacidad) | **Corregido** | Archivo eliminado del repo; verificación HTTP 404 en producción |
| 2 | `#filters` con `role="tablist"` sin hijos `role="tab"` | Crítica (accesibilidad) | **Corregido** | Cambiado a `role="group"` + `aria-pressed`; axe sin violaciones |
| 3 | Contraste insuficiente en `.stack-label` (3,09:1), `.wa-fab-label` y botones verdes (3,3:1) | Seria | **Corregido** | `.stack-label` #57677f (5,75:1); verde #15803d (5,02:1); gradiente primario #1d4ed8→#4338ca (≥6,7:1) |
| 4 | FAB fuera de landmark; `aria-label` en `<div>` sin rol | Moderada | **Corregido** | `<aside aria-label="Acciones rápidas…">`; `<nav class="hero-socials" aria-label="Redes y contacto directo">` |
| 5 | 7 botones sin `type="button"` y `cv.html` sin metadatos/dimensiones | Menor | **Corregido** | 0 botones sin `type`; `cv.html` con description, OG, `<main>`, dimensiones |
| 6 | Cero documentación del repositorio | Crítica (proceso) | **Corregido** | Fase 0: README, AGENTS, ADR, operación, changelog, handoff |
| 7 | Sin CI, pruebas automáticas ni chequeo de enlaces | Alta | **Pendiente (Fase 2)** | Planificado en `docs/PLAN_FASES.md` |
| 8 | Sin analítica ni monitoreo de disponibilidad | Media | **Pendiente (Fase 3)** | Planificado en `docs/PLAN_FASES.md` |

## 4. Evidencia técnica de la línea base

- **Repositorio:** 9 commits en `main`, sin tags ni ramas; sin README/AGENTS/LICENSE/CI/tests; `repos_list.json` (162 KB, 26 entradas, 2 privadas) sin uso en el código.
- **HTML/SEO (index):** 1 H1, 7 H2, 19 H3, sin saltos de jerarquía; title, meta description, canonical, Open Graph, Twitter Card y 2 bloques JSON-LD; 49 enlaces, 0 sin texto accesible, 0 `target="_blank"` sin `noopener`; 21 anclas internas con destino válido; imagen con `alt`, `width`/`height` y `fetchpriority="high"`; sin IDs duplicados.
- **Enlaces y recursos:** index, cv, foto, PDF y los 18 proyectos responden; `repos_list.json` respondía 200 antes de la corrección.
- **Rendimiento (navegador, 2026-12-17):** `responseStart` 151 ms, DOMContentLoaded 372 ms, FCP/LCP 408 ms, CLS 0, 1.067 nodos DOM, 3 scripts inline, 1 hoja de estilos externa (Google Fonts); HTML 98.434 bytes sin comprimir → 22,5 KB gzip (`Cache-Control: max-age=600`, HSTS activo).
- **Accesibilidad antes (axe-core 4.10.2):** 1 violación crítica (`aria-required-children` en `#filters`), 2 serias de contraste (`.stack-label`, `.wa-fab-label`), 1 moderada (`region` en `.wa-fab`), 1 incompleta (`aria-prohibited-attr` en `.hero-socials`); 41 pases.

## 5. Evidencia tras Fase 1 (commits `94d5242` y `75dd5bd`)

- **axe-core 4.10.2 sobre `index.html` publicado:** **0 violaciones** · 42 pases · 1 resultado incompleto (contraste sobre gradientes, verificado manualmente: textos sobre controles ≥ 4,5:1 y capa oscura añadida a portadas de proyectos).
- **axe-core 4.10.2 sobre `cv.html` publicado:** **0 violaciones** · 24 pases · 0 incompletos.
- **Privacidad:** `repos_list.json` eliminado del repositorio y del sitio publicado (HTTP 404 verificado en producción).
- **Funcionalidad:** filtro de proyectos (Todos 18 / Educación e IA 8 con `aria-pressed` correcto), menú móvil, navegación, sin errores de consola; escritorio 1440 px y móvil 390 px sin desbordes horizontales.
- **Pendiente de fases siguientes:** CI y verificación automática (F2), presupuesto medido continuo + privacidad de fuentes/analítica/uptime (F3), release etiquetado y reauditoría trimestral (F4).

## 6. Reauditoría

- Próxima reauditoría completa: al cerrar la Fase 2 (CI) y luego cada trimestre o tras un incidente relevante.
- Criterio de mejora: llevar el puntaje ajustado a ≥ 61 % (estado “Sólido”) cerrando D4 y D5 con CI/gates y manteniendo D11/D12/D14 en ≥ 3.
