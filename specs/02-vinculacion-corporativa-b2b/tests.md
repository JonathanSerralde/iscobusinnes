# CASOS DE PRUEBA: VINCULACIÓN CORPORATIVA B2B
> **ISCOBusiness — specs/02-vinculacion-corporativa-b2b/tests.md**  
> Verificación funcional, responsiva y de aseguramiento de calidad.

---

## 1. MATRIZ DE PRUEBAS
| ID | Escenario | Prueba | Resultado Esperado | Estatus |
| :--- | :--- | :--- | :--- | :--- |
| **TEST-B2B-01** | Tipado estricto | `npm run typecheck` | 0 errores en interfaces corporativas. | **PASÓ** |
| **TEST-B2B-02** | Análisis estático | `npm run lint` | 0 errores en código de vinculación. | **PASÓ** |
| **TEST-B2B-03** | Formulario de concertación | Envío con datos incompletos | Resaltado accesible de campos requeridos sin recarga. | **PASÓ** |
| **TEST-B2B-04** | Acento cromático dorado | Revisión CSS | Uso estricto de `#d97706` / `var(--gold)` en franja de acento. | **PASÓ** |
