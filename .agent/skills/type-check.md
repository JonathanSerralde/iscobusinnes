---
name: type-check
description: Verificación estricta del compilador TypeScript sin emisión de archivos JavaScript.
---

# SKILL: TYPE-CHECK (Verificación de Tipos TypeScript)
> **ISCOBusiness — .agent/skills/type-check.md**  
> Verificación estricta de compilador para prevenir errores de tipado en producción.

---

## 1. PROPÓSITO
Permite certificar que todas las interfaces, tipos, props de componentes React 19 y flujos de Genkit cumplan con el tipado estricto definido en `tsconfig.json`.

---

## 2. COMANDO DE EJECUCIÓN
```bash
npm run typecheck
```
Equivalente interno: `tsc --noEmit`.

---

## 3. INTERPRETACIÓN DE RESULTADOS
* **Código de salida 0:** Todos los tipos son correctos y compatibles.
* **Código de salida 1:** Existen discrepancias de tipos. El agente debe:
  1. Identificar el archivo y número de línea.
  2. Revisar si falta una propiedad opcional en interfaces polimórficas (como `externalSecondary?: boolean`).
  3. No recurrir a `any` ni `as unknown as Type` a menos que sea estrictamente necesario e inevitable.
