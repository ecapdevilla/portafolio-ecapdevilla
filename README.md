# Portafolio profesional · Estiben Rafael Capdevilla Pacheco

[![Quality gates](https://github.com/ecapdevilla/portafolio-ecapdevilla/actions/workflows/quality.yml/badge.svg)](https://github.com/ecapdevilla/portafolio-ecapdevilla/actions/workflows/quality.yml)

Sitio personal estático que presenta el perfil profesional, 19 proyectos desplegados en Vercel, servicios, trayectoria, hoja de vida y canales de contacto.

- **En producción:** https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Repositorio:** https://github.com/ecapdevilla/portafolio-ecapdevilla (rama `main`)
- **Nivel del proyecto (Playbook v2):** Nivel 1 — MVP / pequeño (sitio estático sin backend ni datos de usuarios).
- **Responsable:** Estiben Rafael Capdevilla Pacheco.

## Estructura

```
index.html                  Página principal (HTML + CSS + JS embebidos)
cv.html                     Hoja de vida web imprimible (fuente del PDF)
privacidad.html             Política de privacidad (sin cookies ni analítica de terceros)
HV_Estiben_Capdevilla.pdf   Hoja de vida en PDF (generada desde cv.html)
foto-perfil.jpg             Fotografía profesional optimizada (540×540, ~34 KB)
fonts/                      Fuentes Inter y Sora auto-hospedadas (WOFF2 variable, SIL OFL)
scripts/                    Servidor local y verificaciones automáticas (Node 20)
budgets.json                Presupuesto de rendimiento y parámetros de verificación
package.json / lock         Dependencias de desarrollo y scripts npm (no afectan el sitio)
.github/                    Workflows de calidad y plantillas de PR/issue
docs/                       Plan de fases, auditoría, operación, ADR y handoffs
AGENTS.md                   Reglas de trabajo para personas y agentes de IA
CHANGELOG.md                Historial de versiones
LICENSE                     Aviso de autoría (todos los derechos reservados)
```

## Levantar y previsualizar (menos de 5 minutos)

Sin build ni instalación para ver el sitio:

```bash
npm run serve            # Node 20: http://127.0.0.1:8790/index.html
# o bien:
python -m http.server 8790
# abrir http://127.0.0.1:8790/index.html
```

Las verificaciones automáticas requieren Node 20 y `npm ci` (solo desarrollo; el sitio publicado sigue siendo 100 % estático).

## Cómo actualizar el contenido

### 1. Proyectos del portafolio
En `index.html`, buscar `const PROJECTS = [` y editar el arreglo. Cada proyecto tiene:

```js
{
  title: "Nombre del proyecto",
  mono: "PA",              // iniciales para la portada de la tarjeta
  cat: "web",              // web | gestion | educacion | reservas | datos
  featured: true,          // opcional: insignia "Destacado"
  desc: "Descripción breve orientada al valor.",
  tags: ["Next.js", "Supabase"],
  url: "https://proyecto.vercel.app/"
}
```

Los contadores de filtros y el total de proyectos se recalculan solos. Verificar que la URL de la demo abra en una ventana de incógnito antes de publicar.

### 2. Hoja de vida (CV)
1. Editar `cv.html`.
2. Regenerar el PDF con Chrome (la hoja queda sin encabezados ni pies de impresión):

```bash
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu \
  --no-pdf-header-footer --print-to-pdf="HV_Estiben_Capdevilla.pdf" "file:///C:/Users/<usuario>/portafolio-ecapdevilla/cv.html"
```

### 3. Fotografía
Reemplazar `foto-perfil.jpg` manteniendo proporción cuadrada (540×540, JPG ~30–40 KB; máximo 640×640) y actualizar `width`/`height` en `index.html` y `cv.html` para no afectar el rendimiento.

### 4. Contacto y textos
Buscar en `index.html` el número `573023233326` (enlaces `wa.me`), el correo `estiben.capdevilla@gmail.com` y las URLs de LinkedIn/GitHub. Actualizarlos en todos los lugares donde aparezcan.

## Despliegue y rollback (runbook)

- **Despliegue:** `git push origin main`. GitHub Pages publica automáticamente desde la raíz de `main` (tarda ~30–60 s). Verificar con recarga forzada o `?v=<numero>`.
- **Verificación post-despliegue:** abrir la URL de producción, revisar consola sin errores, probar un filtro de proyectos y confirmar que la fecha de `Last-Modified` corresponde al último commit.
- **Rollback:** `git revert <sha-del-commit>` y `git push origin main` (o volver a desplegar el commit anterior). GitHub Pages sirve la versión anterior en menos de 1 minuto. No se requiere acceso a base de datos ni migraciones.
- **Recuperación total:** clonar el repositorio desde GitHub (existe copia local adicional) y activar Pages en `Settings → Pages → Deploy from a branch: main / (root)`.
- **No probar cambios directamente en producción:** previsualizar en local; para cambios grandes usar una rama y Pull Request.

## Presupuestos y criterios de calidad

- **Rendimiento (presupuesto en `budgets.json`, medido 2026-12-18):** LCP ~0,6–1,3 s local (objetivo < 1,5 s real; gate CI ≤ 2,5 s), CLS **0** (≤ 0,05), FCP ~0,6–1,3 s, TTFB ~13–43 ms local, HTML 144,7 KB sin comprimir / ~31 KB gzip, peso inicial local **248,8 KB** (HTML + imagen + 2 fuentes WOFF2; límite 250 KB), DOM 1.235 nodos (límite 2.000). Medición reproducible: `npm run check:perf`. El presupuesto está ajustado: antes de agregar imágenes o secciones nuevas, extraer CSS/JS a archivos cacheables o revisar el límite en `budgets.json` con justificación.
- **Accesibilidad:** objetivo WCAG 2.2 AA en flujos críticos; gate `axe-core` en CI con **0 violaciones** permitidas (`budgets.json`). Evidencia en `artifacts/a11y-report.json` (CI) y `docs/AUDITORIA_PLAYBOOK.md`.
- **Privacidad:** sitio estático sin cookies, sin analítica de terceros y sin solicitudes a terceros en tiempo de ejecución. El formulario de contacto redacta el mensaje localmente en el navegador y abre WhatsApp o el correo (no envía ni almacena datos en el sitio). No publicar credenciales, volcados de API ni metadatos de repositorios privados. Política visible en `privacidad.html` (actualizada 2026-12-18). El monitoreo de producción incluye una verificación de regresión que exige `repos_list.json` → HTTP 404.
- **Analítica:** descartada por privacidad (decisión documentada en ADR-001 y `docs/OPERACION.md`); si se requiere medición de conversiones, usar GoatCounter/Plausible y actualizar `privacidad.html`.
- **Dependencias externas en tiempo de ejecución:** ninguna de terceros (fuentes auto-hospedadas). Los enlaces `target="_blank"` siempre llevan `rel="noopener"`.
- **Mantenimiento de dependencias de desarrollo (política):** revisión trimestral con `npm outdated` / `npm audit`; actualizar `html-validate`, `playwright` y `axe-core` en una rama con `npm run verify` + CI en verde; no añadir dependencias de runtime sin ADR.

## Calidad y verificación automática

Guía completa en `docs/PLAN_FASES.md` (plan por fases y bitácora de avance) y `docs/OPERACION.md`.

```bash
npm ci                 # instala dependencias de desarrollo (solo para verificación)
npm run verify         # ejecuta todas las verificaciones locales
```

| Script | Qué verifica | Herramienta |
|---|---|---|
| `npm run check:html` | HTML válido en `index.html` y `cv.html` | `html-validate` |
| `npm run check:links` | Anclas internas, recursos locales (incl. fuentes), HTTPS y `noopener` | `scripts/check-links.mjs` |
| `npm run check:links:external` | 19 demos de Vercel + GitHub + LinkedIn (reintentos y timeout) | `scripts/check-links.mjs --external` |
| `npm run check:secrets` | Patrones de claves/tokens/contraseñas en el repo | `scripts/check-secrets.mjs` |
| `npm run check:a11y` | `axe-core` en `index.html` y `cv.html`, filtros, consola y móvil 390 px | Playwright + axe-core |
| `npm run check:perf` | LCP, CLS, peso inicial local y nodos DOM contra `budgets.json` | Playwright |
| `npm run check:prod` | Uptime del sitio publicado, recursos, fuentes y regresión de privacidad (`repos_list.json` debe ser 404) | `scripts/check-prod.mjs` |

- **CI:** `.github/workflows/quality.yml` corre en cada `push` a `main`, `pull_request` y ejecución manual (3 jobs: calidad estática, accesibilidad/rendimiento y enlaces externos). Los reportes quedan como artefacto `reportes-calidad` (14 días).
- **Monitoreo programado:** `.github/workflows/monitor.yml` se ejecuta a diario (11:00 UTC / 06:00 Colombia) y bajo demanda: verifica producción y enlaces externos; si algo falla abre o comenta un issue con la etiqueta `monitor` y marca la ejecución en rojo (GitHub notifica al propietario); cuando todo vuelve a estar OK, comenta y cierra el issue automáticamente. Runbook en `docs/OPERACION.md`.
- **Navegador local:** si Playwright no encuentra Chromium instalado, usa `PW_CHANNEL=chrome npm run check:a11y` (o `npx playwright install chromium`).
- **Evidencia:** `artifacts/a11y-report.json` y `artifacts/perf-report.json` (ignorados por Git, se publican como artefacto en CI).

Antes de cerrar un cambio: previsualizar en escritorio y móvil (~390 px), consola sin errores, `npm run verify` en verde y actualizar `CHANGELOG.md`/handoff si aplica.

## Autor

Estiben Rafael Capdevilla Pacheco — Ingeniero de Sistemas · Desarrollador Full Stack · Docente de Tecnología e Informática.
