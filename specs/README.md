# SPEC-DRIVEN DEVELOPMENT (SDD) — ÍNDICE MAESTRO DE ESPECIFICACIONES
> **ISCOBusiness — iscobusiness.edu.mx**  
> Registro central de épicas, backlog de requerimientos y tablero de control del desarrollo guiado por especificaciones.

---

## 1. PRINCIPIO DEL SDD EN ISCOBUSINESS
En este proyecto, **ningún agente ni desarrollador escribe código sin una especificación previa aprobada**. Toda nueva característica, módulo o refactorización de gran escala debe contar con su propia carpeta dentro de `specs/` conteniendo:

1. **`requirements.md` (El QUÉ):** Historias de usuario, requerimientos funcionales numerados y criterios de aceptación (*Given / When / Then*).
2. **`design.md` (El CÓMO):** Arquitectura de componentes, interfaces TypeScript, contratos de datos y asignación cromática institucional.
3. **`tasks.md` (El CUÁNDO):** Checklist atómica y secuencial de tareas con casillas `- [ ] / - [x]` y roles asignados.
4. **`tests.md` (La VERIFICACIÓN):** Casos de prueba específicos, comandos de validación y criterios para dar por concluida la feature.

---

## 2. MATRIZ DE SEGUIMIENTO DEL BACKLOG Y ÉPICAS

| ID | Feature / Épica | Eje Sustantivo / Color | Estatus | Tareas Totales | Completadas | Especificación |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `01` | **Portal de Transparencia y Certeza Jurídica** | Transparencia / Navy (`#083665`) | `DONE` | 6 | 6 | [`specs/01-portal-transparencia/`](./01-portal-transparencia/) |
| `02` | **Vinculación Corporativa B2B (Grandes Empresas)** | Vinculación / Dorado (`#d97706`) | `DONE` | 6 | 6 | [`specs/02-vinculacion-corporativa-b2b/`](./02-vinculacion-corporativa-b2b/) |
| `03` | **Catálogo Digital de Estándares CONOCER** | Certificación / Violeta (`#4f46e5`) | `DESCARTADO` | - | - | *Descartado por Dirección General: operación delegada exclusivamente a `https://iberica.iscobusiness.edu.mx/`* |
| `04` | **Simulador de Módulos de Bachillerato SEP** | Prepa Modular / Cian (`#0284c7`) | `BACKLOG` | 8 | 0 | `specs/04-simulador-prepa/` |
| `05` | **Motor de Optimización Editorial Genkit** | Transversal / IA | `BACKLOG` | 5 | 0 | `specs/05-genkit-seo-engine/` |
| `06` | **Aviso de Privacidad Integral** | Transparencia / Navy (`#083665`) | `DONE` | 6 | 6 | [`specs/06-aviso-de-privacidad/`](./06-aviso-de-privacidad/) |
| `07` | **Mapa Curricular del Plan Modular (22 módulos)** | Prepa Modular / Cian (`#0284c7`) | `REVIEW` | 6 | 4 | [`specs/07-mapa-curricular-modular/`](./07-mapa-curricular-modular/) |
| `08` | **Identidad interna del Centro de Asesoría Ibérica y contraste con la SEP** | Prepa Abierta / Manual Ibérica v1.1 | `REVIEW` | 7 | 5 | [`specs/08-identidad-centro-asesoria/`](./08-identidad-centro-asesoria/) |
| `09` | **Retiro de la unidad en planeación** | Nosotros y navegación global | `DONE` | 3 | 3 | [`specs/09-retiro-unidad/`](./09-retiro-unidad/) |
| `10` | **Nombre, banner y SEO del Centro** | Prepa Abierta Ibérica | `DONE` | 4 | 4 | [`specs/10-nombre-centro/`](./10-nombre-centro/) |
| `11` | **Ficha de candidato por correo** | Prepa Abierta Ibérica | `DONE` | 4 | 4 | [`specs/11-ficha-candidato/`](./11-ficha-candidato/) |
| `12` | **Registro con preferencia de contacto y envío SMTP** | Prepa Abierta Ibérica | `DONE` | 5 | 5 | [`specs/12-registro-asesoria/`](./12-registro-asesoria/) |
| `13` | **Escudo y mensaje de portada del Centro** | Prepa Abierta Ibérica | `DONE` | 3 | 3 | [`specs/13-portada-centro/`](./13-portada-centro/) |
| `14` | **Teléfono institucional de Ciudad de México** | Todo el portal | `DONE` | 3 | 3 | [`specs/14-contacto-institucional/`](./14-contacto-institucional/) |
| `15` | **Entrega local de fichas en Hostinger** | Prepa Abierta Ibérica | `REVIEW` | 3 | 2 | [`specs/15-correo-local/`](./15-correo-local/) |

---

## 3. CICLO DE VIDA DE UNA ESPECIFICACIÓN
1. `DRAFT`: Especificación en redacción inicial por el rol de Architect.
2. `APPROVED`: Especificación revisada y lista para despacho por el Coordinator.
3. `EN_PROCESO`: Coder y QA trabajando activamente en las tareas atómicas.
4. `REVIEW`: Código implementado bajo auditoría del Reviewer.
5. `DONE`: Todas las tareas marcadas `- [x]`, verificación de `run-tests` en verde y memoria actualizada en `MEMORY.md`.
