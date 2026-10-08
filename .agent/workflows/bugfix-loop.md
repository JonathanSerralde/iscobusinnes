# WORKFLOW: BUGFIX-LOOP (Pipeline Ágil de Corrección de Defectos)
> **ISCOBusiness — .agent/workflows/bugfix-loop.md**  
> Pipeline rápido para aislamiento, diagnóstico, resolución y verificación de bugs.

---

## 1. DIAGRAMA DEL PIPELINE
$$\text{Reproducir (QA)} \longrightarrow \text{Diagnóstico y Parche (Coder)} \longrightarrow \text{Regresión (QA)} \longrightarrow \text{Auditoría y Cierre (Reviewer/Coordinator)}$$

---

## 2. ETAPAS DETALLADAS DEL PROCESO

### Etapa 1: Aislamiento y Reproducción (QA / Coordinator)
1. Se identifica el fallo (error de consola, discrepancia de diseño o error de compilación).
2. Se registra el bug en `.agent/STATE.md` detallando:
   - Archivo y línea de código afectada.
   - Comportamiento esperado vs comportamiento observado.
   - Pasos deterministas para reproducir el defecto.

### Etapa 2: Diagnóstico de Causa Raíz y Parche Mínimo (Coder)
1. El **Coder** analiza el origen real del problema (sin aplicar parches superficiales).
2. Aplica una edición atómica y quirúrgica en el archivo afectado (respetando los tipos de TypeScript y `AGENTS.md`).
3. Ejecuta `.agent/skills/run-tests.md` para verificar que la compilación y el linting pasan con código 0.

### Etapa 3: Verificación de No Regresión (QA)
1. El **QA** comprueba que el bug ya no es reproducible siguiendo los pasos de la Etapa 1.
2. Comprueba que las secciones o páginas adyacentes no se hayan visto afectadas por la corrección.

### Etapa 4: Auditoría y Cierre (Reviewer y Coordinator)
1. El **Reviewer** audita que el parche sea limpio, seguro y no introduzca antipatrones.
2. El **Coordinator** documenta la causa raíz y la solución en la sección de lecciones aprendidas de [`MEMORY.md`](../../MEMORY.md).
3. Restablece `.agent/STATE.md` a `EN_ESPERA`.
