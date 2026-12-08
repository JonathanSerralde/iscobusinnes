# TAREAS ATÓMICAS: IDENTIDAD INTERNA DEL CENTRO DE ASESORÍA IBÉRICA
> **ISCOBusiness — specs/08-identidad-centro-asesoria/tasks.md**

---

- [x] **TASK-01 [ARCHITECT]:** Leer el Manual de marca Ibérica v1.1 y las páginas oficiales de Preparatoria Abierta (planes, inscripción, exámenes, certificados, centros particulares).
- [x] **TASK-02 [CODER]:** Retirar el Acuerdo 286 de la página y del formulario de pre-registro.
- [x] **TASK-03 [CODER]:** Corregir los datos que no coincidían con la fuente oficial y agregar la sección `#tramites`.
- [x] **TASK-04 [CODER]:** Aplicar la paleta y Nunito mediante `.ca-theme`, sin afectar otras rutas.
- [x] **TASK-05 [QA]:** `typecheck`, `lint` y revisión visual en escritorio y móvil.
- [ ] **TASK-06 [REVIEWER]:** Resolver con Dirección los pendientes listados en `requirements.md`.
- [ ] **TASK-07 [QA]:** `npm run build` con el servidor de desarrollo detenido.
- [x] **TASK-08 [CODER]:** Rediseño visual para público de 15 a 30 años (fotografía, ruta de estudio, tarjetas de color, filtro interactivo del mapa) y franja de edad conforme a la SEP: sin edad mínima ni máxima, requisito de certificado de secundaria.
- [x] **TASK-09 [CODER]:** Ruta de estudio con scrollytelling (`study-journey.tsx`: panel fijo con seis ilustraciones SVG propias, riel de progreso y paso activo), barra de progreso de lectura y acentos vivos para público joven (`#2F6BFF`, `#FFC83D`, `#FF6B3D`, `#19C39C`, `#7C5CFF`).
- [ ] **TASK-10 [REVIEWER]:** Dirección debe aprobar los cinco acentos vivos, porque exceden los seis colores del Manual de marca Ibérica v1.1, y aportar fotografía auténtica de estudiantes jóvenes para `/public/img/`.
- [x] **TASK-11 [CODER]:** Mejoras de conversión tras la auditoría de landing (52/100): banner con bajada y botón, botones intermedios y botón fijo en móvil hacia `#registro`, formulario de tres pasos que abre WhatsApp (sin teléfono ni correo, sede solo si la asesoría es presencial), fotografías en WebP y metadatos propios.
- [ ] **TASK-12 [REVIEWER]:** Dirección debe aportar precio o rango de la asesoría, testimonios, asesores, direcciones y horarios de sedes, y confirmar el número de WhatsApp y si el Centro ya opera.
- [x] **TASK-13 [CODER]:** Sección `#plataforma` con Google for Education (cuenta institucional del Centro durante la estancia, sin depender del correo personal) y herramientas incluidas; bloque `#seguro-imss` dentro de `#tramites` con los requisitos del seguro facultativo que publica la SEP para la Ciudad de México.
- [ ] **TASK-14 [REVIEWER]:** Dirección debe aportar o autorizar los logotipos oficiales de Google Classroom y Google for Education, confirmar qué herramientas se usarán (Meet, Drive, Documentos, Calendar) y cómo se pide el seguro facultativo en Puebla y Veracruz.

## TASK-15 — Mejoras de la auditoría de conversión y Lighthouse (2026-12-08)

- [x] Banner: titular «Estudia tu Preparatoria Abierta…» y tres sellos de confianza (`trustItems`).
- [x] Botones unificados en dos textos: «Quiero empezar mi prepa» y «Quiero orientación».
- [x] Textos acotados: Classroom solo para quien estudia en línea, «Usamos Google for Education», horarios sin prometer fin de semana, acompañamiento sin prometer el certificado, «Un asesor».
- [x] Requisitos y tarifas: nota de que pueden cambiar por estado y total SEP de 22 exámenes ($2,222.00, tarifa CDMX).
- [x] Formulario: pregunta del tutor opcional y envío a WhatsApp con respaldo si el navegador bloquea la ventana nueva.
- [x] Imágenes con `srcSet`/`sizes` (variantes de 480 y 640 px) y contraste AA en la tarjeta azul de «¿Para quién es?».
- [ ] Pendiente de decisión: mover el primer paso del formulario más arriba, plegar el mapa de módulos en celular, analítica, texto de los libros («te regalamos»), `fetchpriority` del banner (componente compartido) y caché de imágenes en el servidor.
