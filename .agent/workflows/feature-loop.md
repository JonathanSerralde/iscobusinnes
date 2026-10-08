# WORKFLOW: FEATURE-LOOP (Pipeline Completo de Nuevas Características)
> **ISCOBusiness — .agent/workflows/feature-loop.md**  
> Pipeline secuencial para el desarrollo de módulos o requerimientos funcionales nuevos.

---

## 1. DIAGRAMA DEL PIPELINE
$$\text{Spec (Architect)} \longrightarrow \text{Code (Coder)} \longrightarrow \text{Test (QA)} \longrightarrow \text{Review (Reviewer)} \longrightarrow \text{Memory & State (Coordinator)}$$

---

## 2. ETAPAS DETALLADAS DEL PROCESO

### Etapa 1: Planificación y Especificación (Architect)
1. El **Architect** toma la historia de usuario o requerimiento en `specs/[feature]/requirements.md`.
2. Modela en `specs/[feature]/design.md` los componentes necesarios, asignación de colores temáticos, contratos de datos y rutas.
3. Desglosa la checklist secuencial de tareas atómicas en `specs/[feature]/tasks.md`.
4. El **Coordinator** valida la especificación y selecciona la primera tarea pendiente (`- [ ]`).

### Etapa 2: Implementación Atómica (Coder)
1. El **Coordinator** actualiza `.agent/STATE.md` y despacha a **Coder**.
2. El **Coder** implementa exclusivamente el alcance de la tarea activa.
3. El **Coder** ejecuta `.agent/skills/run-tests.md` para verificar que la compilación (`typecheck`) y el análisis (`lint`) arrojen código de salida 0.
4. El **Coder** notifica entrega de la tarea.

### Etapa 3: Validación y Casos Borde (QA)
1. El **Coordinator** asigna el turno a **QA**.
2. **QA** valida el cumplimiento de los criterios Given/When/Then en `requirements.md`.
3. **QA** audita responsividad (móvil, tablet y escritorio) y cumplimiento de WCAG 2.1 AAA.
4. Si detecta anomalías, documenta el fallo en `specs/[feature]/tests.md` y el Coordinator reasigna al Coder para corrección (dentro del límite de 3 iteraciones de `LOOP.md`).
5. Si todo es conforme, emite dictamen favorable.

### Etapa 4: Auditoría Institucional y Calidad (Reviewer)
1. El **Coordinator** asigna a **Reviewer**.
2. **Reviewer** audita el `git diff`:
   - Sin `#000000` puro.
   - Solo un `<h1>`.
   - Ribbon Nav con `hidden lg:block`.
   - Código limpio sin comentarios basura ni depuraciones abandonadas.
3. **Reviewer** emite veredicto `APROBADO`.

### Etapa 5: Cierre, Persistencia y Estado (Coordinator)
1. El **Coordinator** marca la tarea como finalizada (`- [x]`) en `specs/[feature]/tasks.md`.
2. Si la tarea implicó una decisión técnica relevante, añade un registro a [`MEMORY.md`](../../MEMORY.md).
3. Restablece `.agent/STATE.md` a `EN_ESPERA`.
4. Evalúa si existen más tareas pendientes en la feature para iniciar el siguiente ciclo.
