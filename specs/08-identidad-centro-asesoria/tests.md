# VERIFICACIÓN: IDENTIDAD INTERNA DEL CENTRO DE ASESORÍA IBÉRICA
> **ISCOBusiness — specs/08-identidad-centro-asesoria/tests.md**

---

1. `npm run typecheck` y `npm run lint` terminan con 0 errores.
2. El texto visible de `/centro-de-asesoria` no contiene «286».
3. Dentro de `.ca-theme` los titulares usan Nunito; el `Header` sigue en Manrope.
4. Existen las anclas `#flexibilidad`, `#plan-modular`, `#metodologia`, `#perfiles`, `#tramites`, `#registro` y `#preguntas`.
5. La página conserva un único `<h1>` y cierra con `CtaSection`.
6. Otra ruta (por ejemplo `/` o `/vinculacion`) se ve igual que antes del cambio.
