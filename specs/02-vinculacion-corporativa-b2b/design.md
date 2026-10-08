# DISEÑO TÉCNICO: VINCULACIÓN CORPORATIVA Y ALIANZAS B2B
> **ISCOBusiness — specs/02-vinculacion-corporativa-b2b/design.md**  
> Arquitectura técnica, tipado TypeScript y componentes visuales ejecutivos.

---

## 1. ASIGNACIÓN CROMÁTICA INSTITUCIONAL
* **Eje:** Vinculación Estratégica y Alianzas Solidarias.
* **Color Rector:** Dorado / Ámbar (`#d97706` / `var(--gold)`).
* **Superficie de Tarjetas:** `bg-white` con borde superior `border-t-4 border-t-[#d97706]`.
* **Botón de Alto Impacto:** `.isco-btn-gold` para solicitudes de convenio corporativo.

---

## 2. INTERFACES TYPESCRIPT

```typescript
export interface ConvenioCorporativo {
  id: string;
  modalidad: 'evaluacion_in_situ' | 'aula_en_planta' | 'capacitacion_sectei';
  titulo: string;
  subtitulo: string;
  descripcion: string;
  beneficios: string[];
  alcanceMinimo: string; // Ej: "Plantillas desde 50 colaboradores"
  enlaceAccion: string;
}

export interface SolicitudConvenioEmpresa {
  razonSocial: string;
  rfcEmpresa?: string;
  sectorIndustrial: string;
  numeroColaboradores: '50-200' | '201-500' | '500-1000' | '1000+';
  contactoNombre: string;
  contactoCargo: string;
  contactoEmail: string;
  contactoTelefono: string;
  sedeInteres: 'Puebla' | 'Córdoba' | 'CDMX' | 'Nacional In Situ';
}
```

---

## 3. COMPONENTES VISUALES
* `MesaConcertacionHero`: Presentación sobria con fotografía institucional de reuniones corporativas reales (`/public/img/hero-reunion-personas.jpg`).
* `GridConveniosB2B`: Cuadrícula con Patrón 2 de `AGENTS.md` (placa Opción A, borde superior dorado, elevación hover de 2px).
* `DataStripEmpresarial`: Cifras duras de impacto (Patrón 4 con fondo `var(--isco-navy)` y texto en acento dorado).
