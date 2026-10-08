# LOOP — Contrato del Motor de Bucle Autónomo
> **ISCOBusiness — .agent/LOOP.md**  
> Protocolo determinista de ejecución iterativa: Fases, Límites Anti-Loop y Circuit Breakers.

---

## 1. PRINCIPIO DEL MOTOR
Todo avance en el código dentro de ISCOBusiness se ejecuta a través de un bucle cerrado y determinista:
$$\text{Plan} \longrightarrow \text{Execute} \longrightarrow \text{Verify}$$

Ningún cambio es aceptado si no supera la fase de verificación con código de salida 0.

---

## 2. LAS 3 FASES DEL BUCLE

```
 ┌───────────────┐
 │ 1. PLAN       │ ──> Lee specs/[feature]/design.md, revisa archivos afectados y define plan atómico
 └───────┬───────┘
         │
         ▼
 ┌───────────────┐
 │ 2. EXECUTE    │ ──> Aplica cambios quirúrgicos con herramientas de edición (sin reescribir archivos enteros)
 └───────┬───────┘
         │
         ▼
 ┌───────────────┐
 │ 3. VERIFY     │ ──> Ejecuta .agent/skills/run-tests.md (typecheck + lint)
 └───────┬───────┘
         │
    ¿Pasan tests?
     ├── SÍ ──> Pasa a Reviewer -> Marca - [x] en tasks.md -> Cierre exitoso
     └── NO ──> Incrementa contador en STATE.md (intento N/3) -> Re-planifica
```

### Fase 1: Plan
* El agente asignado lee la tarea en `specs/[feature]/tasks.md` y los requerimientos en `requirements.md` y `design.md`.
* Identifica las dependencias, componentes de `src/frontend/components/shared/` a reutilizar y los tokens cromáticos asignados al eje correspondiente.
* Formula un plan de edición mínimo y atómico.

### Fase 2: Execute
* Se realizan las modificaciones en código fuente mediante ediciones quirúrgicas (utilizando `replace_file_content` o `write_to_file`).
* Se respetan todas las prohibiciones inmutables de `AGENTS.md` (no `#000000`, 1 solo H1, Ribbon Nav `hidden lg:block`).

### Fase 3: Verify
* Se ejecuta deterministamente el procedimiento definido en [`.agent/skills/run-tests.md`](./skills/run-tests.md).
* Si `tsc --noEmit` y `npm run lint` devuelven 0 errores:
  * La fase de verificación se considera aprobada.
  * Se transfiere el control a `roles/reviewer.md`.
* Si se produce algún error:
  * Se extrae el mensaje de error exacto.
  * Se registra en `.agent/STATE.md`.
  * Se entra a una nueva iteración correctiva.

---

## 3. CONTROL ANTI-LOOP Y CIRCUIT BREAKER

Para evitar bucles infinitos, alucinaciones recurrentes o degradación del árbol de código:

1. **Límite de Reintentos:** Máximo **3 iteraciones** por tarea atómica.
2. **Registro de Contador:** Antes de cada reintento, se incrementa el contador en `.agent/STATE.md` (`Iteración: 2/3`, `Iteración: 3/3`).
3. **Disparo del Circuit Breaker:**
   * Si tras el tercer intento la verificación sigue fallando (`Iteración: 4/3`):
     * El motor detiene el bucle inmediatamente.
     * Marca en `.agent/STATE.md` el estatus `BLOQUEADO_CIRCUIT_BREAKER`.
     * Genera un reporte conciso del error recurrente y solicita la intervención del usuario humano con opciones de solución.
4. **Política de Rollback:**
   * Si una tarea deja el repositorio en estado inconsistente (imposibilitando la compilación), el Coordinator revertirá el archivo al estado previo en git (`git checkout -- [archivo]`) antes de escalar la intervención humana.
