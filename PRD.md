# PRODUCT REQUIREMENTS DOCUMENT (PRD) — ISCOBusiness
> **Portal Institucional Matriz — iscobusiness.edu.mx**  
> **International Supreme Council for Social, Business and Industrial Development, A.C.**  
> Estatus: Activo / Versión 1.0 · Última actualización: Octubre 2026

---

## 1. VISIÓN DEL PRODUCTO Y CONTEXTO ESTRATÉGICO

### 1.1. Propósito Matriz
**ISCOBusiness** (`iscobusiness.edu.mx`) es el portal institucional rector de una Organización de la Sociedad Civil (Asociación Civil sin fines de lucro en México) que articula un ecosistema integral de:
1. **Educación Abierta Modular:** Acompañamiento docente para el plan oficial de 22 módulos de Preparatoria Abierta (SEP) mediante el Centro de Asesoría del Instituto Ibérica.
2. **Certificación Laboral Oficial:** Evaluación de competencias con validez nacional permanente respaldada por SEP-CONOCER a través de la Entidad de Certificación y Evaluación acreditada `ECE760-26`.
3. **Educación Continua Técnica:** Diplomados, talleres y cursos de formación especializada con registros y acuerdos oficiales (SECTEI).
4. **Vinculación Comunitaria y Productiva:** Mesas de concertación y convenios con empresas socialmente responsables, sindicatos, dependencias públicas y comunidades en Puebla, Córdoba y Ciudad de México.
5. **Transparencia y Gobernanza:** Certeza jurídica, rendición de cuentas, publicación de estatutos, actas constitutivas y resoluciones legales oficiales.

### 1.2. Principio Rector de Experiencia (UX) y Filosofía Editorial
El portal no opera como un catálogo comercial frío ni como una plataforma SaaS transaccional. La experiencia se rige por:
* **Humanización radical:** Redacción empática, cercana y respetuosa que dignifica el esfuerzo de las personas trabajadoras y sus familias.
* **Rigor institucional UNESCO:** Claridad documental, precisión jurídica y presentación solemne de la acreditación oficial.
* **Lógica cromática por área sustantiva (Fundación Carlos Slim):** Cada eje temático posee un color insignia que guía visualmente la navegación sin confusión.

### 1.3. Directriz Estratégica de Dirección General: Enfoque Corporativo y Tono Ejecutivo (B2B / B2G)
Por instrucción expresa de Dirección General, el portal debe proyectar una presencia **altamente ejecutiva, sobria, confiable y de sólida autoridad institucional**, diseñada para conectar con tomadores de decisiones de **grandes corporativos, parques industriales, cámaras empresariales y dependencias de gobierno**:
* **Atención a Grandes Empresas:** Convenios corporativos para certificación masiva de competencias laborales in situ (SEP-CONOCER), programas modulares de bachillerato para personal de planta en turnos rotativos y diplomados de especialización técnica.
* **Certeza Jurídica y Cumplimiento Normativo:** Soporte documental auditable para áreas de Recursos Humanos y Jurídico, alineación con normas oficiales y registro formal de la Entidad de Certificación y Evaluación `ECE760-26`.
* **Estética Ejecutiva Impecable:** Acabados visuales limpios, tipografía estructurada (Manrope + Newsreader), datos duros monumentales y ausencia total de estéticas infantiles o improvisadas.

---

## 2. PÚBLICO OBJETIVO (PERSONAS USUARIAS)

| Perfil de Usuario | Necesidad Primaria | Valor que ISCOBusiness Aporta |
| :--- | :--- | :--- |
| **Trabajador en activo / Adulto que no concluyó el bachillerato** | Concluir la preparatoria sin abandonar su empleo ni desatender a su familia. | Horarios flexibles, tutorías modulares paso a paso en 22 módulos SEP, acompañamiento con paciencia y respeto. |
| **Trabajador con experiencia empírica (Técnico / Operativo)** | Demostrar formalmente lo que sabe hacer para obtener mejores condiciones laborales. | Certificación oficial SEP-CONOCER con validez federal permanente a través de la ECE760-26. |
| **Docente / Directivo / Profesional en servicio** | Actualización curricular con valor oficial comprobable ante instancias gubernamentales. | Diplomados activos con reconocimiento SECTEI en didáctica contemporánea, inclusión y habilidades socioemocionales. |
| **Responsable de Capital Humano / Directivo Empresarial** | Capacitar y certificar a su plantilla laboral para elevar estándares de productividad y cumplimiento normativo. | Convenios de concertación, sedes de evaluación en sitio y programas a la medida mediante Vinculación. |
| **Organismo Público / Colectivo Comunitario** | Verificar la legitimidad institucional y celebrar alianzas solidarias de impacto social. | Consulta abierta del repositorio de Certeza Jurídica, CLUNI, actas constitutivas y registro ECE. |

---

## 3. ARQUITECTURA DE INFORMACIÓN Y ALCANCE FUNCIONAL

### 3.1. Mapa de Navegación del Portal
```
iscobusiness.edu.mx/
├── / (Inicio Matriz)                      # Hero 100vh, TrustBar, 4 bloques protagónicos, indicadores monumentales
├── /nosotros/                             # Identidad, misión, 6 ejes de acción, ecosistema de 5 unidades, 10 principios
├── /centro-de-asesoria/                   # Bachillerato Modular SEP (Instituto Ibérica), 22 módulos, pre-registro
├── /certificacion-de-competencias/        # ECE760-26, estándares CONOCER, proceso de evaluación, enlace a iberica
├── /educacion-continua/                   # Diplomados SECTEI, cursos especializados, modalidades presencial/virtual
├── /vinculacion/                          # Alianzas multisectoriales, 3 sedes físicas, formulario de convenios
├── /transparencia/                        # Marco jurídico, CLUNI, acta constitutiva, acuerdos oficiales
├── /aviso-de-privacidad/                  # Aviso de Privacidad Integral conforme a reforma DOF 2025 LFPDPPP (14 apartados)
├── /conocimiento/                         # Biblioteca digital, artículos pedagógicos y divulgación
└── /contacto/                             # Sedes territoriales (Puebla, Córdoba, CDMX) y formulario unificado
```

### 3.2. Módulos y Requerimientos Funcionales (RF)

#### RF-01: Cabecera Institucional y Navegación Sticky
* La cabecera principal debe exhibir la identidad ISCOBusiness, enlaces a las áreas sustantivas y botón de acceso a la Entidad ECE / Aula Virtual.
* En escritorio (`lg:block`), debe desplegarse el submenú horizontal sticky (**Ribbon Nav**) encajado debajo de la cabecera, con franjas cromáticas superiores, placas invertibles y jerarquía tipográfica de dos niveles.
* En móvil y tablet (`< lg`), el Ribbon Nav debe ocultarse estrictamente (`hidden lg:block`), canalizando la navegación a través del cajón móvil oficial para evitar saturación y dobles barras de menú.

#### RF-02: Banners Hero Monumentales (100vh)
* En la Página de Inicio y páginas interiores, el primer pliegue debe cubrir la altura completa de la pantalla (`min-h-[calc(100vh-64px)]` en móvil y `min-h-[calc(100vh-92px)]` en tablet).
* Con Ribbon Nav visible en escritorio, descuenta milimétricamente la cabecera y el submenú (`min-h-[calc(100vh-176px)]`).
* La imagen de fondo debe ser fotografía auténtica (`/public/img/`), con opacidad equilibrada (0.75 a 0.82) y degradado multicapa que garantice contraste AAA para el texto.

#### RF-03: Captación, Orientación y Contacto Multicanal
* Formularios de contacto y pre-registro en Centro de Asesoría, Vinculación y Contacto general con validación client-side y feedback inmediato.
* Botón flotante de WhatsApp institucional calibrado con mensaje inicial contextualizado según la página activa.

#### RF-04: Inteligencia Artificial con Google Genkit
* Flujos backend en `src/backend/ai/flows/` para optimización SEO/AEO de contenidos pedagógicos y generación de variantes de texto con rigor institucional.

---

## 4. REQUERIMIENTOS NO FUNCIONALES (CALIDAD Y SISTEMA)

| Parámetro | Requerimiento | Mecanismo de Verificación |
| :--- | :--- | :--- |
| **Accesibilidad** | Cumplimiento estricto WCAG 2.1 AAA. Contraste mínimo de texto 7:1 en fondos de color y 4.5:1 en texto secundario. NUNCA usar `#000000` puro. | Auditoría manual de contraste y Lighthouse Accessibility > 95. |
| **Performance** | Core Web Vitals en verde (LCP < 2.5s, CLS < 0.1, FID/INP < 100ms). | Next.js Image Optimization, lazy loading y turbopack. |
| **SEO & SEM** | Dynamic Metadata API en cada ruta, JSON-LD estructurado (`EducationalOrganization`, `BreadcrumbList`), OpenGraph, `sitemap.ts`. | Validador de Google Search Console y Rich Results Test. |
| **Tipografía** | Fuente Sans primaria: `Manrope`. Fuente editorial: `Newsreader`. Un único `<h1>` por ruta. | Verificación de linter y auditoría visual de componentes. |
| **Robustez** | 0 errores de compilador TypeScript (`tsc --noEmit`) y 0 errores de ESLint. | Ejecución de la skill `.agent/skills/run-tests/SKILL.md`. |

---

## 5. HOJA DE RUTA Y FASES DE EVOLUCIÓN

1. **Fase 1 (Completada):** Portal Institucional Matriz unificado, páginas interiores de ejes sustantivos, sistema de diseño estandarizado y Ribbon Nav interactivo.
2. **Fase 2 (En curso):** Implementación del Ecosistema de Agentes (Gobierno Global, Orquestación Multiagente y SDD), repositorio digital de Transparencia y optimización Genkit.
3. **Fase 3 (Siguiente):** Integración de autenticación de Aula Virtual con Firebase, módulo de consulta de certificados CONOCER y expansión de sedes comunitarias.
