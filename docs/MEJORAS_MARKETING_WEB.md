# Mejoras de marketing web, prospección y CV (revisión con Gemini)

Fecha: 2026-12-18
Fuente: sesión real en Gemini web (navegador del usuario) con 9 capturas de la página (escritorio 1440 px y móvil 390 px) y la URL de producción. Rol solicitado: doctor senior en marketing digital, diseño/UX web, prospección de clientes, copywriting de conversión y CV/marca personal.

## 1. Diagnóstico de Gemini (resumen)

Puntajes 1–10:

| Dimensión | Puntaje | Lectura |
|---|---:|---|
| Diseño visual y UX | 8,0 | Limpio, moderno, buen contraste y ritmo; superior al promedio de freelancers. |
| Claridad de propuesta | 6,0 | Se entiende qué hago, pero faltaba a quién resuelvo y qué gana el cliente. |
| Confianza y autoridad | 7,0 | Foto real y 19 proyectos dan respaldo; faltan capturas reales de las apps. |
| Conversión / prospección | 6,5 | Buenos botones de WhatsApp; faltaba pre-calificación del lead. |
| CV y marca personal | 7,5 | Perfil híbrido único (Ingeniero + Magíster en Pedagogía); la dualidad «busco empleo / vendo software» diluía el mensaje. |
| Móvil y accesibilidad | 8,0 | Buena adaptación; detalle en botones flotantes y foto que empujaba el CTA. |

Hallazgos clave:

- El H1 era el nombre propio; para un dueño de pyme el titular debe hablar de su problema/resultado (el nombre ya está en la barra).
- El hero mezclaba mensaje comercial y búsqueda de empleo («oportunidades», «descargar hoja de vida» como CTA secundario).
- Los servicios hablaban en jerga («kardex», «responsive») sin decir para quién son.
- El contacto dependía de abrir WhatsApp sin contexto; convenía pre-calificar en 30 segundos.
- Las tarjetas de proyectos usan degradados con iniciales; ideal futuro: capturas reales de las interfaces.
- El botón de subir y el de WhatsApp quedaban muy juntos en móvil.

## 2. Implementado en esta iteración (2026-12-18)

| Sugerencia | Decisión | Cómo se aplicó |
|---|---|---|
| H1 orientado a resultado | Aplicada | H1: «Software a medida que ordena y hace crecer tu negocio»; nombre en línea de presentación «Hola, soy Estiben Rafael Capdevilla Pacheco». |
| CTA secundario comercial en el hero | Aplicada | «Hablemos de tu proyecto» (WhatsApp con mensaje prellenado) reemplaza a «Descargar hoja de vida»; el CV queda como enlace discreto para reclutadores/docentes: «¿Reclutas talento o buscas perfil docente? Descarga mi hoja de vida (PDF) →». |
| Público objetivo explícito | Aplicada | Copy del hero: «pymes, colegios e instituciones»; «Combino ingeniería y pedagogía…». |
| Copy «Ideal para:» en servicios | Aplicada | Seis tarjetas de servicios con una línea de sector/necesidad real. |
| Formulario estático para leads sin backend | Aplicada (sin terceros) | Formulario local en Contacto (nombre/empresa, necesidad, detalle) que redacta el mensaje en el dispositivo y abre WhatsApp o el correo; validación accesible, `aria-live`, aviso de privacidad; sin cookies ni envíos a servidor. |
| Más contexto en mensajes de WhatsApp | Reforzada | Se conservan los mensajes específicos por servicio y por proyecto; se añaden el del hero y el del formulario. |
| SEO local y datos estructurados | Aplicada | Meta/OG description orientadas a resultado; JSON-LD `Person` con `areaServed` (Barranquilla, Soledad, Cartagena, Colombia), `knowsAbout`, `url`, `image`, `description`. |
| Separar botones flotantes en móvil | Aplicada | `wa-fab` a 16 px y `to-top` a 88 px de separación vertical; ambos alineados a la derecha. |
| Privacidad coherente con el formulario | Aplicada | `privacidad.html` actualizada (18-dic-2026): el formulario redacta en el navegador y no almacena datos en el sitio. |
| Proceso de trabajo antes de FAQ | Ya existía | La sección 03 «Cómo trabajo» (4 pasos) ya está antes de Proyectos y FAQ; no se duplicó. |
| 6 destacados al frente y resto accesible | Ya existía | Proyectos muestra 6 destacados y «Ver los 19 proyectos» con buscador y filtros. |

## 3. Backlog recomendado (no implementado aún)

1. **Capturas reales de las 6 demos destacadas** (alto impacto, esfuerzo medio): reemplazar el degradado con iniciales por capturas limpias de la interfaz (sin datos sensibles), en WebP ligero y `loading="lazy"`; ideal un marco tipo navegador. Medir el presupuesto al agregarlas (hoy 245,6 KB de 250 KB; probablemente requiera subir el límite pactado o mover CSS a archivo cacheable).
2. **Dominio propio** (`estibencapdevilla.com` / `.co`) apuntando a GitHub Pages; actualizar `canonical`, Open Graph y JSON-LD. Mejora percepción de marca y SEO local.
3. **Dos rutas de audiencia** (empresa/pyme vs. colegio/reclutador): landing dedicada o conmutador de modo de visita que priorice proyectos y CTA según el visitante, sin duplicar peso.
4. **Mini-casos de estudio** en los 3 proyectos estrella: problema → arquitectura → resultado operativo («Ver cómo está construido»), sin inventar testimonios.
5. **Calculadora de alcance/cotización**: solo cuando Estiben defina rangos reales de inversión y tiempos; enviar el resumen prellenado a WhatsApp.
6. **Analítica de conversión respetuosa de la privacidad** (p. ej. GoatCounter/Plausible) si se decide medir clics de WhatsApp/descargas; actualizar política de privacidad y consentimiento si aplica.
7. **Prueba social real**: testimonios, logos o métricas de clientes solo con autorización expresa; nunca inventarlos.
8. **CV en dos enfoques**: versión ejecutiva/técnica y versión docente/académica, alineadas con LinkedIn y con la narrativa del portafolio.

## 4. Checklist reutilizable para futuros proyectos

### Mensaje y hero
- [ ] H1 con resultado/beneficio para el cliente, no solo nombre o cargo.
- [ ] Nombre y credenciales visibles en la primera pantalla (barra o línea de presentación).
- [ ] Público objetivo explícito («para pymes, colegios e instituciones»).
- [ ] Diferencial único en una frase (ej.: ingeniería + pedagogía).
- [ ] Botón primario (ver valor: proyectos/demo) y secundario (contacto) visibles en móvil sin hacer scroll.
- [ ] Enlace separado para reclutadores/CV si el sitio también funciona como hoja de vida.

### Conversión y prospección
- [ ] Cada CTA de WhatsApp lleva mensaje prellenado con el servicio/proyecto de origen.
- [ ] Formulario estático de 2–3 campos que arma el mensaje en el dispositivo (sin backend) si no hay servidor.
- [ ] Validación accesible con `aria-live`, foco al error y aviso de privacidad visible.
- [ ] Oferta concreta de bajo riesgo (diagnóstico sin costo, cotización sin compromiso) con afirmaciones reales.
- [ ] Tarjetas de servicio con línea «Ideal para:» y beneficio en lenguaje del cliente.
- [ ] No mezclar mensajes de «vendo software» y «busco empleo» en el mismo CTA principal.

### Confianza y portafolio
- [ ] Foto profesional real y logros verificables.
- [ ] Mostrar primero 6 mejores proyectos; resto con búsqueda/filtros y «ver más».
- [ ] Cuando el presupuesto lo permita: capturas reales de producto, no solo degradados con iniciales.
- [ ] Nunca inventar testimonios, clientes, certificaciones ni métricas.

### SEO, privacidad y rendimiento
- [ ] Meta/OG description orientada a resultado + ciudad/país.
- [ ] JSON-LD con `areaServed`, `knowsAbout`, `url`, `image` y perfiles (`sameAs`).
- [ ] Política de privacidad actualizada si se agrega formulario, analítica o terceros.
- [ ] Fuentes auto-hospedadas, imágenes optimizadas, sin librerías pesadas.
- [ ] Presupuesto de rendimiento y `axe-core` en CI; probar 390 px y escritorio 1440 px.
- [ ] Botones flotantes separados al menos 16 px en móvil para evitar toques accidentales.

### Verificación antes de publicar
- [ ] `npm run verify` (HTML, enlaces, secretos, axe, presupuesto).
- [ ] Pruebas de interacción de filtros, búsqueda, «ver más» y formulario.
- [ ] Capturas de todas las secciones en escritorio y móvil.
- [ ] `npm run check:prod` y CI en verde.

## 5. Segunda revisión con Gemini (v2)

Se reenvió la página actualizada a Gemini con el detalle de los 8 cambios aplicados. Gemini indicó que en ese reintento las capturas no le cargaron, por lo que su segunda nota se basa en la descripción de los cambios y en su revisión previa; la validación visual real se hizo localmente con capturas nuevas (escritorio 1440 px y móvil 390 px).

Puntajes comparativos (v1 → v2):

| Dimensión | v1 | v2 | Variación |
|---|---:|---:|---:|
| Diseño visual | 8,0 | 8,0 | = |
| Claridad de propuesta | 6,0 | 8,5 | +2,5 |
| Confianza | 7,0 | 8,0 | +1,0 |
| Conversión / prospección | 6,5 | 8,5 | +2,0 |
| CV / marca personal | 7,5 | 8,0 | +0,5 |
| Experiencia móvil | 8,0 | 8,5 | +0,5 |
| **Promedio** | **7,1** | **8,25** | **+1,15** |

Lectura de Gemini:

- Lo que mejoró y no debe tocarse: el hero por beneficio + público, la jerarquía de CTAs (CV como micro-enlace), «Ideal para:» en servicios y el formulario pre-cualificador sin backend.
- Riesgos señalados: H1 largo en móvil (verificado localmente: queda en 3 líneas y ambos CTA se ven en la primera pantalla), doble vía de WhatsApp en hero vs. sección 07 y expectativa de redirección al enviar el formulario.
- Tres ajustes sugeridos: (1) copy de botones del formulario que anticipe la redirección; (2) vigilar que el H1 no supere 3 líneas en 390 px; (3) guiar el mensaje de WhatsApp del hero o llevar el CTA al formulario.
- Veredicto: página lista para prospección activa; dirección general correcta (sin plantillas sobrecargadas ni métricas inventadas).

Aplicado tras la v2:

- Botones del formulario: «Abrir WhatsApp con mi mensaje» y «Abrir correo con mi mensaje»; microcopy: «Se abrirá WhatsApp o tu correo con el resumen listo para enviar. Tus datos no se guardan en este sitio.»
- Mensaje prellenado del CTA del hero con cierre guía: «…Lo que necesito resolver es: ».
- H1 móvil verificado en 3 líneas y ambos CTA visibles sin scroll (sin cambios adicionales).

Pendiente del backlog (sin cambios): capturas reales de demos, dominio propio, modo de visita empresa/reclutador, mini-casos de estudio, calculadora con precios reales, analítica respetuosa de privacidad, prueba social real y textos de prospección para WhatsApp/LinkedIn.

## 6. Tercera revisión con Gemini (v3, capturas confirmadas)

En la revisión final Gemini confirmó que veía las 10 capturas adjuntas (6 de escritorio y 4 de móvil). Puntajes:

| Dimensión | Puntaje v3 |
|---|---:|
| Diseño visual | 8,8 |
| Claridad de propuesta | 9,2 |
| Confianza y autoridad | 8,5 |
| Conversión y prospección | 8,7 |
| CV / marca personal | 8,3 |
| Experiencia móvil | 7,8 |
| **Promedio** | **8,55** |

Veredicto: «Sí, está al 95 % y es completamente apta para empezar a prospectar hoy mismo»; dirección general correcta y muy por encima del promedio de portafolios de desarrolladores en Latinoamérica.

Sugerencias y decisiones:

1. **Solapamiento de botones flotantes en móvil (aplicada):** WhatsApp flotante se oculta cuando `#contacto` ocupa el centro del viewport (ahí ya está el CTA del formulario); en móvil `wa-fab` baja a 48 px y `to-top` a 38 px semitransparente con blur, separados 16 px. Verificado con prueba de UI: FAB oculto en Contacto y visible al hacer scroll fuera de esa sección.
2. **Elevar RoboRAVE 2026 en «Sobre mí» (aplicada):** el logro internacional pasó a ser el primer ítem, redactado con el premio al inicio y tarjeta destacada en ámbar.
3. **Replantear «Inglés A2» (no aplicada por decisión editorial):** se mantuvo el nivel A2 explícito por honestidad y consistencia con el CV; si Estiben lo desea, puede añadirse contexto real (p. ej. lectura de documentación técnica) o actualizar el nivel cuando corresponda, sin ocultar el dato.
4. **Scrollspy en FAQ (corregida):** Gemini detectó que «Trayectoria» seguía subrayado al estar en FAQ porque el observer no limpiaba el estado al salir de la sección; ahora se usa un `Set` de secciones visibles y se quita el activo cuando la sección no está en el menú. Verificado: activo «Servicios» en Servicios, ninguno en FAQ y «Contacto» en Contacto.
5. **Captura de Trayectoria ausente (aclaración):** no falta la sección; solo se enviaron 10 capturas (límite de Gemini). Trayectoria ya incluye el botón «Ver hoja de vida (PDF)».
6. **Capturas reales de proyectos (backlog):** se mantiene pendiente para una v2 por el presupuesto de peso (246,8 KB de 250 KB); requiere extraer CSS/JS o usar imágenes WebP con carga diferida.

Estado final: `npm run verify` OK, axe 0 violaciones (48 pases), CLS 0, 246,8 KB, 1.197 nodos DOM; `check:prod` 9/9; CI en verde.

## 7. Revisión con ChatGPT (GPT-6 Luna · cuenta Plus de Edwin)

Se mostró la misma página actualizada a ChatGPT usando el modelo más liviano disponible (`GPT-6 Luna`, esfuerzo Medio) para no gastar recursos innecesarios. ChatGPT confirmó que veía las 10 capturas (escritorio y móvil) y consultó el contenido publicado.

Puntajes:

| Dimensión | Puntaje |
|---|---:|
| Diseño visual | 8,8 |
| Claridad de propuesta | 9,0 |
| Confianza | 8,4 |
| Conversión y prospección | 8,6 |
| CV y marca personal | 8,5 |
| Experiencia móvil | 8,1 |
| **Global** | **8,6** |

Veredicto: nivel profesional para presentarse comercialmente; listo para enviar a clientes pymes, colegios e instituciones, reclutadores, LinkedIn y prospección por WhatsApp, sin rediseñar de nuevo ni añadir backend, librerías, animaciones ni testimonios sin verificar.

Recomendaciones y decisiones:

1. **Eliminar superposición móvil (aplicada):** se ocultó por completo el botón flotante «volver arriba» en móvil (dejando solo el de WhatsApp, que ya se oculta en Contacto) y se mantiene la navegación normal del menú. Verificado en 390 px.
2. **Más credibilidad en proyectos (aplicada parcialmente):** se reescribieron las descripciones de los 3 primeros proyectos para liderar con el problema/resultado (Apartamentos Cartagena, IED San Miguel Arcángel y Barbería El Corte). No se añadieron etiquetas de propiedad/cliente porque no hay información verificada para clasificarlos como propios, demo o de terceros; decisión pendiente para Estiben.
3. **Más visibilidad del CV en móvil (aplicada):** el enlace «¿Reclutas talento o buscas perfil docente? Descarga mi hoja de vida (PDF) →» se movió justo debajo de los dos botones del hero, quedando visible en la primera pantalla móvil sin quitar protagonismo al CTA comercial.
4. **Filtros cortados en móvil (aplicada):** los filtros de proyectos ahora se envuelven en varias filas en móvil, sin scroll horizontal oculto ni cortes; todos los contadores quedan visibles.

Pendiente de validar en una revisión formal de accesibilidad (no detectado por axe): auditoría completa con lector de pantalla, foco a 200 % de zoom y prueba de contraste de etiquetas pequeñas. El chequeo automático actual (`axe-core`, HTML, enlaces y presupuesto) sigue en verde.

## 8. Convergencia de ambos expertos

| Punto | Gemini (v3) | ChatGPT (GPT-6 Luna) |
|---|---|---|
| Promedio / global | 8,55 | 8,6 |
| Veredicto | Lista al 95 %, prospectar hoy | Lista para clientes, colegios y reclutadores |
| Rediseño adicional | No necesario | No necesario |
| Superposición móvil | Señalada | Señalada como prioridad alta (aplicada) |
| Capturas reales / credibilidad de proyectos | Backlog v2 | Recomendado, sin bloquear lanzamiento |
| CV visible para reclutadores | Bien integrado | Mejorar visibilidad móvil (aplicado) |
| Backend, cookies, terceros | Mantener estático | Mantener estático |

Conclusión: ambos evaluadores externos coinciden en que la dirección es correcta, la página está lista para prospección y las mejoras restantes son incrementales (capturas reales de proyectos, dominio propio, casos de estudio y metadatos de propiedad si Estiben los confirma), no bloqueantes.

## 9. Investigación de referentes y mejoras de apariencia (2026-12-18)

Se revisaron en navegador sitios personales de perfiles híbridos (ingeniería + educación/consultoría) y referentes de portafolios para reclutadores:

| Referencia | Qué aporta | Decisión |
|---|---|---|
| Camilo Osorio — https://camilosorio.com/ | Editorial limpio, tipografía grande, «En números», proyectos seleccionados, servicios IA/automatización, ES/EN | Inspiración visual; no copiar H1 basado solo en nombre. |
| Brittany Chiang — https://brittanychiang.com/ | Columna fija, experiencia con impacto, proyectos con imagen, writing | Tomar casos de estudio e impacto (pendiente). |
| Kent C. Dodds — https://kentcdodds.com/ | Ingeniero + educador; promesa de valor, formación productizada, cursos | Crear sección de formación/talleres para instituciones (aplicado). |
| Josh W. Comeau — https://joshwcomeau.com/ | Desarrollador + educador; marca lúdica, cursos interactivos, contenido | Tomar formación interactiva; no copiar ilustraciones caricaturescas. |
| Sara Soueidan — https://sarasoueidan.com/ | UI engineer/educadora; tono cercano, blog, newsletter, curso | Tomar calidez y visibilidad de formación (aplicado parcial). |
| Julian Rivera — https://jrssystems.tech/portfolio/en/ | Full stack colombiano + docente; CV visible en navbar, ES/EN, «Now» | Tomar CV en barra/menú y bilingüe (CV aplicado; EN pendiente). |

Descartados: Kassaw Ayalew (dominio en venta) y Cara Phillips (diseño desactualizado).

Aplicado en esta iteración:
- Botón `CV` en la barra superior de escritorio y enlaces `Formación` + `Hoja de vida (PDF)` en el menú móvil.
- Nueva sección `#formacion` oscura «Formación y talleres» con tres enfoques (IA aplicada al aula, robótica y pensamiento computacional, microclases y recursos interactivos) y CTA de WhatsApp para instituciones.
- Limpieza de comentarios y espacios del CSS embebido para sostener el peso inicial en **248,8 KB** (límite 250 KB); 1.235 nodos DOM.
- Documentado en `docs/handoffs/2026-12-18-formacion-talleres-cv-nav.md`.

Pendiente al recibir testimonio real de Michelle con autorización: integrar sección de testimonios (2–3 reales). Backlog: casos de estudio + capturas reales, versión EN bajo demanda, dominio propio y ampliar oferta de talleres si Estiben desea precisar formatos/duración.
