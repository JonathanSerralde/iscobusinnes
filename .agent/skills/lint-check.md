---
name: lint-check
description: Procedimiento de análisis estático, detección de errores de estilo y formateo automático de código.
---

# SKILL: LINT-CHECK (Análisis Estático y Formateo)
> **ISCOBusiness — .agent/skills/lint-check.md**  
> Verificación no interactiva y corrección de reglas de ESLint en Next.js.

---

## 1. PROPÓSITO
Permite a los agentes auditar y corregir problemas de sintaxis, imports no utilizados, hooks de React desalineados y convenciones de Next.js sin intervención manual ni bloqueos por prompts interactivos.

---

## 2. COMANDOS AUTORIZADOS

### Modo Verificación (Solo lectura / Validación rápida)
```bash
npm run lint
```
* Ejecuta `next lint` de forma headless utilizando la configuración estricta en `.eslintrc.json`.

### Modo Corrección Automática (Auto-fix)
Si existen errores de espaciado, comillas o imports que ESLint puede reparar automáticamente:
```bash
npx eslint "src/**/*.{ts,tsx}" --fix
```

---

## 3. REGLAS ESPECÍFICAS DE ESTE PROYECTO
1. **No escapar comillas en JSX innecesariamente:** La regla `react/no-unescaped-entities` está desactivada para permitir redacción natural en español en los textos institucionales.
2. **Uso de imágenes:** Si se utiliza `<img>` para banners fotográficos con efectos de escala CSS, la regla `@next/next/no-img-element` está permitida como advertencia controlada según el diseño en `AGENTS.md`.
3. **Cero advertencias de dependencias en Hooks:** Todo `useEffect` o `useMemo` debe declarar explícitamente su array de dependencias.
