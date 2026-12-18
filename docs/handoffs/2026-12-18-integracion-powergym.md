# Handoff — Integración de PowerGym en el portafolio (2026-12-18)

## Cambio
- Añadida tarjeta destacada **PowerGym — Gestión de gimnasio** en `index.html` → `PROJECTS` (categoría `gestion`), con URL de demo https://powergym-beige.vercel.app/ y stack Next.js, TypeScript, Supabase y RLS.
- Contador de proyectos actualizado de 18 a **19** (`#statProjects`), `scripts/a11y.mjs` (`allCount === 19`), `scripts/check-links.mjs` (mínimo 19), textos de los workflows `quality.yml`/`monitor.yml` y README.
- `CHANGELOG.md` actualizado con la sección `[Sin publicar]`.

## Verificación
- `npm run verify` (html-validate, enlaces internos, secretos, axe-core y presupuesto de rendimiento) y CI de GitHub Actions en `main`.
- Demo de PowerGym verificada en producción: https://powergym-beige.vercel.app/ (`check:prod` OK; login demo admin con datos de ejemplo).
- `npm run check:links:external` verifica la nueva URL junto a las demás demos.

## Rollback
- Revertir el commit en `ecapdevilla/portafolio-ecapdevilla` y push a `main` (GitHub Pages republica en ~30-60 s).
