# Operación — Portafolio profesional

Runbook corto para desplegar, verificar, revertir y recuperar el sitio.

## Arquitectura operativa
- **Hosting:** GitHub Pages (sitio estático desde la raíz de `main`).
- **URL:** https://ecapdevilla.github.io/portafolio-ecapdevilla/
- **Datos:** ninguno en servidor; el contenido vive en `index.html` y `cv.html`.
- **Dependencias externas:** Google Fonts (CDN). Los enlaces a demos llevan a proyectos independientes en Vercel.
- **Costo:** $0 (GitHub Pages + repositorio público).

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

## Contacto y responsables
- Responsable del repositorio y soporte: Estiben Rafael Capdevilla Pacheco — estiben.capdevilla@gmail.com.
- Frecuencia de revisión sugerida: trimestral (enlaces, CV, foto, dependencias, scorecard del playbook).
