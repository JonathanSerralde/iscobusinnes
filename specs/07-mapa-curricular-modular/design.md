# DISEÑO: MAPA CURRICULAR DEL PLAN MODULAR
> **ISCOBusiness — specs/07-mapa-curricular-modular/design.md**

---

## Componente
`src/app/centro-de-asesoria/plan-modular-map.tsx` → `PlanModularMap` (Server Component, sin estado). Se monta en la sección `#plan-modular` de `page.tsx` y sustituye a las 6 tarjetas de «áreas formativas», cuyo conteo de módulos por área no correspondía al plan oficial.

## Contrato de datos
```ts
type CampoId = 'comunicacion' | 'matematicas' | 'experimentales' | 'humanidades';
interface Modulo { code: string; name: string; campos: CampoId[]; col: number }
interface Nivel { number: number; name: string; modulos: Modulo[] }
```
Los datos se transcribieron del mapa oficial de la SEP (ampliado para leer los cuadros de color).

## Asignación cromática (provisional, paleta de AGENTS.md)
| Elemento | Color |
| :--- | :--- |
| Comunicación | Cian `#0284c7` |
| Matemáticas | Violeta `#4f46e5` |
| Ciencias Experimentales | Esmeralda `#0d9488` |
| Humanidades y Ciencias Sociales | Dorado `#d97706` |
| Cabecera Componente básico | Navy `#083665` |
| Cabecera y esquina Componente profesional | Navy profundo `#051d38` |
| Columna M22 | Degradado `#075fba` → `#083665` |
| Etiquetas de nivel | Fondo `#eaf5fd`, texto `#083665` / `#075fba` |

Los cuatro colores de campo viven en el objeto `CAMPOS`; cambiar la paleta es editar ese objeto.

## Layout
* **< xl:** niveles apilados; módulos en rejilla de 2 (móvil), 3 (`sm`) o 4 (`lg`) columnas; M22 como franja de cierre.
* **≥ xl:** un solo `grid` de 9 columnas (etiqueta + 7 módulos + profesional) y 6 filas. El mismo DOM se reubica con `xl:contents` y variables CSS `--col` / `--row`, sin duplicar contenido.
