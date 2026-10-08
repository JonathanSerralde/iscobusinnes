---
name: run-tests
description: Procedimiento determinista para ejecutar la verificación de tipos, análisis estático y compilación en ISCOBusiness.
---

# SKILL: RUN-TESTS (Pipeline de Verificación Integral)
> **ISCOBusiness — .agent/skills/run-tests.md**  
> Procedimiento determinista para validar calidad antes de marcar cualquier tarea como completada.

---

## 1. PROPÓSITO
Esta skill define la secuencia estricta e inmutable de comandos que cualquier agente o subagente debe ejecutar para certificar que el código cumple con los estándares de tipado, sintaxis y compilación de Next.js 15 y TypeScript.

---

## 2. PROCEDIMIENTO SECUENCIAL DETERMINISTA

### Paso 1: Verificación de Tipos TypeScript
Ejecutar en la raíz del proyecto:
```bash
npm run typecheck
```
* **Criterio de éxito:** Código de salida `0` y mensaje `tsc --noEmit` sin errores.
* **Acción en caso de error:** Si falla con errores de tipo (ej. `Property does not exist on type...`), el Coder debe corregir las interfaces o firmas de funciones antes de continuar.

### Paso 2: Análisis Estático de Código (Linter)
Ejecutar en la raíz del proyecto:
```bash
npm run lint
```
* **Criterio de éxito:** Código de salida `0` y mensaje `✔ No ESLint warnings or errors`.
* **Acción en caso de error:** Subsanar los errores de sintaxis o formato reportados.

### Paso 3: Verificación de Compilación de Producción (Opcional en tareas intermedias, Obligatorio al cerrar feature)
Para validar que los Server Components y Client Components no tengan conflictos de hidratación o paquetes faltantes:
```bash
npm run build
```
* **Criterio de éxito:** Generación exitosa de las rutas en el árbol `.next/`.

---

## 3. VEREDICTO FINAL
* Si **Paso 1** y **Paso 2** devuelven código `0`: El agente reporta **APROBADO**.
* Si cualquiera de los pasos falla: El agente reporta **RECHAZADO**, extrae el log de error y regresa al paso `Execute` dentro del límite de reintentos de `LOOP.md`.
