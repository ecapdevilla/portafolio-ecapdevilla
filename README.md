# Portafolio profesional · Estiben Rafael Capdevilla Pacheco

Sitio personal estático que presenta el perfil profesional, 18 proyectos desplegados en Vercel, servicios, trayectoria, hoja de vida y canales de contacto.

- **En producción:** https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Repositorio:** https://github.com/ecapdevilla/portafolio-ecapdevilla (rama `main`)
- **Nivel del proyecto (Playbook v2):** Nivel 1 — MVP / pequeño (sitio estático sin backend ni datos de usuarios).
- **Responsable:** Estiben Rafael Capdevilla Pacheco.

## Estructura

```
index.html                  Página principal (HTML + CSS + JS embebidos)
cv.html                     Hoja de vida web imprimible (fuente del PDF)
HV_Estiben_Capdevilla.pdf   Hoja de vida en PDF (generada desde cv.html)
foto-perfil.jpg             Fotografía profesional optimizada (640×640)
docs/                       Plan de fases, auditoría, operación, ADR y handoffs
AGENTS.md                   Reglas de trabajo para personas y agentes de IA
CHANGELOG.md                Historial de versiones
LICENSE                     Aviso de autoría (todos los derechos reservados)
```

## Levantar y previsualizar (menos de 5 minutos)

No requiere instalación ni build. Solo Python 3 (o cualquier servidor estático):

```bash
python -m http.server 8790
# abrir http://127.0.0.1:8790/index.html
```

Alternativa: abrir `index.html` directamente en el navegador (todo funciona sin servidor salvo la descarga del informe MD del proyecto Lauritzen, que no aplica a este sitio).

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
Reemplazar `foto-perfil.jpg` manteniendo proporción cuadrada (ideal 640×640, JPG < 100 KB) para no afectar el rendimiento.

### 4. Contacto y textos
Buscar en `index.html` el número `573023233326` (enlaces `wa.me`), el correo `estiben.capdevilla@gmail.com` y las URLs de LinkedIn/GitHub. Actualizarlos en todos los lugares donde aparezcan.

## Despliegue y rollback (runbook)

- **Despliegue:** `git push origin main`. GitHub Pages publica automáticamente desde la raíz de `main` (tarda ~30–60 s). Verificar con recarga forzada o `?v=<numero>`.
- **Verificación post-despliegue:** abrir la URL de producción, revisar consola sin errores, probar un filtro de proyectos y confirmar que la fecha de `Last-Modified` corresponde al último commit.
- **Rollback:** `git revert <sha-del-commit>` y `git push origin main` (o volver a desplegar el commit anterior). GitHub Pages sirve la versión anterior en menos de 1 minuto. No se requiere acceso a base de datos ni migraciones.
- **Recuperación total:** clonar el repositorio desde GitHub (existe copia local adicional) y activar Pages en `Settings → Pages → Deploy from a branch: main / (root)`.
- **No probar cambios directamente en producción:** previsualizar en local; para cambios grandes usar una rama y Pull Request.

## Presupuestos y criterios de calidad

- **Rendimiento (medido 2026-12-17):** LCP/FCP ~0,41 s, TTFB ~151 ms, CLS 0, HTML 22,5 KB gzip, imagen 53 KB. Presupuesto objetivo: LCP < 1,5 s en 4G, CLS < 0,05, peso inicial < 250 KB.
- **Accesibilidad:** objetivo WCAG 2.2 AA en flujos críticos; `axe-core` sin violaciones críticas ni serias antes de publicar. Evidencia en `docs/AUDITORIA_PLAYBOOK.md`.
- **Privacidad:** no publicar credenciales, volcados de API ni metadatos de repositorios privados. Los datos de contacto son profesionales y voluntarios. Sin cookies ni analítica de terceros por ahora.
- **Dependencias externas:** Google Fonts (CDN) con fallback a fuentes del sistema; enlaces `target="_blank"` siempre con `rel="noopener"`.

## Calidad y verificación

Guía completa en `docs/PLAN_FASES.md` (plan por fases y bitácora de avance) y `docs/OPERACION.md`. Antes de cerrar un cambio:

1. Previsualizar en local (escritorio y móvil ~390 px).
2. Consola del navegador sin errores.
3. No introducir secretos, archivos temporales ni volcados de datos.
4. Actualizar `CHANGELOG.md` y el handoff en `docs/handoffs/` si el cambio lo amerita.

## Autor

Estiben Rafael Capdevilla Pacheco — Ingeniero de Sistemas · Desarrollador Full Stack · Docente de Tecnología e Informática.
