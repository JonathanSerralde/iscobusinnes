# DISEÑO: IDENTIDAD INTERNA DEL CENTRO DE ASESORÍA IBÉRICA
> **ISCOBusiness — specs/08-identidad-centro-asesoria/design.md**

---

## Mecanismo de aislamiento
`src/app/centro-de-asesoria/page.tsx` envuelve todo su contenido en `<div className="ca-theme …">`. El bloque `.ca-theme` vive al final de `src/app/globals.css` y:

1. Redefine, solo dentro del contenedor, las variables que consumen los componentes compartidos (`--isco-navy`, `--isco-blue`, `--primary`, `--gold`, `--font-sans`, etc.).
2. Reasigna los grises de texto de Tailwind (`text-slate-900/800` → azul tinta; `text-slate-700/600/500` → gris pizarra).
3. Ajusta botones: primario en azul tinta; dorado en ocre con texto azul tinta (7.04:1). Nunca blanco sobre ocre (2.39:1).

`Header`, `Footer` y `FloatingWhatsApp` se montan en `layout.tsx`, fuera del contenedor, por lo que no cambian.

## Asignación de color (Manual de marca Ibérica v1.1)
| Color | HEX | Uso en la página |
| :--- | :--- | :--- |
| Azul tinta | `#071D3B` | Titulares, texto, franja de indicadores, cabecera del mapa, botón primario |
| Marfil | `#F8F7F4` | Fondo de secciones alternas |
| Ocre | `#C9A33B` | Franja superior de tarjetas y cinta, cifras sobre azul tinta, numeración, columna M22 |
| Gris niebla | `#EEF1F5` | Placas de icono, etiquetas de nivel, bloque de costos |
| Gris pizarra | `#526174` | Bajadas, notas, fuentes |
| Blanco | `#FFFFFF` | Tarjetas |

## Tipografía
Nunito (400/600/700/800) cargada con `next/font/google` solo en esta ruta; reserva `Arial, sans-serif`.

## Estructura de la página
Hero → Cinta (7 pestañas, la quinta es «Trámites SEP») → Flexibilidad → Indicadores → Plan modular (mapa) → Metodología → Acompañamiento → Perfiles → **Trámites** (nuevo) → Equivalencias → Pre-registro → Preguntas → Cierre.
