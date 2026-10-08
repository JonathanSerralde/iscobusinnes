# TAREAS ATÓMICAS: PORTAL DE TRANSPARENCIA Y CERTEZA JURÍDICA
> **ISCOBusiness — specs/01-portal-transparencia/tasks.md**  
> Checklist secuencial para consumo del despachador (.agent/COORDINATOR.md).

---

## FASE 1: ARQUITECTURA Y MODELADO
- [x] **TASK-01 [ARCHITECT]:** Definir la interfaz TypeScript `DocumentoLegal` y el catálogo base de instrumentos legales institucionales en `design.md`.
- [x] **TASK-02 [ARCHITECT]:** Validar la asignación cromática Navy (`#083665`) y contrastes WCAG AAA para badges de vigencia.

## FASE 2: IMPLEMENTACIÓN DE COMPONENTES Y VISTA
- [x] **TASK-03 [CODER]:** Implementar componente de tarjeta `CardDocumentoLegal` aplicando el Patrón 3 de `AGENTS.md`.
- [x] **TASK-04 [CODER]:** Maquetar la página institucional `/transparencia` con HeroSection 100vh, cintillo de certeza legal (RFC, CLUNI, ECE) y rejilla responsiva.

## FASE 3: VERIFICACIÓN Y AUDITORÍA
- [x] **TASK-05 [QA]:** Validar adaptabilidad responsiva (móvil, tablet y escritorio), ratios de contraste y accesibilidad para lectores de pantalla.
- [x] **TASK-06 [REVIEWER]:** Auditar código fuente, verificar ausencia de `#000000` puro, existencia de un único H1 y certificar paso de `run-tests`.
