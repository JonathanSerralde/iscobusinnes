# MEMORY — Memoria Persistente, Registro Histórico y ADRs
> **ISCOBusiness — iscobusiness.edu.mx**  
> Repositorio de decisiones arquitectónicas, lecciones aprendidas y estado acumulado del proyecto.

---

## 1. REGISTRO DE DECISIONES DE ARQUITECTURA (ADRs)

### ADR-001: Adopción de Next.js 15 (App Router) + Turbopack
* **Fecha:** 2026-01-15
* **Estatus:** Aceptado
* **Contexto:** Se requería una plataforma con renderizado híbrido de alto rendimiento, optimización nativa de imágenes y capacidades de Server Components para SEO institucional.
* **Decisión:** Utilizar Next.js 15 con App Router, React 19 y Turbopack (`npm run dev` en puerto `9002`).
* **Consecuencias:** Tiempos de recarga casi instantáneos, estricto manejo de `"use client"` en componentes interactivos y Metadata API dinámica para datos estructurados.

### ADR-002: Sistema de Diseño con Tailwind CSS 3.4 y Variables CSS Nativas
* **Fecha:** 2026-01-20
* **Estatus:** Aceptado
* **Contexto:** Las clases de utilidad arbitrarias de Tailwind provocaban inconsistencias cromáticas y falta de identidad editorial.
* **Decisión:** Centralizar los tokens de color y superficie en variables CSS dentro de `src/app/globals.css` y mapearlas a `tailwind.config.ts`. Prohibir colores ad-hoc fuera de paleta.
* **Consecuencias:** Coherencia visual milimétrica, mantenimiento centralizado de tokens (`--isco-navy`, `--isco-blue`, etc.) y garantía de cumplimiento de contraste WCAG AAA.

### ADR-003: Lógica Cromática Estricta por Unidad Sustantiva
* **Fecha:** 2026-02-01
* **Estatus:** Aceptado
* **Contexto:** ISCOBusiness agrupa 5 áreas institucionales con misiones muy diversas que confundían al visitante si compartían el mismo color.
* **Decisión:** Asignar una lógica cromática permanente inspirada en la arquitectura de portales de la Fundación Carlos Slim y UNESCO:
  * **Bachillerato Modular:** Cian / Sky (`#0284c7`)
  * **Certificación Laboral (SEP-CONOCER):** Violeta / Índigo (`#4f46e5`)
  * **Educación Continua (SECTEI):** Verde Esmeralda / Teal (`#0d9488`)
  * **Vinculación Multisectorial:** Dorado / Ámbar (`#d97706`)
  * **Transparencia y Gobernanza:** Navy Institucional (`#083665`)
* **Consecuencias:** Todo borde superior (`border-t-4`), badge, acento y franja de tarjeta debe coincidir estrictamente con el eje correspondiente.

### ADR-004: Banners Hero de Altura Completa (100vh) y Fotografía Auténtica
* **Fecha:** 2026-02-15
* **Estatus:** Aceptado
* **Contexto:** Los encabezados pequeños o genéricos restaban solemnidad y presencia a la organización.
* **Decisión:** Todos los banners de apertura deben alcanzar el 100vh descontando la cabecera y el Ribbon Nav (`min-h-[calc(100vh-176px)]` en desktop con Ribbon Nav). Prohibir imágenes de stock genéricas y exigir fotografía auténtica institucional (`/public/img/`) con opacidad equilibrada (0.75 a 0.82) y degradado multicapa para legibilidad AAA.
* **Consecuencias:** Impacto visual imponente que transmite autoridad, profesionalismo y confianza humana al primer segundo de visita.

### ADR-005: Cinta Sticky de Navegación (Ribbon Nav) Exclusiva en Escritorio
* **Fecha:** 2026-02-28
* **Estatus:** Aceptado
* **Contexto:** En pantallas móviles y tablets, el submenú horizontal provocaba barras de scroll horizontal incómodas y colisionaba con el menú de hamburguesa.
* **Decisión:** Ocultar el Ribbon Nav en dispositivos menores a 1024px mediante `hidden lg:block`. Centralizar la navegación móvil exclusivamente en la cabecera principal.
* **Consecuencias:** Navegación limpia y accesible en pantallas táctiles sin duplicidad de menús, manteniendo la experiencia editorial completa en pantallas de escritorio.

### ADR-006: Integración de Google Genkit AI para Optimización de Contenidos
* **Fecha:** 2026-03-10
* **Estatus:** Aceptado
* **Contexto:** Los artículos y materiales formativos requerían optimización semántica constante para SEO y AEO (Answer Engine Optimization).
* **Decisión:** Integrar `@genkit-ai/google-genai` en `src/backend/ai/` para procesamiento de lenguaje natural y generación de variantes de contenido que respeten el tono institucional.
* **Consecuencias:** Escalabilidad en la generación de materiales educativos y mayor indexabilidad en motores de búsqueda.

### ADR-007: Gobernanza de Desarrollo en 3 Capas (Gobierno Global, Orquestación y SDD)
* **Fecha:** 2026-10-01
* **Estatus:** Aceptado
* **Contexto:** Con el crecimiento del proyecto y el trabajo coordinado de agentes de IA, era necesario un marco normativo estricto que evitara alucinaciones, código desalineado de los manuales de diseño y tareas incompletas.
* **Decisión:** Implementar la arquitectura de 3 capas:
  1. **Gobierno Global:** `AGENTS.md` (límites inmutables), `PRD.md` (visión del negocio), `MEMORY.md` (memoria técnica).
  2. **Orquestación Multiagente & Loops:** `.agent/` con roles (`architect`, `coder`, `qa`, `reviewer`), workflows (`feature-loop`, `bugfix-loop`) y skills deterministas (`run-tests`, `lint-check`, `type-check`, etc.).
  3. **Spec-Driven Development:** Carpeta `specs/` donde toda tarea se define previamente en `requirements.md`, `design.md`, `tasks.md` y `tests.md`.
### ADR-008: Integración Canónica del Aviso de Privacidad Integral y Procedimiento ARCO
* **Fecha:** 2026-10-06
* **Estatus:** Aceptado
* **Contexto:** Se contaba con el documento legal oficial `AVISO DE PRIVACIDAD 1 IBÉRICA.docx` emitido conforme a la reforma DOF 2025 de la LFPDPPP, requiriendo su despliegue en el sitio web institucional con certeza jurídica y enlace transversal con formularios y transparencia.
* **Decisión:** 
  1. Crear la ruta canónica `/aviso-de-privacidad` con los 14 apartados normativos completos, Ribbon Nav sticky en desktop (`hidden lg:block`), tipografía institucional, herramientas de impresión/guardado en PDF e interactividad para manifestaciones de negativa (finalidades secundarias) y consentimientos específicos.
  2. Sincronizar `/transparencia`: incorporar acceso directo a `/aviso-de-privacidad` en el catálogo documental (`PRI-01`) y alinear canales de atención ARCO oficiales (`ece_arco@iberica.iscobissnes.edu.mx`, `juridico_ece@iberica.iscobissnes.edu.mx`, teléfono `55 9768 2758` y sede en Tlalpan).
  3. Actualizar enlaces en `footer.tsx`, `sitemap.ts` y casillas de verificación en formularios de Contacto, Vinculación y Centro de Asesoría.
* **Consecuencias:** Cumplimiento regulatorio estricto con la LFPDPPP y la Secretaría Anticorrupción y Buen Gobierno, trazabilidad documental y experiencia de usuario transparente.

### ADR-009: Operación Exclusiva de Certificación Laboral en Subdominio ECE y Descarte de Catálogo Local
* **Fecha:** 2026-10-08
* **Estatus:** Aceptado
* **Contexto:** Se analizó el desarrollo de la Épica `03` (Catálogo Digital de Estándares CONOCER dentro del portal matriz). Sin embargo, por instrucción expresa y estratégica de Dirección General, la operación, catálogo y gestión de evaluación de competencias laborales oficiales está centralizada en la plataforma autorizada de la Entidad: `https://iberica.iscobusiness.edu.mx/`.
* **Decisión:** Mantener la ruta `/certificacion-de-competencias` en el portal matriz como redirección oficial a `https://iberica.iscobusiness.edu.mx/` y descartar la Épica `03` del backlog de desarrollo del portal matriz para evitar duplicidad de fuentes de verdad o confusión a evaluadores y centros.
* **Consecuencias:** Simplificación de la arquitectura, foco en Bachillerato Modular, Educación Continua, Vinculación B2B y Transparencia en el portal matriz, y canalización directa a la infraestructura oficial de la ECE.

### ADR-010: Identidad interna del Centro de Asesoría Ibérica (Preparatoria Abierta)
* **Fecha:** 2026-12-08
* **Estatus:** Aceptado (instrucción de Dirección General)
* **Contexto:** Dirección entregó el *Manual de marca Ibérica v1.1* (aprobado el 2026-12-04) y pidió aplicarlo únicamente dentro de `/centro-de-asesoria`, limitar la página a Preparatoria Abierta · Plan de estudios modular y retirar el Acuerdo 286.
* **Decisión:**
  1. La página se envuelve en `.ca-theme` (definido al final de `globals.css`): azul tinta `#071D3B`, marfil `#F8F7F4`, ocre `#C9A33B`, gris niebla `#EEF1F5`, gris pizarra `#526174` y tipografía Nunito. Es una **excepción acotada** a la paleta cian y a Manrope de `AGENTS.md`; cabecera, pie y demás rutas no cambian.
  2. Se eliminó toda mención al Acuerdo 286 en `/centro-de-asesoria` y su formulario. La sección `#rutas` se sustituyó por `#tramites` (qué hace la SEP y qué hace el Centro).
  3. Los datos operativos (requisitos, gratuidad, derecho a examen) se toman de `prepaabierta.sep.gob.mx` y llevan fecha de consulta. Leyenda obligatoria: «La inscripción, la acreditación y la certificación son responsabilidad exclusiva de la SEP».
  4. Nombre público: «Centro de Asesoría Ibérica». No se promete acreditación ni se atribuye al Centro la emisión de certificados.
* **Consecuencias:** Ningún agente debe "corregir" esta página de vuelta al cian/Manrope. Los cuatro colores de campos disciplinares del mapa curricular son funcionales y están fuera de los seis del manual; pendiente de visto bueno de Dirección. Specs: `07-mapa-curricular-modular` y `08-identidad-centro-asesoria`.

---

### ADR-011 · Retiro de la unidad en planeación

El 17 de diciembre de 2026, Dirección General indicó retirar Ibérica Universidad del portal, incluidos los menús y el pie. Esta decisión sustituye las propuestas anteriores de mostrar la unidad en desarrollo. El ecosistema de Nosotros conserva cuatro fichas y el portal mantiene las cinco categorías cromáticas. Consultar la [especificación 09](specs/09-retiro-unidad/requirements.md).

---

### ADR-012 · Nombre y presentación de Prepa Abierta

El 17 de diciembre de 2026 se adoptó «Centro de Asesoría Prepa Abierta Ibérica» en el acceso de Educación, el banner y los metadatos del Centro. El H1 es «Estudia tu Preparatoria Abierta». La [especificación 10](specs/10-nombre-centro/requirements.md) precisa el alcance de ADR-010 para esta página. La tarjeta social usa la foto institucional y la identidad de la propia sección. La fecha de revisión de la información de la SEP se conserva por separado.

---

### ADR-013 · Plantilla de orientación de Prepa Abierta

El 17 de diciembre de 2026 se indicó que las solicitudes se dirigirán a `asesoria@iscobusiness.edu.mx`. La [especificación 11](specs/11-ficha-candidato/design.md) separa la preparación del correo de su envío. Para la ficha se usa el escudo de león plateado entregado por el usuario, optimizado en `public/img/escudo-iberica.webp`. Se incluye en el mensaje como PNG en línea. La selección del medio de respuesta se presenta en una demostración local. El registro público mantiene WhatsApp hasta conectar el servicio de envío.

---

### ADR-014 · Registro de orientación en el VPS institucional

El 17 de diciembre de 2026 se implementó la [especificación 12](specs/12-registro-asesoria/design.md). El Centro conserva los tres pasos. Pide teléfono, permite correo opcional y ofrece contacto por WhatsApp o llamada. La ficha llega al buzón de Asesoría por SMTP tras configurar el secreto en Node.js. Ante fallos se conserva el formulario y se ofrece WhatsApp como alternativa. Se preparó la [activación en el VPS de Hostinger con HestiaCP](specs/12-registro-asesoria/activacion-vps.md) sin realizar un despliegue.

---

### ADR-015 · Identidad y titular de Prepa Abierta

El 17 de diciembre de 2026 se actualizó la [portada del Centro](specs/13-portada-centro/design.md). El escudo transparente acompaña el nombre oficial. El titular «Avanza a tu ritmo, módulo por módulo» aparece también en la tarjeta social y en los datos estructurados. Se mantiene el nombre completo del menú.

---

### ADR-016 · Línea de atención institucional

El 17 de diciembre de 2026 se unificaron llamadas y WhatsApp en **+52 55 9768 2758** por indicación del usuario. El [módulo de contacto](src/frontend/lib/contacto.ts) genera los enlaces y el valor para buscadores. El aviso oficial ya contenía esa línea en formato nacional. La [especificación 14](specs/14-contacto-institucional/design.md) distingue el destino institucional del número personal que el equipo recibe en cada ficha.

---

### ADR-017 · Separación del portal educativo y entrega local

El 17 de diciembre de 2026 se separó el dominio educativo de `iscobusiness.org` por instrucción expresa del responsable. La aplicación educativa usa su propio servicio y su propia plantilla de Hestia. El buzón de Asesoría recibe la ficha mediante Exim en el mismo VPS con STARTTLS y validación del certificado. El modo autenticado sigue disponible para instalaciones externas. Se documentaron la [publicación y reversión](specs/12-registro-asesoria/activacion-vps.md) y las [verificaciones](specs/15-correo-local/tests.md).

---

## 2. LECCIONES APRENDIDAS Y ANTIPATRONES DETECTADOS

1. **Evitar comandos interactivos en tareas de agentes:**
   * *Problema:* `next lint` de Next.js 15 requiere configuración interactiva si no existe archivo de configuración estático, colgando los procesos desatendidos.
   * *Regla:* Mantener siempre `.eslintrc.json` configurado en la raíz y utilizar `npm run lint` o `npx eslint` en modo no interactivo.
2. **Tipado explícito de interfaces en listas de datos:**
   * *Problema:* Al mapear arrays de objetos polimórficos (como `unidadesEcosistema` en `/nosotros`), la inferencia automática de TypeScript puede marcar propiedades opcionales (`externalSecondary`) como inexistentes en ciertas variantes de la unión.
   * *Regla:* Definir interfaces TypeScript explícitas (ej. `interface UnidadEcosistema`) con todas las propiedades opcionales antes de declarar el array de datos.
3. **Prohibición absoluta de `#000000` puro:**
   * *Problema:* El negro absoluto destruye el balance óptico editorial y genera fatiga visual en pantallas de alta densidad.
   * *Regla:* Usar siempre `slate-900` (`#0f172a`), `--isco-ink` (`#10243f`) o tonos navy profundos.
4. **Exactamente un solo `<h1>` por ruta:**
   * *Problema:* El uso de múltiples H1 degrada el ranking SEO y rompe la jerarquía para lectores de pantalla de personas con discapacidad visual.
   * *Regla:* El H1 pertenece exclusivamente al banner principal; todas las secciones secundarias emplean `<h2>`, y las tarjetas `<h3>`/`<h4>`.
5. **Erradicación de micro-etiquetas / pastillas artificiales monoespaciadas:**
   * *Problema:* La colocación de pastillas grises con números técnicos (`ESTRUCTURA 01`, `PILAR 01`, `SECTOR 01`, etc.) rompía la estética humana y editorial de los Patrones 2 y 4 de `AGENTS.md`.
   * *Regla:* Las tarjetas ejecutivas emplean únicamente la placa de icono limpia (Opción A) en la cabecera, y las métricas emplean tipografía sans-serif limpia (`strong.text-sm.font-bold.text-white`).

---

## 3. ESTADO PERSISTENTE DEL PROYECTO

* **Compilador TypeScript:** Verificado con 0 errores (`tsc --noEmit`).
* **Linter ESLint:** Verificado con 0 errores y 0 advertencias (`npm run lint`).
* **Build de Producción:** Verificado con 0 errores (`17 de 17 páginas estáticas generadas`).
* **Rutas Principales Operativas:**
  * `/` (Página de Inicio Matriz)
  * `/nosotros/` (Identidad y Ecosistema)
  * `/centro-de-asesoria/` (Bachillerato Modular SEP)
  * `/certificacion-de-competencias/` (Redirección oficial canónica a `https://iberica.iscobusiness.edu.mx/`)
  * `/educacion-continua/` (Diplomados y cursos)
  * `/vinculacion/` (Convenios y alianzas)
  * `/transparencia/` (Marco legal y documentos)
  * `/conocimiento/` (Artículos y biblioteca)
  * `/contacto/` (Sedes y formulario)
  * `/aviso-de-privacidad/` (Aviso de Privacidad Integral íntegro con los 14 apartados desglosados y tablas de derechos ARCO y consentimiento)

* **Hito Alcanzado (2026-10-08):** Consolidación de Fase 1/2. Erradicación total de pastillas monoespaciadas artificiales en todo el portal, transcripción canónica del Aviso de Privacidad Integral con 14 apartados y formalización del descarte de la Épica 03 por delegación a subdominio ECE. Estado listo para resguardo técnico en Git.
