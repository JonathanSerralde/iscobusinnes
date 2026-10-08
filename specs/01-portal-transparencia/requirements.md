# REQUERIMIENTOS: PORTAL DE TRANSPARENCIA Y CERTEZA JURÍDICA
> **ISCOBusiness — specs/01-portal-transparencia/requirements.md**  
> Épica: Gobernanza Institucional y Repositorio Oficial de Certeza Jurídica.

---

## 1. RESUMEN Y CONTEXTO
Como Organización de la Sociedad Civil (Asociación Civil), ISCOBusiness tiene la obligación legal, ética y operativa de transparentar su personalidad jurídica, registros oficiales, acreditaciones gubernamentales y convenios vigentes, brindando certidumbre absoluta a los estudiantes, aspirantes a certificación y empresas aliadas.

---

## 2. HISTORIAS DE USUARIO Y CRITERIOS DE ACEPTACIÓN

### US-01: Consulta de Instrumentos Legales y Registros
**Como** aspirante, trabajador o evaluador de competencias,  
**Quiero** acceder a un catálogo ordenado de documentos oficiales (Acta Constitutiva, CLUNI, Acreditación CONOCER, Acuerdos SECTEI),  
**Para** verificar la validez legal y el respaldo institucional de los servicios que recibo.

* **Criterio de Aceptación 1.1 (Given / When / Then):**
  * **Given** que el usuario ingresa a `/transparencia`,
  * **When** visualiza el repositorio de documentos,
  * **Then** cada documento debe mostrarse en una tarjeta con badge de estatus ("Oficial Vigente"), título institucional, descripción clara del fundamento legal y botón de consulta/descarga.

* **Criterio de Aceptación 1.2:**
  * **Given** que el usuario utiliza un lector de pantalla o dispositivo móvil,
  * **When** interactúa con los documentos,
  * **Then** el contenido debe cumplir contraste WCAG AAA y adaptarse fluidamente sin desbordamientos de pantalla.

### US-02: Filtro y Búsqueda por Unidad Sustantiva
**Como** visitante institucional o autoridad reguladora,  
**Quiero** filtrar los instrumentos legales por área sustantiva (Educación, Certificación, Gobernanza, Vinculación),  
**Para** localizar ágilmente los documentos pertinentes sin recorrer toda la página.

* **Criterio de Aceptación 2.1:**
  * **Given** que el usuario selecciona una categoría,
  * **When** pulsa sobre el selector de filtro,
  * **Then** la lista de documentos se actualiza dinámicamente sin recargar la página.

---

## 3. REQUERIMIENTOS FUNCIONALES NUMERADOS (RF)
* **RF-01:** Despliegue de Hero Institucional Navy 100vh con titular centrado y fotografía auténtica.
* **RF-02:** Componente de cuadrícula de documentos aplicando el **Patrón 3** de `AGENTS.md` (Tarjeta de Certeza Jurídica con badge de validez).
* **RF-03:** Datos oficiales visibles en la cabecera del módulo: RFC (`ISC240920QB0`), CLUNI (`ISC24092021FQV`) y Cédula ECE (`ECE760-26`).
