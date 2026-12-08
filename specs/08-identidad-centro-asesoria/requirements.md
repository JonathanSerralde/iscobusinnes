# REQUERIMIENTOS: IDENTIDAD INTERNA DEL CENTRO DE ASESORÍA IBÉRICA
> **ISCOBusiness — specs/08-identidad-centro-asesoria/requirements.md**
> Instrucción de Dirección General (2026-12-08). Alcance: únicamente `/centro-de-asesoria`.

---

## Contexto
Dirección entregó el *Manual de marca Ibérica v1.1* y pidió: (a) aplicar su paleta solo dentro del Centro de Asesoría, sin tocar la paleta externa del portal; (b) contrastar el contenido de la página con la información oficial de `prepaabierta.sep.gob.mx`; (c) retirar el Acuerdo 286 y dejar únicamente Preparatoria Abierta · Plan de estudios modular.

## Requerimientos funcionales
* **RF-01:** Ninguna mención al Acuerdo 286 en `/centro-de-asesoria` ni en su formulario de pre-registro.
* **RF-02:** El contenido interno usa la paleta del manual (azul tinta, marfil, ocre, gris niebla, gris pizarra, blanco) y la tipografía Nunito. Cabecera, pie y demás rutas conservan la identidad ISCOBusiness.
* **RF-03:** Los datos sobre inscripción, exámenes, costos y certificado coinciden con la fuente oficial de la SEP y muestran fecha de consulta.
* **RF-04:** La página incluye la leyenda: «La inscripción, la acreditación y la certificación son responsabilidad exclusiva de la Secretaría de Educación Pública (SEP)».
* **RF-05:** No se promete acreditación ni se atribuye al Centro la emisión de certificados (manual, capítulo 08).
* **RF-06:** Nombre público: «Centro de Asesoría Ibérica».

## Hallazgos del contraste (página vs. fuente oficial)
| Antes en la página | Fuente oficial SEP | Acción |
| :--- | :--- | :--- |
| Dos rutas: Plan Modular y Acuerdo 286 | La página de Preparatoria Abierta no incluye el Acuerdo 286 | Sección retirada; sustituida por `#tramites` |
| «Validez oficial garantizada» | El certificado lo expide la SEP; tiene validez oficial en todo el país | Redacción corregida, sin «garantizada» |
| «21 + 1 Campos Formativos» | 21 módulos de componente básico + 1 de componente profesional | Etiqueta corregida |
| «0 Límite de edad o antecedentes» | Sin límite de edad, pero se exige certificado de secundaria | Corregido |
| Sin información de costos | Inscripción gratuita; examen $101.00 (CDMX); certificado gratuito; el Centro fija su propio costo | Agregado |
| Sin requisitos de inscripción | Acta, CURP, certificado de secundaria, identificación, fotografía | Agregado |
| «Evaluación… calendarizada por la autoridad» | Exámenes impresos o por computadora en los CSPA | Precisado |
| Equivalencia «ante la autoridad competente» | Equivalencia de Estudios ante la Dirección General del Bachillerato | Precisado |
| «Simuladores y reactivos muestra» | — (manual: no sugerir que aparecerán en un examen oficial) | «Ejercicios de práctica y simulacros formativos» |

## Pendientes para Dirección
1. **Estatus del Centro:** la página dice «lista informativa de apertura»; el manual lo describe como «centro registrado ante la autoridad educativa federal». En la lista pública de centros particulares registrados en CDMX no se localizó a Ibérica (consulta del 2026-12-08). No se publicó la afirmación de registro hasta contar con el documento.
2. **Campos disciplinares:** el mapa oficial muestra 4 (Humanidades y Ciencias Sociales juntas); el anuncio del manual lista 5. La página sigue el mapa oficial.
3. **Colores de los campos en el mapa:** son cuatro tonos funcionales fuera de los seis del manual.
4. **«Asesoría gratuita»:** se cambió la bajada de la cinta a «Solicita orientación»; el formulario aún dice «Sin costo» para el registro. Confirmar qué es gratuito.
5. **Formulario de `/contacto`:** conserva la opción «Acuerdo 286» (fuera del alcance de esta tarea).
