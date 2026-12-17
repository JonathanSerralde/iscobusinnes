# ISCOBusiness · Pendientes del portal institucional

**Revisión del 17 de diciembre de 2026** · Rama `main` · Versión `eaa797e` · [Abrir en local](http://127.0.0.1:9002/)

**Punto de partida.** Contacto y Vinculación muestran éxito sin enviar la solicitud. El buzón confidencial desemboca en el formulario general. Conviene empezar por esos tres recorridos antes de ampliar la captación de personas y organizaciones.

[Atención](#p0-atencion) · [Acceso y contenidos](#p1-acceso-y-contenidos) · [Mejoras](#p2-mejoras) · [Seguimiento](#seguimiento)

[Diagnóstico](#diagnostico) · [Pruebas](#pruebas) · [Análisis por página](#paginas) · [Navegación](#navegacion) · [Rendimiento](#rendimiento)

Las casillas representan trabajo pendiente. La prioridad es una propuesta basada en el impacto observado. Al retomar una tarea, usar su identificador para relacionarla con la [especificación correspondiente](../specs/README.md). Antes de programar, comprobar que la especificación aprobada cubre requisitos, diseño, tareas y pruebas, según [AGENTS.md](../AGENTS.md). El diagnóstico conserva las mediciones originales para comparar después de cada cambio.

<a id="p0-atencion"></a>

## P0 · Atención y recepción de solicitudes

- [ ] **P0-01 · [Contacto](../src/frontend/components/contacto/contact-form.tsx#L21).** Sustituir la confirmación por temporizador por una respuesta del canal receptor. Verificar que el área puede localizar una consulta de prueba. Ante un fallo, conservar los campos, explicar el problema y permitir reintentar.
- [ ] **P0-02 · [Vinculación](../src/app/vinculacion/vinculacion-form.tsx#L22).** Asegurar que la mesa reciba la propuesta completa. Probar aceptación, rechazo y desconexión. Mostrar el acuse solo tras la recepción y confirmar el plazo que el equipo puede atender.
- [ ] **P0-03 · [Buzón confidencial](../src/app/transparencia/page.tsx#L598).** Definir responsable y destino específico. Comprobar con una comunicación ficticia que el recorrido sale del buzón, llega a su área y evita el formulario de Bachillerato. Mantener el contenido de la comunicación fuera de la URL.

Mientras se habilita la recepción, ofrecer únicamente canales cuya atención esté confirmada y describir el paso que le corresponde a la persona.

<a id="p1-acceso-y-contenidos"></a>

## P1 · Acceso, atención y contenidos

### Formularios y canales

- [ ] **P1-01 · [Conservar el motivo](../src/app/contacto/page.tsx#L423).** Revisar los 31 enlaces inventariados. Hacer que `tema`, `servicio`, `motivo`, `doc` y `evento` preparen la consulta correcta. Comprobar el asunto en pantalla y en el mensaje recibido. Tratar el buzón según P0-03.
- [ ] **P1-02 · Validar teléfonos.** En Contacto y Vinculación, aceptar diez dígitos, normalizar los espacios del formato sugerido y rechazar letras o longitudes incorrectas tanto en la interfaz como en la recepción.
- [ ] **P1-03 · [Atención empresarial](../specs/02-vinculacion-corporativa-b2b/requirements.md).** Contrastar la especificación 02 con la mesa actual. Conservar el sector de origen, precisar qué organizaciones requieren campos de plantilla, estándar y sede, y comprobar el acceso al canal prioritario.
- [ ] **P1-04 · [Teléfono y WhatsApp](../src/frontend/lib/contacto.ts).** Comprobar la recepción de llamadas y mensajes en la línea única de Ciudad de México tras la publicación. En el Centro, activar el [envío SMTP en el VPS](../specs/12-registro-asesoria/activacion-vps.md) y comprobar la recepción de una ficha de prueba en Webmail.

### Navegación y accesibilidad

- [ ] **P1-05 · [Cabecera adaptable](../src/frontend/components/layout/header.tsx#L112).** Mantener visibles el logotipo, el botón de menú y la acción de escritorio sin desplazamiento horizontal. Probar los nueve recorridos desde 320 px y las etiquetas largas a 1024 px. Dejar un solo cierre en español en el panel móvil.
- [ ] **P1-06 · [Desplegables](../src/frontend/components/layout/header.tsx#L161).** Permitir abrir Institución y Educación mediante teclado y toque. Comprobar Enter, Espacio, Tab, Escape, retorno del foco y anuncio del estado expandido.
- [ ] **P1-07 · Acciones de tarjetas.** Revisar [Inicio](../src/app/page.tsx#L205) y [Nosotros](../src/app/nosotros/page.tsx#L836). Al tabular, hacer visibles los enlaces y mantenerlos visibles hasta que el foco abandone la tarjeta.
- [ ] **P1-08 · Cinta y anclas.** Corregir la separación entre cabecera y cinta y la superposición de 40 px observada en Inicio. Validar destinos con etiquetas de una y dos líneas. Conservar la cinta oculta por debajo de 1024 px.
- [ ] **P1-09 · [Centro en móvil](../src/app/centro-de-asesoria/page.tsx#L309).** Eliminar los 10 px de desborde a 390 px manteniendo el desplazamiento interno de las tarjetas. Verificar que el acceso fijo al registro no tape controles.
- [ ] **P1-10 · [Contraste de botones](../src/app/globals.css#L929).** Revisar el texto blanco sobre los degradados dorado y azul, incluidos los estados de interacción. Registrar las mediciones resultantes frente a los objetivos del [PRD](../PRD.md).

### Información que consulta el público

- [ ] **P1-11 · [Transparencia](../src/app/transparencia/page.tsx#L539).** Distinguir consulta directa, descarga y solicitud de copia. Validar los dos accesos directos y que las ocho solicitudes restantes conserven el documento sin publicar material restringido.
- [ ] **P1-12 · [Aviso de privacidad](../src/app/aviso-de-privacidad/privacy-interactive.tsx#L164).** Explicar la duración real de las selecciones y cómo formalizarlas. Probar recarga e impresión. Cotejar razón social y correo ARCO con la versión institucional validada antes de corregirlos.
- [ ] **P1-13 · [Biblioteca y artículos](../src/app/conocimiento/page.tsx#L565).** Vincular los tres textos completos y los cuatro recursos autorizados disponibles. Si se ofrecen extractos o acceso bajo solicitud, identificarlo en las fichas y en el indicador de acceso abierto.
- [ ] **P1-14 · [Agenda](../src/app/conocimiento/page.tsx#L229).** Archivar las tres actividades vencidas de octubre y noviembre de 2026. Verificar los estados antes, durante y después del cierre y el caso sin eventos activos.
- [ ] **P1-15 · [Oferta y respaldo documental](../src/app/educacion-continua/program-catalog.tsx#L37).** Cotejar las seis fichas, sus fechas, modalidad y registros aplicables con los mensajes de Inicio, Nosotros y Contacto. Revisar el alcance del indicador de validez oficial y confirmar qué área atiende las consultas del Acuerdo 286.
- [ ] **P1-16 · [Decisiones del Centro](../specs/08-identidad-centro-asesoria/tasks.md).** Vincular las decisiones de Dirección sobre operación, precios, sedes, horarios, herramientas, fotografías y acentos adicionales. Conservar la identidad interna autorizada por ADR-010 y revisar también el [mapa de 22 módulos](../specs/07-mapa-curricular-modular/tasks.md).

<a id="p2-mejoras"></a>

## P2 · Mejoras editoriales y técnicas

- [ ] **P2-01 · [Catálogo](../src/app/educacion-continua/program-catalog.tsx#L149).** Conseguir resultados equivalentes con y sin tilde. Hacer que las cinco líneas abran el catálogo con el filtro correspondiente y que el filtro SECTEI use un dato explícito.
- [ ] **P2-02 · Recorridos largos.** Reducir repeticiones entre ejes y unidades de Nosotros. Facilitar el salto al catálogo, a la biblioteca y a los formularios desde el menú móvil y los enlaces de origen. Comparar con las distancias medidas en el apartado 5.
- [ ] **P2-03 · [Certificación](../src/app/certificacion-de-competencias/page.tsx).** Unificar las dos acciones equivalentes de Inicio, identificar la salida al portal ECE y alinear el mapa del PRD con ADR-009. Conservar el destino externo y las cuatro redirecciones 307.
- [ ] **P2-04 · Componentes compartidos.** Extraer la cinta repetida en nueve rutas tras comprobar P1-08. Conservar las cinco opciones de Inicio, las siete interiores y la variante del Centro. Revisar el valor predeterminado de opacidad de [HeroSection](../src/frontend/components/shared/hero-section.tsx).
- [ ] **P2-05 · [Sistema visual](../src/app/globals.css).** Revisar tokens repetidos, familias tipográficas, clases de botón, colores por unidad en Transparencia y franjas consecutivas en Nosotros. Comparar con Inicio y las decisiones de [MEMORY.md](../MEMORY.md).
- [ ] **P2-06 · Fotografías.** Dar prioridad al banner, ofrecer tamaños adecuados y diferir imágenes inferiores. Comparar los bytes de los cinco JPEG iniciales con los 3.89 MB registrados, comprobando la calidad visual en móvil y escritorio.
- [ ] **P2-07 · [Metadatos](../src/app/layout.tsx#L26).** Resolver la marca repetida en cuatro títulos, el nombre de Inicio y las direcciones canónicas de Nosotros y Vinculación. Revisar vistas al compartir y fechas del [mapa del sitio](../src/app/sitemap.ts).
- [ ] **P2-08 · Pruebas y documentación.** Automatizar los recorridos de recepción, navegación y redirección. Conciliar el índice de especificaciones con las tareas abiertas. Planificar la transición del comando de lint en desuso.

<a id="seguimiento"></a>

## Seguimiento

Marcar la casilla correspondiente tras verificar su criterio de cierre y registrar aquí la evidencia sin datos personales. Para cambios de implementación, ejecutar `npm run typecheck` y `npm run lint`, además de las pruebas específicas de la tarea.

| ID | Fecha | Especificación o cambio | Evidencia de cierre |
|---|---|---|---|

---

<a id="diagnostico"></a>

## Diagnóstico original del portal

El portal permite recorrer la oferta, conocer la asociación y solicitar orientación en el Centro de Asesoría. Las observaciones siguientes describen la versión revisada. Las referencias de línea corresponden a esa versión. Para reproducir los recorridos, iniciar el servidor con `npm run dev -- --hostname 127.0.0.1`.

<a id="pruebas"></a>

## 1. Qué se pudo comprobar

Se revisaron `AGENTS.md`, `PRD.md`, las decisiones de `MEMORY.md`, las especificaciones relevantes, los archivos de las rutas, los componentes, los estilos y las conexiones entre ellos. Los resultados de navegador corresponden a Chrome con Playwright y al servidor de desarrollo de Next.js en el equipo local.

- Las nueve páginas de contenido devolvieron **HTTP 200**, con un solo `h1` por página y sin identificadores duplicados en el estado inicial. No se observaron excepciones de la aplicación ni respuestas locales de error durante ese recorrido.
- Las nueve cintas se ocultaron a 320, 390 y 768 px. Se mostraron a 1024 y 1440 px. En Inicio también se comprobó el corte a 1023 px. Se probaron cinco tamaños por página y varios anchos intermedios en Inicio.
- Se cotejaron los enlaces internos renderizados con las rutas y anclas disponibles. Los cuatro destinos de redirección respondieron con 307. El aviso en Word, `/robots.txt` y `/sitemap.xml` respondieron con 200.
- `npm run typecheck` y `npm run lint` terminaron con código 0. ESLint no dio errores ni advertencias de reglas. Next.js avisó que el comando `next lint` está en desuso.
- Se usaron datos ficticios y se bloquearon las peticiones durante las pruebas de envío. Se excluyeron los destinos externos, la entrega de correos o mensajes, el funcionamiento de mapas en línea y la operación real del portal ECE. La revisión no acredita vigencias, procedencia fotográfica ni cumplimiento legal. Tampoco mide rendimiento de producción ni certifica accesibilidad integral.
- Se conservó el servidor de desarrollo. No se hizo una compilación de producción sobre su directorio `.next` ni se modificó la implementación.

## 2. Cómo funciona el proyecto

### Estructura técnica

| Capa | Implementación actual | Consecuencia práctica |
|---|---|---|
| Arranque | `package.json` usa Next.js 15.5.9 con App Router, React 19, TypeScript estricto y Turbopack. El comando local es `npm run dev -- --hostname 127.0.0.1`. | El puerto 9002 ya viene fijado. La dirección de escucha limita la prueba al equipo local. |
| Marco común | `src/app/layout.tsx` define idioma es-MX, fuentes, metadatos, JSON-LD de organización, salto al contenido, cabecera, cuerpo, pie, WhatsApp y avisos. | Un cambio en cabecera o botón flotante repercute en todas las páginas. |
| Páginas | Los archivos `src/app/**/page.tsx` componen la vista desde el servidor. La mayoría de los textos, indicadores y listas se editan en el propio código. | Los cambios editoriales requieren actualizar el proyecto. El estado de una convocatoria puede sobrevivir a su fecha. |
| Interacción | Componentes React de cliente para la cabecera, el formulario, las preguntas frecuentes, los filtros, las preferencias de privacidad y el recorrido de estudio. | Hay estado local e interacciones utilizables. La interfaz puede mostrar una confirmación sin almacenar nada. |
| Presentación | Tailwind 3.4, variables de `globals.css`, Lucide, controles en `src/frontend/components/ui` y componentes compartidos en `shared`. | Ya existen piezas para mantener la identidad sin rediseñar cada ruta. |
| Datos e integraciones | Genkit define un flujo de optimización editorial en `src/backend/ai/flows/optimize-content-for-seo.ts`. Lo importa el entorno de desarrollo. Firebase figura entre las dependencias. | No se encontró uso del flujo desde las páginas ni un cliente Firebase, ruta de API o acción de servidor que reciba las solicitudes de estos formularios. |

### Reutilización real

Ocho páginas usan `HeroSection` y siete usan `CtaSection`. El Centro tiene apertura y cierre propios. El Aviso termina con enlaces de retorno y contacto. `TrustBar` e `ImpactModel` se renderizan en Nosotros. `SectionHeading` se usa allí y en Transparencia. Vinculación utiliza `ProcessSteps`. Educación Continua, Vinculación, Conocimiento y Contacto comparten `FaqAccordion`. El Centro incorpora un acordeón propio con filtros temáticos.

La cinta de navegación se escribe por separado en las nueve rutas. Inicio tiene cinco opciones y las demás tienen siete. Esto explica por qué un mismo ajuste de alineación exige revisar varios archivos. El Centro contiene unas 1,550 líneas de página y Nosotros y el Aviso superan las 1,100 cada uno. Conviene separar primero los datos variables y la cinta compartida. El número de líneas por sí solo no justifica reescribir una página.

### Rutas de compatibilidad verificadas

| Entrada | Destino de la respuesta 307 | Interpretación |
|---|---|---|
| `/que-hacemos` | `/nosotros#que-hacemos` | Mantiene un solo conjunto de seis ejes. |
| `/ecosistema` | `/nosotros#ecosistema` | Conserva la página maestra de las unidades. |
| `/prepa-abierta` | `/centro-de-asesoria` | El prerregistro activo pertenece al Centro. Todavía existe un archivo de formulario anterior en la carpeta del alias. |
| `/certificacion-de-competencias` | `https://iberica.iscobusiness.edu.mx/` | ADR-009 delega la operación de ECE760-26. La regla se declara tanto en `next.config.ts` como en la página de redirección. |

## 3. Dónde se interrumpe la atención

### Dos formularios que simulan la recepción

En [Contacto](http://127.0.0.1:9002/contacto#formulario) y [Vinculación](http://127.0.0.1:9002/vinculacion#formulario) se completaron los campos con valores ficticios. Se interceptó cualquier intento de red después de cargar cada formulario. Ambos aceptaron `abc` en el teléfono y mostraron éxito con **cero peticiones intentadas**. El código confirma que el evento se cancela, se inicia un temporizador y se sustituye el formulario por el mensaje final.

| Flujo | Qué ve la persona | Qué hace la aplicación | Referencia |
|---|---|---|---|
| Contacto | Consulta registrada y promesa de respuesta en 24 horas hábiles. | Espera 1 segundo y cambia el estado a éxito. | `src/frontend/components/contacto/contact-form.tsx`, líneas 9–48 y 108–118. |
| Vinculación | Propuesta recibida. Las preguntas frecuentes prometen respuesta en 48 horas hábiles. | Espera 1.2 segundos y cambia el estado a éxito. | `src/app/vinculacion/vinculacion-form.tsx`, líneas 8–48 y 155–165. Plazo en `page.tsx`, línea 259. |
| Centro de Asesoría | Tres pasos, teléfono, correo opcional y preferencia de WhatsApp o llamada. | Envía la ficha al buzón de Asesoría y solo muestra folio tras la aceptación SMTP. Si falla, mantiene las respuestas y ofrece WhatsApp. Pendiente de activación en el VPS. | [Formulario](../src/app/centro-de-asesoria/pre-registration-form.tsx) y [servidor](../src/backend/asesoria/registro.ts). |

Para Contacto y Vinculación, la primera medida es que el botón describa lo que realmente permite hacer. Si el equipo aún carece de un servicio receptor, puede ofrecer un canal atendido y explicar qué paso debe completar la persona. Para habilitar la recepción dentro del sitio, se requiere validación en servidor, destino por área, confirmación de recepción y manejo de errores con reintento. El buzón confidencial requiere una ruta de atención diferenciada.

### Se pierde el motivo de la consulta

Se contaron **31 enlaces renderizados** que llevan parámetros a Contacto. Se cuentan apariciones, incluso cuando comparten destino. El formulario siempre arranca con «Persona interesada» y «Centro de Asesoría». Tampoco utiliza el documento, evento o programa solicitado para preparar el mensaje.

| Origen | Enlaces | Intención que se pierde |
|---|---:|---|
| Inicio | 1 | Informes de Educación Continua. |
| Nosotros | 2 | Tema o servicio asociado a la unidad. |
| Educación Continua | 8 | Seis programas y dos enlaces de servicio. |
| Transparencia | 10 | Ocho copias documentales y dos accesos de atención. |
| Conocimiento | 10 | Cuatro materiales, tres actividades y tres consultas editoriales o de prensa. |

**Caso reproducido en escritorio.** Desde [Transparencia](http://127.0.0.1:9002/transparencia#buzon), «Acceder al buzón confidencial» lleva a `/contacto?motivo=Transparencia`. La vista abre en la parte superior. El formulario empieza a unos 1,838 px en escritorio y presenta Bachillerato. No existe una opción específica de Transparencia entre los temas.

Conviene conservar el motivo mediante identificadores conocidos de servicio y recurso, llevar a la persona al formulario correcto y mostrarle el asunto antes de enviar. El texto de una queja y otros datos personales deben permanecer fuera de los parámetros de la URL.

<a id="paginas"></a>

## 4. Análisis por sección y página

### [Inicio](http://127.0.0.1:9002/) · Orientación general

**Recorrido.** Cabecera con acción «Explorar rutas», fotografía y titular, cinta de cinco áreas, cuatro bloques fotográficos, franja de indicadores, cuatro tarjetas de certeza y cierre de conversación. La primera pantalla a 1440 × 900 encaja con precisión. La cabecera y su franja ocupan 95 px, el banner 724 px y la cinta unos 80 px.

**Implementación.** `src/app/page.tsx` configura `HeroSection` con opacidad 0.78, escribe los cinco accesos y las cuatro tarjetas directamente y utiliza `CtaSection` al final. El enlace superior `#rutas` sí funciona gracias a un destino auxiliar en la línea 158 dentro de `#programas`. En la prueba el título quedó por debajo de la cinta. Las métricas y las placas documentales están escritas en la propia página. La barra `TrustBar` mencionada por el PRD se encuentra en Nosotros.

**Mejora.** Las dos acciones de certificación de la primera página llevan al mismo portal ECE. Pueden expresar una sola acción inequívoca. El indicador «100% Validez Oficial» engloba programas y certificaciones con alcances distintos. Conviene identificar qué documento ofrece cada programa y su referencia, evitando una garantía genérica. Revisar líneas 205, 296–305, 465–518 y 522–654.

### [Nosotros](http://127.0.0.1:9002/nosotros) · Identidad y estructura

**Recorrido.** Identidad, pilares, gobierno, cifras, seis ejes de acción, ecosistema, diez principios, convicciones, respaldo institucional, modelo de transformación y cierre. Los ejes describen las actividades y las unidades indican quién las realiza.

**Actualización del 17 de diciembre de 2026.** El ecosistema presenta cuatro unidades tras el [retiro de la ficha en planeación](../specs/09-retiro-unidad/requirements.md). Las mediciones del diagnóstico original corresponden a la versión anterior.

**Implementación.** `src/app/nosotros/page.tsx` organiza ejes y unidades en arreglos, incluidos iconos, fotografías y destinos. Integra `SectionHeading`, `TrustBar` e `ImpactModel`. Las rutas anteriores desembocan en los bloques correctos. Las secciones de gobernanza e indicadores son contiguas y usan navy. Las acciones del ecosistema dependen del puntero en escritorio.

**Mejora.** Mantener la diferencia entre actividad y unidad, reducir las descripciones que cuentan dos veces la misma oferta y facilitar el salto a las unidades desde el menú móvil. A 390 px la página mide alrededor de 22,000 px. La sección de unidades comienza después de unas diez alturas de pantalla.

### [Centro de Asesoría Ibérica](http://127.0.0.1:9002/centro-de-asesoria) · Bachillerato modular

**Recorrido.** Bienvenida con una acción directa, transición desde secundaria, flexibilidad, indicadores y libros, 22 módulos, camino de estudio, plataforma, acompañamiento, perfiles, trámites, equivalencias, orientación, once preguntas y cierre. Se distingue el acompañamiento del Centro de las funciones atribuidas a la SEP.

**Implementación.** ADR-010 autoriza la identidad interna Ibérica. `.ca-theme` y Nunito se limitan a la ruta. La apertura usa composición propia, una fotografía lateral WebP con tamaños alternativos y un límite de 900 px para la altura mínima. `plan-modular-map.tsx` diferencia 21 módulos básicos y el componente profesional. `study-journey.tsx` maneja seis etapas, avance de lectura y acción móvil. `mobile-more.tsx` despliega textos. `faq-section.tsx` filtra por tema.

**Comprobación.** Al seleccionar Comunicación, el mapa indicó 8 de 21 módulos básicos mediante una región de lectura asistida. El prerregistro pidió la situación escolar, solicitó información documental al indicar estudios interrumpidos y ocultó la sede para la opción en línea. El 17 de diciembre se verificaron ambos medios de contacto, con y sin correo, y el rechazo y reintento en local. La entrega real en Webmail sigue pendiente.

**Mejora.** Mantener la acción directa al registro. Corregir el desborde de 10 px observado a 390 px y validar con Dirección los acentos adicionales, la operación, los precios, las sedes, los canales y las herramientas educativas que `specs/08-identidad-centro-asesoria/tasks.md` mantiene en revisión. El cambio de identidad tiene sustento documental. Los acentos adicionales y la composición especial requieren distinguirse de la excepción de marca ya aprobada.

### [Certificación de competencias](http://127.0.0.1:9002/certificacion-de-competencias) · Salida a ECE760-26

El portal presenta la opción en la cabecera, Inicio, Nosotros y Contacto. La operación se concentra en el subdominio de Ibérica por decisión ADR-009. El catálogo local figura como descartado en `specs/README.md`. Se verificó la respuesta de redirección sin seguirla. Conviene alinear el mapa del PRD con esa decisión y avisar consistentemente cuándo se abre el portal especializado.

### [Educación Continua](http://127.0.0.1:9002/educacion-continua) · Oferta formativa

**Recorrido.** Propósito, indicadores, modelo de cuatro pilares, cinco líneas formativas, modalidades, diferencias entre capacitación y certificación, atención empresarial, catálogo, preguntas y cierre.

**Implementación.** `src/app/educacion-continua/program-catalog.tsx`, líneas 37–168, filtra seis fichas locales con `useState` y `useMemo`. Hay cinco cursos de Protección Civil y un diplomado de Capital Humano. Los seis aparecen en línea y con inscripciones abiertas. Cuatro cursos muestran una referencia SECTEI. El filtro identifica el registro buscando una palabra en la etiqueta. La ficha del diplomado no muestra una referencia equivalente a la descripción de Nosotros, líneas 79–80 y 189. Esto indica una brecha de información, sin permitir concluir si existe o falta un registro oficial.

**Prueba y mejora.** «protección» devuelve cinco resultados y «proteccion» ninguno. Las cinco rutas formativas llegan al mismo catálogo sin aplicar el filtro de origen. Conviene unificar las búsquedas con o sin tilde, separar el identificador de registro de su etiqueta, asociar cada línea a sus fichas y dar a cada convocatoria una fecha verificable. El campo `startDate` actual contiene texto genérico y no se muestra.

### [Vinculación](http://127.0.0.1:9002/vinculacion) · Empresas, instituciones y comunidades

**Recorrido.** Propósito, cifras, seis sectores, red de centros y evaluadores, proceso en cinco pasos, soluciones, instrumentos, mesa de atención, dudas y cierre.

**Implementación.** `src/app/vinculacion/page.tsx` presenta sectores, reutiliza `ProcessSteps` y monta `VinculacionForm`. El estado inicial presupone «Empresa» y «Capacitación empresarial». Las acciones por sector no preparan el formulario para el tipo de organización que llegó. El diseño promete una reunión y un plazo de contacto que el formulario actual no puede iniciar.

**Mejora.** La especificación 02 figura como concluida. Sus requisitos, líneas 22–34, incluyen datos de plantilla, estándares y sede, acuse y atención prioritaria. El formulario carece de esos campos estructurados. Conviene validar cuáles se requieren para cada sector y evitar pedir a una comunidad datos que solo corresponden a una empresa.

### [Transparencia](http://127.0.0.1:9002/transparencia) · Documentos y quejas

**Recorrido.** Marco institucional, acreditación, derechos ARCO, repositorio, rendición, buzón y enlace. El repositorio organiza diez registros en cuatro categorías. El aviso se puede consultar y descargar en Word. El procedimiento ARCO lleva al apartado correspondiente. Ocho fichas requieren solicitar copia.

**Implementación y mejora.** `src/app/transparencia/page.tsx`, líneas 54–170 y 539–610, distingue las dos fichas consultables mediante sus códigos. Las otras ocho comparten el flujo de Contacto con el nombre del documento. Conviene distinguir descarga, consulta y solicitud de acceso desde cada ficha. Los documentos restringidos pueden permanecer bajo solicitud. El buzón debe tener su propio recorrido y una explicación precisa del canal que recibirá la comunicación.

### [Aviso de privacidad](http://127.0.0.1:9002/aviso-de-privacidad) · Lectura y elecciones

**Recorrido.** Catorce apartados, impresión, copia de correo, descarga Word, negativas a finalidades secundarias, selecciones de consentimiento y enlaces finales.

**Comprobación.** El Word público respondió correctamente. Al elegir una opción, apareció un aviso de registro. Tras recargar desapareció. `privacy-interactive.tsx`, líneas 76–77, 164–180 y 256, usa estado temporal de React. El texto debe explicar que la selección se conserva durante esa vista y qué hace falta para formalizarla, si procede.

**Revisión editorial.** La grafía del dominio de correo ARCO difiere de la del portal. También hay variantes de la razón social entre el aviso y los datos estructurados. El Word público contiene estas diferencias. Conviene cotejar con el responsable de la versión oficial y comprobar la recepción del correo antes de modificarlo. Esta revisión no determinó si el buzón está operativo.

### [Conocimiento](http://127.0.0.1:9002/conocimiento) · Biblioteca y agenda

**Recorrido.** Propósito editorial, cifras, artículos, historias, biblioteca, agenda, prensa, preguntas y cierre.

**Implementación.** Los tres artículos tienen resumen y tiempo de lectura, sin una acción hacia el texto completo. Los cuatro recursos anunciados para descarga conducen a Contacto. El indicador de acceso abierto promete libre descarga. En la agenda siguen activas una convocatoria que terminó el 30 de noviembre y dos sesiones del 24 de octubre y 5 de noviembre de 2026. Las fechas y etiquetas se escribieron de forma independiente en `src/app/conocimiento/page.tsx`, líneas 229–257, 501–507, 565–619 y 693–844.

**Mejora.** Publicar enlaces a textos y archivos autorizados, o identificar las fichas como extractos y recursos bajo solicitud. Deducir el estado desde la fecha de cierre y ofrecer un archivo de actividades anteriores.

### [Contacto](http://127.0.0.1:9002/contacto) · Orientación y sedes

**Recorrido.** Cuatro caminos de atención, cifras, formulario, teléfono, WhatsApp, correos por área, horarios, sedes de Puebla, Córdoba y Ciudad de México, compromisos, preguntas y cierre.

**Implementación y mejora.** Las tarjetas por área sí distinguen destinos útiles. El formulario general se monta sin recibir los parámetros de llegada en `src/app/contacto/page.tsx`. Contacto, la barra superior, el botón flotante, Prensa, Transparencia y el Centro comparten la [línea de Ciudad de México](../src/frontend/lib/contacto.ts). El mensaje flotante es idéntico en todas las rutas, pese a la contextualización prevista por RF-03. El formulario general aún incluye Acuerdo 286 como opción independiente. Confirmar su área responsable, dado que ADR-010 lo retiró del Centro.

<a id="navegacion"></a>

## 5. Navegación, diseño y accesibilidad

### Cabecera y cinta

La cabecera usa `usePathname` para elegir la acción principal de cada página. El menú de escritorio agrupa Institución y Educación, mientras que en móvil se abre un panel lateral con todos los destinos y un botón contextual al pie. El pie de página reúne navegación institucional, oferta, biblioteca, atención y redes.

| Prueba | Resultado reproducido | Ajuste propuesto |
|---|---|---|
| Menú en 320 × 680 | En todas las páginas el documento mide 361 px de ancho. El botón ocupa la zona horizontal de 321 a 361 px. | Permitir que el logotipo se reduzca y reservar al botón su ancho. Revisar `header.tsx`, líneas 112–130 y 262–273. |
| Menú en 390 × 844 | El botón es accesible. El panel presenta dos controles de cierre, «Cerrar menú» y «Close». | Conservar un solo cierre con nombre accesible en español. Revisar `header.tsx`, líneas 289–294, y `ui/sheet.tsx`, líneas 68–71. |
| Centro a 390 px | El documento mide 400 px. Una lista horizontal alcanza el borde de 400 px. | El margen lateral de la lista es de −24 px y el contenedor deja 14 px por lado. Alinear ambas medidas, sin impedir el desplazamiento interno de las tarjetas. |
| Escritorio a 1024 px | Seis rutas desbordan entre 2 y 12 px. En Educación Continua el botón superior termina en el píxel 1036. | Ajustar el espacio de la cabecera en el primer ancho de escritorio y comprobar las etiquetas más largas. |
| Teclado en los dos desplegables | Enter no abre Institución ni Educación. Los paneles conservan visibilidad oculta. | Admitir activación por teclado y toque, cierre con Escape, estado expandido y retorno del foco. Código en `header.tsx`, líneas 161–187. |
| Tabulador en Inicio | «Conocer el Centro de Asesoría» recibió foco dentro de un bloque de altura y opacidad cero. | Revelar el bloque al entrar el foco y mantenerlo mientras se recorren sus enlaces. Aplicar la misma revisión a Nosotros. |
| Ancla del Centro en Inicio | La cabecera termina en 65 px y la cinta ocupa de 72 a 152 px. La tarjeta empieza a 112 px. Los primeros 40 px quedan detrás de la cinta. | Coordinar la altura real de las dos barras con el margen de las anclas. Probar también etiquetas que ocupan dos líneas. |

### Cuánto hay que desplazarse en móvil

Mediciones independientes en 390 × 844, desde la parte superior de cada página. Las alturas son distancias de lectura continua, no una estimación del número de gestos. Hay atajos que permiten evitar este recorrido.

| Página y destino | Distancia aproximada | Alturas de pantalla |
|---|---:|---:|
| Inicio · Programas | 845 px | 1.0 |
| Nosotros · Ecosistema | 8,651 px | 10.3 |
| Centro · Registro | 11,648 px | 13.8 |
| Educación Continua · Catálogo | 10,189 px | 12.1 |
| Vinculación · Formulario | 12,052 px | 14.3 |
| Conocimiento · Biblioteca | 6,882 px | 8.2 |
| Transparencia · Documentos | 3,690 px | 4.4 |
| Contacto · Formulario | 2,743 px | 3.2 |

La diferencia más útil es la del Centro. Aunque su registro queda lejos, la primera pantalla ya ofrece una acción específica y después aparece otro acceso fijo en móvil. En las otras rutas, la acción contextual de cabecera se encuentra dentro del menú móvil y hay enlaces intermedios. Para mantener el manual institucional, conviene facilitar el acceso desde ese menú y enlazar directamente al catálogo o formulario desde las páginas de origen. La cinta debe seguir oculta por debajo de 1024 px.

### Coherencia visual

- **Jerarquía y marca.** La cabecera compartida, las placas de iconos, la fotografía y la franja de indicadores hacen reconocible el portal. Los ocho banners comunes declaran opacidad de 0.78 a 0.80. El valor predeterminado de `HeroSection` sigue en 0.22, de modo que una futura página que omita la propiedad quedaría fuera de rango.
- **Color.** En Transparencia, la tarjeta de acreditación CONOCER usa cian y la de gobierno usa dorado. Según el manual corresponden violeta y navy. Revisar `src/app/transparencia/page.tsx`, líneas 370–394. Los tokens cromáticos se declaran dos veces en el mismo bloque de `globals.css`, líneas 45–65 y 183–201. La segunda declaración cambia, entre otros, el cian de `#0284c7` a `#13b6e8`.
- **Contraste.** El botón de Vinculación muestra texto blanco de 12 px sobre un degradado dorado. Los extremos calculados dan 3.18 a 1 y 2.61 a 1. Ambos quedan por debajo del mínimo de 4.5 a 1 que fija el PRD para texto secundario. También conviene revisar la zona clara de los botones azules. Validar cualquier ajuste con la paleta institucional vigente.
- **Tipografía y botones.** Se cargan Manrope y Newsreader, aunque las familias `editorial` y `serif` de Tailwind remiten a Manrope. Conviven las familias de clases `.btn-*` e `.isco-btn-*`. Es preferible consolidar las variantes que realmente difieran y mantener las reglas internas de Ibérica aisladas.

<a id="rendimiento"></a>

## 6. Rendimiento, buscadores y mantenimiento

**Fotografías.** Antes de desplazar Inicio, el navegador registró cinco JPEG distintos con un peso conjunto de 3,893,064 bytes, aproximadamente 3.89 MB. La fotografía de bachillerato sirve al banner y a la primera tarjeta, y se contó una sola vez. El cierre ya carga una imagen de unos 822 kB aunque esté al final de la página. El Centro demuestra una alternativa existente en el repositorio. Su portada ofrece WebP de 640 y 1376 px mediante `srcSet`. Conviene priorizar la imagen inicial y diferir las fotografías inferiores con variantes de tamaño. La cifra mide esos cinco recursos, no la carga completa ni los tiempos de producción.

**Buscadores y vistas al compartir.** Hay un mapa de nueve URL, metadatos globales, marcado de organización y títulos específicos. Siete páginas declaran dirección canónica. Faltan Nosotros y Vinculación. El título de Inicio comienza con «Instituto Ibérica» y la identidad visual del sitio matriz es ISCOBusiness. Educación Continua, Contacto, Transparencia y Aviso repiten la marca al combinar su título con la plantilla global. El Centro personaliza las tarjetas sociales. Centro, Conocimiento y Transparencia incluyen además una ruta de navegación estructurada. Conviene fijar un título base por página, aplicar la marca una sola vez y mantener fechas de modificación asociadas a cambios reales.

**Pruebas y documentación.** El proyecto pasa las comprobaciones estáticas. No se encontraron pruebas `.test` o `.spec` bajo `src` ni un comando `test` en `package.json`. Las especificaciones escritas son un buen punto de partida para automatizar los recorridos descritos. Alinear el índice de especificaciones con las tareas abiertas de Centro y con el alcance del formulario empresarial. Registrar las decisiones que sustituyen apartados del PRD, especialmente la operación externa de certificación.
