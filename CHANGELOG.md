# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.1.0] — 2026-12-17 · Fases 0 y 1 del plan de madurez

### Añadido
- Documentación base: `README.md`, `AGENTS.md`, `docs/PLAN_FASES.md`, `docs/AUDITORIA_PLAYBOOK.md`, `docs/OPERACION.md`, ADR-001, `CHANGELOG.md` y handoff inicial.
- `.gitignore`, `.editorconfig` y `LICENSE` (aviso de autoría).
- Metadatos y accesibilidad en `cv.html` (`meta description`, Open Graph, `<main>`, dimensiones de imagen, `type="button"`).

### Seguridad y privacidad
- Eliminado `repos_list.json` del repositorio y del sitio publicado (contenía metadata de 2 repositorios privados).

### Accesibilidad (WCAG 2.2 AA)
- `#filters` pasa de `role="tablist"` inválido a `role="group"` con `aria-pressed` en los botones.
- Contraste corregido en `.stack-label`, `.wa-fab-label`, botones verdes de WhatsApp (`#15803d`, 5,0:1) y gradiente primario (`#1d4ed8 → #4338ca`, ≥6,7:1).
- Capa oscura en portadas de proyectos para mejorar el contraste del texto blanco sobre gradientes.
- Botón flotante de WhatsApp y "Volver arriba" dentro de landmark `<aside aria-label="Acciones rápidas">`.
- Redes del hero en `<nav aria-label="Redes y contacto directo">`.
- `type="button"` en todos los botones.

### Versiones anteriores
- **1.0.0** (2026-12-17): rediseño del portafolio profesional, foto con sonrisa natural, 18 proyectos con filtros y destacados, servicios, proceso, FAQ, contacto, WhatsApp flotante, barra de progreso, botón volver arriba, footer renovado y hoja de vida en PDF.
