## Resumen

<!-- Qué cambia y por qué. Referencia el requisito o la fase del plan si aplica. -->

## Checklist del Playbook (Definition of Done)

- [ ] Diff pequeño y enfocado; sin cambios accidentales.
- [ ] Criterios de aceptación verificables cumplidos y demostrados con evidencia.
- [ ] `npm run verify` en verde (HTML, enlaces internos, secretos, axe, presupuesto de rendimiento) o justificación de lo omitido.
- [ ] Revisión manual en escritorio (1440 px) y móvil (~390 px), sin errores de consola.
- [ ] Seguridad y privacidad: sin secretos, credenciales ni datos privados nuevos.
- [ ] Accesibilidad: sin violaciones críticas/serias de axe; teclado, contraste y semántica revisados.
- [ ] Rendimiento dentro de presupuesto (LCP < 2,5 s en CI / objetivo 1,5 s real, CLS < 0,05, peso local < 250 KB).
- [ ] Documentación actualizada si aplica: `README.md`, `docs/PLAN_FASES.md` (bitácora), `CHANGELOG.md`, ADR/handoff.
- [ ] Plan de rollback indicado (revertir commit y push a `main`).
- [ ] Riesgos residuales declarados.

## Evidencia

<!-- Comandos ejecutados, capturas, enlaces a la ejecución de CI o reportes en artifacts/. -->

## Rollback

<!-- Cómo se revierte este cambio. -->
