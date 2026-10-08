# TAREAS ATÓMICAS: AVISO DE PRIVACIDAD INTEGRAL
> **ISCOBusiness — specs/06-aviso-de-privacidad/tasks.md**  
> Checklist secuencial para consumo del despachador (.agent/COORDINATOR.md).

---

## FASE 1: ARQUITECTURA Y ESPECIFICACIÓN
- [x] **TASK-01 [ARCHITECT]:** Extraer y estructurar los 14 apartados del documento legal oficial `AVISO DE PRIVACIDAD 1 IBÉRICA.docx`.
- [x] **TASK-02 [ARCHITECT]:** Definir la arquitectura de la ruta canónica `/aviso-de-privacidad` y el mapa de enlaces en el sitio.

## FASE 2: IMPLEMENTACIÓN DE LA PÁGINA Y COMPONENTES
- [x] **TASK-03 [CODER]:** Maquetar la página institucional `src/app/aviso-de-privacidad/page.tsx` con los 14 apartados normativos, Ribbon Nav sticky en escritorio (`hidden lg:block`), tipografía institucional y controles de manifestación.
- [x] **TASK-04 [CODER]:** Integrar enlaces hacia `/aviso-de-privacidad` en `footer.tsx`, `sitemap.ts`, el catálogo de Transparencia (`PRI-01`) y formularios de contacto, vinculación y pre-registro.

## FASE 3: VERIFICACIÓN Y AUDITORÍA
- [x] **TASK-05 [QA]:** Validar contrastes WCAG AAA, responsiveness y funcionamiento de anclas en móvil y escritorio.
- [x] **TASK-06 [REVIEWER]:** Auditar cumplimiento de `AGENTS.md` (un solo H1, sin `#000000`, tokens correctos) y verificar ejecución exitosa de `run-tests` (typecheck y lint).

## FASE 4: INTEGRACIÓN Y EXHAUSTIVIDAD NORMATIVA TOTAL
- [x] **TASK-07 [CODER]:** Transcribir de forma 100% íntegra y exhaustiva los 14 apartados del documento legal oficial en `src/app/aviso-de-privacidad/page.tsx` y `privacy-interactive.tsx`, incorporando los subapartados 7.1 al 7.10 completos, redacción literal de los artículos 8 a 13, y tablas interactivas completas con opciones Sí/No para consentimientos específicos.
- [x] **TASK-08 [QA/REVIEWER]:** Validar rigurosamente compilación (`typecheck`), formato (`lint`), diseño `AGENTS.md` (un solo H1, ritmo visual, responsive) y sincronizar estado en `STATE.md` y `MEMORY.md`.
