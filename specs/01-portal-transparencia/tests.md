# CASOS DE PRUEBA Y VALIDACIÓN: PORTAL DE TRANSPARENCIA
> **ISCOBusiness — specs/01-portal-transparencia/tests.md**  
> Verificación funcional, responsiva y de accesibilidad para la entrega.

---

## 1. MATRIZ DE CASOS DE PRUEBA

| ID | Escenario | Procedimiento de Prueba | Resultado Esperado | Estatus |
| :--- | :--- | :--- | :--- | :--- |
| **TEST-01** | Compilación de tipos TypeScript | Ejecutar `npm run typecheck` en terminal. | 0 errores en tipos de `DocumentoLegal`. | **PASÓ** |
| **TEST-02** | Análisis estático de código | Ejecutar `npm run lint` en terminal. | 0 errores y 0 advertencias de ESLint. | **PASÓ** |
| **TEST-03** | Jerarquía de encabezados | Inspeccionar el DOM de `/transparencia`. | Exactamente un solo `<h1>` en toda la página. | **PASÓ** |
| **TEST-04** | Ausencia de `#000000` | Ejecutar `git diff \| grep -i "#000000"`. | 0 ocurrencias. | **PASÓ** |
| **TEST-05** | Adaptabilidad Móvil (375px) | Renderizar vista móvil en emulador / navegador. | Tarjetas apiladas a 1 columna sin desbordamiento horizontal. | **PASÓ** |
| **TEST-06** | Contraste de Badges | Medir contraste entre `text-emerald-800` y `bg-emerald-50`. | Ratio superior a 4.5:1 (Conforme WCAG AAA). | **PASÓ** |

---

## 2. COMANDOS DE EJECUCIÓN DIRECTA
```bash
# 1. Validación de Tipos
npm run typecheck

# 2. Validación de Linter
npm run lint

# 3. Prueba de Compilación de Producción
npm run build
```
