# Operación — Portafolio profesional

Runbook corto para desplegar, verificar, revertir y recuperar el sitio.

## Arquitectura operativa
- **Hosting:** GitHub Pages (sitio estático desde la raíz de `main`).
- **URL:** https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Datos:** ninguno en servidor; el contenido vive en `index.html` y `cv.html`.
- **Dependencias externas en runtime:** ninguna de terceros (fuentes Inter y Sora auto-hospedadas en `fonts/`). Los enlaces a demos llevan a proyectos independientes en Vercel que solo se contactan si el visitante hace clic.
- **Privacidad:** sin cookies, sin analítica de terceros y sin solicitudes a terceros en tiempo de ejecución; el formulario de contacto redacta el mensaje localmente y abre WhatsApp o correo (no guarda datos en el sitio). Política visible en `privacidad.html` (actualizada 2026-12-18). No se publican volcados de API ni metadatos de repositorios privados.
- **Costo:** $0 (GitHub Pages + repositorio público + GitHub Actions en plan gratuito para repositorio público).

## Desplegar
1. Previsualizar en local: `python -m http.server 8790` → `http://127.0.0.1:8790/index.html`.
2. Verificar escritorio y móvil (~390 px), consola sin errores y enlaces tocados.
3. Confirmar que no haya archivos temporales, secretos ni volcados de datos (`git status`).
4. `git push origin main`.
5. Esperar ~30–60 s; GitHub Pages publica automáticamente y comprime con gzip.

## Verificar después del despliegue
- Abrir la URL con `?v=<marca-de-tiempo>` para evitar caché.
- Revisar encabezado `Last-Modified`/tamaño contra el commit publicado (`curl -sI https://ecapdevilla.github.io/portafolio-ecapdevilla/`).
- Probar: filtro de proyectos, menú móvil, descarga de CV, enlaces WhatsApp/correo y consola sin errores.
- Si el cambio tocó interfaz: ejecutar `axe-core` (0 violaciones críticas/serias).

## Rollback
- **Opción recomendada:** `git revert <sha>` y `git push origin main`. GitHub Pages sirve la versión anterior en menos de 1 minuto.
- **Opción alternativa:** restaurar el archivo desde el commit anterior (`git checkout <sha> -- index.html`), confirmar y hacer commit + push.
- No se requiere tocar base de datos ni variables de entorno.
- **Último ensayo de rollback (2026-12-17, release v1.0.0):** commit de prueba `f1cfe6f` (`rollback-drill.txt`) → HTTP 200 en producción; `git revert` `f169aff` → HTTP 404 y home HTTP 200, con ~45 s de propagación de GitHub Pages por paso.

## Recuperación total
1. Clonar `https://github.com/ecapdevilla/portafolio-ecapdevilla.git` (existe además copia local de trabajo).
2. Verificar que existan `index.html`, `cv.html`, `foto-perfil.jpg` y `HV_Estiben_Capdevilla.pdf`.
3. En GitHub: `Settings → Pages → Deploy from a branch: main / (root)` → Save.
4. Esperar la publicación y validar la URL.

## Incidentes frecuentes
| Síntoma | Causa probable | Acción |
|---|---|---|
| La página no refleja el último cambio | Caché de GitHub Pages o del navegador | Esperar 1–2 min, recargar con `?v=...`, revisar pestaña Actions/Pages |
| Enlace de un proyecto no abre | Demo de Vercel caída o renombrada | Verificar en incógnito; actualizar URL en `PROJECTS` o retirar la tarjeta |
| Fuentes con aspecto distinto | CDN de Google Fonts no disponible | Fallback del sistema definido en CSS; no bloquea la página |
| PDF del CV desactualizado | No se regeneró tras editar `cv.html` | Ejecutar el comando de README y publicar el PDF nuevo |

## Monitoreo automático

- **Calidad (cada push/PR):** `.github/workflows/quality.yml` — HTML, enlaces internos, secretos, axe + interacciones + móvil, presupuesto de rendimiento y enlaces externos. Un fallo bloquea la señal de calidad del commit; los reportes quedan como artefacto `reportes-calidad` (14 días).
- **Producción y enlaces (diario 11:00 UTC / 06:00 Colombia y manual):** `.github/workflows/monitor.yml` ejecuta `npm run check:prod` y `npm run check:links:external`.
  - Si todo está OK: escribe resumen en la ejecución y cierra los issues abiertos con etiqueta `monitor`.
  - Si algo falla: abre un issue nuevo (o comenta el existente) con etiqueta `monitor`, el detalle de qué falló y el enlace a la ejecución; la ejecución termina en rojo y GitHub notifica al propietario del repositorio.
- **Cómo responde el responsable:**
  1. Abrir el issue `monitor` o la pestaña Actions y leer qué falló (sitio publicado o enlaces externos).
  2. Si es un enlace de demo caído: verificar en incógnito, actualizar la URL en `PROJECTS` (o retirar la tarjeta si el proyecto ya no existe) y publicar.
  3. Si es el sitio publicado: revisar el último despliegue de GitHub Pages; si el último commit rompió algo, aplicar rollback (sección anterior) y luego corregir con un PR.
  4. Cerrar el issue solo cuando la ejecución de monitoreo vuelva a estar verde (el workflow lo cierra automáticamente al restablecerse).
- **Prueba del chequeo de producción:** `npm run check:prod` local; permite override con `PROD_BASE_URL` para probar escenarios de fallo.
- **Regresión de privacidad:** `check:prod` exige que `repos_list.json` responda 404; si alguna vez vuelve a publicarse, el monitoreo falla y abre issue.

## Política de mantenimiento y dependencias

- **Revisión trimestral:** ejecutar `npm outdated` y `npm audit`; actualizar `html-validate`, `playwright` y `axe-core` en una rama con `npm run verify` + CI en verde; revisar enlaces, CV, foto y el scorecard de `docs/AUDITORIA_PLAYBOOK.md`.
- **Fuentes:** las copias WOFF2 de Inter y Sora están fijadas en `fonts/` (SIL OFL); si se actualizan, reemplazar archivos y volver a medir CLS/peso.
- **Dependencias de runtime:** el sitio no debe incorporar librerías de terceros sin ADR y actualización de `privacidad.html`.
- **Analítica:** descartada por privacidad (sin cookies ni terceros). Si se decide medir tráfico, evaluar GoatCounter o Plausible y actualizar `privacidad.html` antes de publicar.

## Contacto y responsables
- Responsable del repositorio y soporte: Estiben Rafael Capdevilla Pacheco — estiben.capdevilla@gmail.com.
- Frecuencia de revisión sugerida: trimestral (enlaces, CV, foto, dependencias, scorecard del playbook).
