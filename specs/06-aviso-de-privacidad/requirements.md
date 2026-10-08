# ESPECIFICACIÓN TÉCNICA: AVISO DE PRIVACIDAD INTEGRAL
> **ISCOBusiness — specs/06-aviso-de-privacidad/requirements.md**  
> Requerimientos funcionales, marco normativo LFPDPPP y criterios de aceptación.

---

## 1. PROPÓSITO Y CONTEXTO NORMATIVO
Implementar en el portal matriz `iscobusiness.edu.mx` la página institucional canónica y los enlaces unificados del **Aviso de Privacidad Integral**, en estricto cumplimiento de:
* La **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)** (DOF 20-03-2025, reforma DOF 14-11-2025).
* El **Reglamento de la LFPDPPP** (DOF 21-12-2011).
* Los **Lineamientos del Aviso de Privacidad** (DOF 17-01-2013).
* Las directrices de la **Secretaría Anticorrupción y Buen Gobierno** (autoridad garante).

---

## 2. HISTORIAS DE USUARIO
* **Como usuario interesado, estudiante o trabajador:** Quiero consultar de manera transparente, accesible y estructurada el tratamiento de mis datos personales, las transferencias autorizadas y cómo ejercer mis derechos ARCO, para tener plena certeza sobre la confidencialidad de mi información.
* **Como solicitante en formularios (Contacto, Vinculación, Pre-registro):** Quiero acceder al Aviso de Privacidad Integral mediante un enlace directo y funcional antes de otorgar mi consentimiento informado.
* **Como auditor legal o autoridad reguladora:** Quiero verificar la personalidad jurídica de los responsables (ISCOBusiness A.C. e Instituto Ibérica ECE760-26), domicilios oficiales, canales de atención ARCO y fundamentos normativos en un documento público inmutable.

---

## 3. REQUERIMIENTOS FUNCIONALES (RF)
* **RF-01 (Ruta Canónica Dedicada):** Creación de `/aviso-de-privacidad` con los 14 apartados normativos íntegros transcritos desde el documento oficial institucional.
* **RF-02 (Navegación Rápida):** Ribbon Nav en escritorio (`hidden lg:block`) con anclas directas a Responsable, Datos, Finalidades, Transferencias, Derechos ARCO, Medidas y Consentimiento.
* **RF-03 (Interacción y Manifestación de Negativa):** Casillas para manifestación de no consentimiento a finalidades secundarias y consentimientos específicos (datos financieros, sensibles y transferencias).
* **RF-04 (Herramientas de Utilidad):** Soporte para impresión limpia (`window.print()`) y botones de contacto directo hacia la Unidad de Enlace y Datos Personales.
* **RF-05 (Integración con Transparencia):** Enlace directo desde el catálogo de documentos de `/transparencia` (`PRI-01`) y sincronización de datos de contacto de la sección `#arco`.
* **RF-06 (Conexión de Formularios y Pie de Página):** Actualización de enlaces en `footer.tsx` y en los formularios de captura con casillas de aceptación de privacidad.

---

## 4. CRITERIOS DE ACEPTACIÓN
* **GIVEN** un visitante en cualquier página del portal, **WHEN** hace clic en el enlace "Privacidad" del footer o en las casillas de los formularios, **THEN** es dirigido a `/aviso-de-privacidad`.
* **GIVEN** la página `/aviso-de-privacidad`, **WHEN** se inspecciona el contenido, **THEN** se comprueba la presencia de los 14 puntos legales, datos de contacto precisos (`avisoprivacidad@iscobusiness.edu.mx`, `ece_arco@iberica.iscobissnes.edu.mx`, etc.), y un único `<h1>`.
* **GIVEN** la suite de verificación técnica, **WHEN** se ejecutan `npm run typecheck` y `npm run lint`, **THEN** el resultado es 0 errores.
