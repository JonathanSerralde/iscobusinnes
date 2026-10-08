---
name: design-audit
description: Auditoría visual y verificación de conformidad con el manual normativo de diseño en AGENTS.md.
---

# SKILL: DESIGN-AUDIT (Auditoría de Conformidad Visual)
> **ISCOBusiness — .agent/skills/design-audit.md**  
> Verificación determinista de cumplimiento del ADN visual y diseño institucional de AGENTS.md.

---

## 1. PROPÓSITO
Esta skill proporciona una lista de comprobación rigurosa para que los roles de **QA** y **Reviewer** certifiquen que cualquier nuevo componente o página no degrade el sistema de diseño de ISCOBusiness.

---

## 2. CHECKLIST NORMATIVA DE AUDITORÍA

### 1. Ausencia de Negro Puro
* Ejecutar en el diff de cambios:
  ```bash
  git diff | grep -i "#000000"
  ```
* **Criterio:** Debe devolver 0 resultados. Todo texto oscuro debe emplear `slate-900` (`#0f172a`), `--isco-ink` (`#10243f`) o tonos navy profundos.

### 2. Jerarquía de Encabezados (Regla de Un Solo `<h1>`)
* Comprobar que en la ruta modificada exista exactamente una etiqueta `<h1>`, la cual debe corresponder al titular del banner principal.
* Los títulos de sección deben ser estrictamente `<h2>` (`text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight`).

### 3. Asignación Cromática por Área Sustantiva
Verificar que los bordes superiores (`border-t-4`), placas y acentos coincidan con el eje:
* **Bachillerato Modular:** Cian / Sky (`#0284c7`)
* **Certificación CONOCER:** Violeta / Índigo (`#4f46e5`)
* **Educación Continua:** Verde Esmeralda / Teal (`#0d9488`)
* **Vinculación:** Dorado / Ámbar (`#d97706`)
* **Transparencia / Gobernanza:** Navy Institucional (`#083665`)

### 4. Visibilidad del Ribbon Nav en Dispositivos
* Si la página contiene una cinta Ribbon Nav, validar que posea la clase:
  ```tsx
  className="hidden lg:block ... sticky top-[68px] lg:top-[72px] z-30"
  ```
* **Criterio:** Debe estar oculta en `< 1024px` para prevenir duplicidad de menús en móviles y tablets.

### 5. Calidad de Botones e Interactividad
* Validar que los botones primarios utilicen `.isco-btn.isco-btn-primary`.
* Validar elevación de tarjeta: `hover:-translate-y-1 transition-all duration-300` y sombras suaves (`shadow-2xs hover:shadow-md`).
