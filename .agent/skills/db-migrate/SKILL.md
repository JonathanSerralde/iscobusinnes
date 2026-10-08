---
name: db-migrate
description: Procedimiento de gestión de esquemas, reglas de seguridad y evolución de datos para Firebase Firestore y Genkit en ISCOBusiness.
---

# SKILL: DB-MIGRATE
> **ISCOBusiness — .agent/skills/db-migrate/SKILL.md**

## Procedimiento:
1. Actualizar contratos TypeScript y esquemas Zod en `src/backend/` o `src/types/`.
2. Validar reglas de seguridad en `firestore.rules`.
3. Ejecutar scripts de migración por lotes con flag `--dry-run` antes de escrituras reales.
