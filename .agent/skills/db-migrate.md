---
name: db-migrate
description: Procedimiento de gestión de esquemas, reglas de seguridad y evolución de datos para Firebase Firestore y Genkit en ISCOBusiness.
---

# SKILL: DB-MIGRATE (Gestión de Esquemas y Datos)
> **ISCOBusiness — .agent/skills/db-migrate.md**  
> Procedimiento determinista para evolución del modelo de datos, reglas de seguridad y migraciones.

---

## 1. ARQUITECTURA DE DATOS EN ISCOBUSINESS
A diferencia de proyectos que emplean ORMs relacionales SQL (como Prisma o Flyway sobre PostgreSQL/MySQL), **ISCOBusiness** utiliza un esquema NoSQL orientado a documentos con:
1. **Base de Datos Principal:** Google Cloud Firestore (vía Firebase SDK `firebase: ^11.9.1`).
2. **Validación de Esquemas:** Zod (`zod: ^3.24.2`) integrado en los flujos de Google Genkit AI (`src/backend/ai/`).
3. **Colecciones Principales:**
   * `usuarios` / `estudiantes`: Perfiles, avance modular en 22 materias de Prepa Abierta.
   * `evaluaciones_conocer`: Registros de candidatos a certificación laboral oficial ECE760-26.
   * `prospectos_contacto`: Formularios de orientación, convenios de vinculación y pre-registro.
   * `publicaciones`: Artículos y repositorio de biblioteca digital.

---

## 2. PROCEDIMIENTO DE MIGRACIÓN Y EVOLUCIÓN DE ESQUEMAS

### Paso 1: Actualización de Contratos Tipados (Zod y TypeScript)
1. Toda nueva propiedad o colección debe definirse primero como interfaz en `src/backend/` o `src/types/`.
2. Crear o actualizar el esquema Zod de validación para garantizar tipado estricto en tiempo de ejecución.
3. Verificar con `npm run typecheck` que no existan discrepancias entre el esquema y el consumo en componentes.

### Paso 2: Validación de Reglas de Seguridad (`firestore.rules`)
Si el cambio de datos involucra permisos de lectura/escritura de usuarios:
1. Modificar el archivo de reglas de seguridad correspondiente.
2. Comprobar que ninguna regla permita lectura o escritura pública indiscriminada (`allow read, write: if true;` está estrictamente prohibido).
3. Asegurar que los datos sensibles de estudiantes o candidatos a certificación solo sean accesibles por sus titulares autenticados o administradores acreditados.

### Paso 3: Scripts de Migración de Documentos (Data Seeders / Transformaciones)
Si se requiere renombrar campos o reestructurar documentos históricos en producción:
1. Crear un script determinista e idempotente en `scripts/migrations/` (ej. `scripts/migrations/2026-migrar-campos-estudiante.ts`).
2. El script debe:
   * Leer por lotes (*batches* de máximo 500 operaciones para Firestore).
   * Contar con validación en seco (*dry-run* activado por defecto con flag `--dry-run`).
   * Solicitar autorización humana antes de ejecutar la escritura real en la base de datos de producción.

---

## 3. PROHIBICIONES Y MEDIDAS DE SEGURIDAD
* **PROHIBIDO ejecutar borrado masivo:** Toda eliminación de colecciones requiere confirmación expresa del usuario humano.
* **PROHIBIDO quemar credenciales en el código:** Las llaves de servicio de Firebase deben inyectarse exclusivamente a través de variables de entorno seguras (`.env.local`).
