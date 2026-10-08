# PLAN DE PRUEBAS: AVISO DE PRIVACIDAD INTEGRAL
> **ISCOBusiness — specs/06-aviso-de-privacidad/tests.md**  
> Verificación de calidad, consistencia y conformidad normativa.

---

## 1. CASOS DE PRUEBA FUNCIONALES
* **TC-01 (Ruta accesible):** Navegar a `/aviso-de-privacidad` y verificar renderizado con código 200 sin errores de consola.
* **TC-02 (Enlaces del footer):** El enlace "Privacidad" en el pie de página global redirige directamente a `/aviso-de-privacidad`.
* **TC-03 (Enlaces en formularios):** El enlace de Aviso de Privacidad en formularios de Contacto, Vinculación y Centro de Asesoría abre o dirige a `/aviso-de-privacidad`.
* **TC-04 (Catálogo Transparencia):** En `/transparencia`, el documento `PRI-01` cuenta con acción directa para consultar el aviso integral.
* **TC-05 (Ribbon Nav en desktop / Oculto en móvil):** Verificar que la cinta de navegación sticky sólo es visible en `lg` o superior (`hidden lg:block`).

## 2. CASOS DE PRUEBA DE CALIDAD DE CÓDIGO
* **TC-06 (TypeScript):** Ejecución de `npm run typecheck` devuelve código de salida 0.
* **TC-07 (Linter):** Ejecución de `npm run lint` devuelve 0 advertencias y 0 errores.
* **TC-08 (Normas de diseño AGENTS.md):** 1 solo `<h1>` por ruta, ausencia de `#000000` puro, colores rectores respetados.
