---
name: run-tests
description: Ejecuta la suite de verificación integral en ISCOBusiness (typecheck, lint y verificación de build).
---

# SKILL: RUN-TESTS (Pipeline de Verificación Integral)
> **ISCOBusiness — .agent/skills/run-tests/SKILL.md**  
> Procedimiento determinista para validar calidad antes de marcar cualquier tarea como completada.

---

## 1. PROCEDIMIENTO SECUENCIAL
1. **Verificación de Tipos TypeScript:**
   ```bash
   npm run typecheck
   ```
2. **Análisis Estático (Linter):**
   ```bash
   npm run lint
   ```
3. **Verificación de Compilación de Producción:**
   ```bash
   npm run build
   ```

## 2. CRITERIOS DE SALIDA
* Código 0 en Paso 1 y Paso 2: APROBADO.
* Cualquier código distinto de 0: RECHAZADO, registrar error en `.agent/STATE.md` e iterar.
