# REQUERIMIENTOS: MAPA CURRICULAR DEL PLAN MODULAR (22 MÓDULOS)
> **ISCOBusiness — specs/07-mapa-curricular-modular/requirements.md**
> Solicitud de Dirección General (2026-12-08). Eje: Centro de Asesoría / Cian (`#0284c7`).

---

## Contexto
Dirección pidió integrar en `/centro-de-asesoria` el mapa curricular oficial del Plan de estudios modular de Preparatoria Abierta (SEP) y rediseñarlo con los colores institucionales. Fuente: `https://mievaprepaabierta.sep.gob.mx/storage/recursos/2023/08/ljaiwyfH9c-MapaCurricularMODULAR.jpg`.

## Historia de usuario
Como persona adulta que quiere terminar su bachillerato, quiero ver de un vistazo los 22 módulos y en qué orden se recorren, para entender el camino completo antes de inscribirme.

## Requerimientos funcionales
* **RF-01:** La sección `#plan-modular` muestra los 22 módulos con su clave (M01–M22) y nombre oficial, agrupados en los 5 niveles (Bases, Instrumentos, Métodos y Contextos, Relaciones y Cambios, Efectos y Propuestas) más el Componente profesional (M22 Informática).
* **RF-02:** Cada módulo indica los campos disciplinares que integra (Comunicación, Matemáticas, Ciencias Experimentales, Humanidades y Ciencias Sociales), tal como aparecen en el mapa oficial.
* **RF-03:** El mapa usa exclusivamente la paleta institucional; no se reproduce la paleta ni el logotipo de la SEP.
* **RF-04:** El mapa es contenido HTML (no una imagen): legible en móvil, accesible para lectores de pantalla y nítido en cualquier resolución.
* **RF-05:** Se cita la fuente pública de la SEP.

## Criterios de aceptación
* **Given** un visitante en escritorio (≥1280px), **When** llega a `#plan-modular`, **Then** ve la matriz completa nivel × módulo con la columna del Componente profesional a la derecha.
* **Given** un visitante en móvil, **When** llega a la sección, **Then** ve los niveles apilados sin desplazamiento horizontal.
* **Given** un lector de pantalla, **When** recorre un módulo, **Then** escucha clave, nombre y campos disciplinares.

## Pendiente
* Dirección entregará una paleta institucional específica; al recibirla se actualiza el objeto `CAMPOS` y los tonos de cabecera.
