# DISEÑO DE ARQUITECTURA: AVISO DE PRIVACIDAD INTEGRAL
> **ISCOBusiness — specs/06-aviso-de-privacidad/design.md**  
> Especificación técnica de componentes, tokens cromáticos y estructura de datos.

---

## 1. ARQUITECTURA DE INFORMACIÓN Y RUTAS
* **Ruta Next.js:** `/aviso-de-privacidad` (`src/app/aviso-de-privacidad/page.tsx`).
* **Canonical URL:** `https://iscobusiness.edu.mx/aviso-de-privacidad`.
* **Clasificación temática:** Eje de Transparencia, Certeza Jurídica y Gobernanza.
* **Color rector:** Navy Institucional (`#083665`) y Azul de Acción (`#075fba`).

---

## 2. ESTRUCTURA VISUAL Y COMPONENTES
1. **HeroSection:**
   * Imagen de fondo institucional (`/img/proposito-comunidad.jpg` o textura oficial).
   * H1 único: `Aviso de Privacidad Integral`.
   * Bajada editorial: "El procedimiento para ejercer derechos de acceso, rectificación, cancelación y oposición al tratamiento de datos personales conforme a la LFPDPPP".
   * Badges de metadatos: "Vigente 2026", "LFPDPPP DOF 2025", "Actualización: 1 de agosto de 2026".
2. **Submenú Ribbon Nav en Escritorio (`hidden lg:block`):**
   * Encajado `sticky top-[68px] lg:top-[72px] z-30`.
   * Pestañas con franja cromática superior, iconos de Lucide e indicador contextual de dos niveles:
     * `#responsable` $\to$ Identidad y Domicilio (Navy `#083665`)
     * `#datos` $\to$ Categorías de Datos (Cian `#0284c7`)
     * `#finalidades` $\to$ Primarias y Secundarias (Esmeralda `#0d9488`)
     * `#transferencias` $\to$ Destinatarios Oficiales (Dorado `#d97706`)
     * `#arco` $\to$ Procedimiento ARCO (Violeta `#4f46e5`)
     * `#seguridad` $\to$ Salvaguardas y Tecnologías (Azul `#075fba`)
     * `#consentimientos` $\to$ Manifestación Específica (Navy `#083665`)
3. **Cuerpo del Documento Legal (`.shell-narrow` / `.shell`):**
   * Tarjetas ejecutivas estructuradas (Patrón 2 y Patrón 3 de `AGENTS.md`) con bordes suaves `border-slate-200/90`, tipografía `Manrope` y números de sección destacados en `font-mono`.
   * Tablas accesibles para la Sección 5 (Transferencias) y Sección 7.6 (Plazos de respuesta).
   * Módulo interactivo con casillas de verificación para manifestación de no consentimiento y consentimientos específicos.
   * Barra de herramientas: Imprimir documento (`window.print()`), descargar o copiar correo de atención.
4. **Call to Action de Cierre:**
   * Enlace cruzado con el Portal de Transparencia (`/transparencia`) y canal directo de atención en la Unidad de Datos Personales.

---

## 3. INTEGRACIÓN GLOBAL DEL ECOSISTEMA
* **Footer (`footer.tsx`):**
  * Enlace "Privacidad" apunta a `/aviso-de-privacidad`.
* **Transparencia (`/transparencia`):**
  * Documento `PRI-01` enlaza con botón "Consultar Aviso Integral" a `/aviso-de-privacidad`.
  * Sección `#arco` sincronizada con los datos de contacto del documento oficial.
* **Formularios con consentimiento:**
  * `contact-form.tsx`, `vinculacion-form.tsx`, `pre-registration-form.tsx` enlazan a `/aviso-de-privacidad`.
* **Sitemap (`sitemap.ts`):**
  * Inclusión de `/aviso-de-privacidad`.
