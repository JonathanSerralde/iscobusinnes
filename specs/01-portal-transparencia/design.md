# DISEÑO TÉCNICO: PORTAL DE TRANSPARENCIA Y CERTEZA JURÍDICA
> **ISCOBusiness — specs/01-portal-transparencia/design.md**  
> Arquitectura de componentes, interfaces TypeScript, contratos de datos y asignación cromática.

---

## 1. ASIGNACIÓN CROMÁTICA INSTITUCIONAL
* **Eje Rector:** Transparencia, Certeza Jurídica y Gobernanza.
* **Color Primario de Acento:** Navy Institucional (`#083665` / `var(--isco-navy)`).
* **Superficie de Tarjetas:** Blanco puro (`bg-white`) con borde estándar `border-slate-200/90`.
* **Badge de Vigencia:** `text-emerald-800 bg-emerald-50 border-emerald-200`.

---

## 2. INTERFACES Y MODELADO DE DATOS TYPESCRIPT

```typescript
export interface DocumentoLegal {
  id: string;
  categoria: 'gobernanza' | 'certificacion' | 'educacion' | 'fiscal';
  titulo: string;
  descripcion: string;
  fundamento: string;
  folioOficial: string;
  vigencia: 'Vigente' | 'Permanente' | 'En Renovación';
  archivoUrl?: string;
  fechaEmision: string;
}

export interface CriterioFiltro {
  clave: string;
  etiqueta: string;
  icono: string;
}
```

---

## 3. COMPONENTES Y JERARQUÍA VISUAL

```
src/app/transparencia/page.tsx
├── HeroSection (variant="navy", title="Transparencia y Certeza Jurídica")
├── Shell
│   ├── MarcoLegalBanner (RFC, CLUNI, ECE760-26 en tarjetas monumentales)
│   ├── FiltroCategorias (Tabs accesibles con Radix UI)
│   └── GridDocumentos (Patrón 3 de AGENTS.md)
│       └── CardDocumentoLegal (Borde sutil, placa de icono, badge emerald)
└── CtaSection (variant="photo", overlay 50%, contacto y verificación de folios)
```

### Anatomía de la Tarjeta (Patrón 3 de `AGENTS.md`):
```tsx
<div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
  <div>
    <div className="flex items-center justify-between mb-3">
      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
        <ShieldCheck className="w-5 h-5 text-[#083665]" />
      </div>
      <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
        {doc.vigencia}
      </span>
    </div>
    <h3 className="text-base font-extrabold text-slate-900 mb-2 tracking-tight">
      {doc.titulo}
    </h3>
    <p className="text-xs text-slate-600 leading-relaxed mb-4">
      {doc.descripcion}
    </p>
  </div>
  <div className="text-xs text-slate-500 pt-3 border-t border-slate-100 font-medium">
    Folio: {doc.folioOficial}
  </div>
</div>
```
