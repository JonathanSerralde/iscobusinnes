'use client';

import { useState, type CSSProperties } from 'react';

/* ═══════════════════════════════════════════════════════════════
   MAPA CURRICULAR DEL PLAN DE ESTUDIOS MODULAR (22 MÓDULOS)
   Rediseño institucional del mapa oficial de Preparatoria Abierta (SEP).
   Fuente de los datos: Mapa curricular del Plan de estudios modular,
   Dirección General del Bachillerato — prepaabierta.sep.gob.mx
   Spec: specs/07-mapa-curricular-modular/
   ═══════════════════════════════════════════════════════════════ */

type CampoId = 'comunicacion' | 'matematicas' | 'experimentales' | 'humanidades';

// Paleta de los campos disciplinares. Para cambiar la paleta institucional
// basta con editar estos cuatro valores.
const CAMPOS: Record<CampoId, { name: string; color: string }> = {
  comunicacion: { name: 'Comunicación', color: '#2F6BFF' },
  matematicas: { name: 'Matemáticas', color: '#7C5CFF' },
  experimentales: { name: 'Ciencias Experimentales', color: '#19C39C' },
  humanidades: { name: 'Humanidades y Ciencias Sociales', color: '#FF6B3D' },
};

const CAMPO_ORDER: CampoId[] = ['comunicacion', 'matematicas', 'experimentales', 'humanidades'];

interface Modulo {
  code: string;
  name: string;
  campos: CampoId[];
  /** Columna (1 a 7) que ocupa en la retícula de escritorio. */
  col: number;
}

interface Nivel {
  number: number;
  name: string;
  modulos: Modulo[];
}

const NIVELES: Nivel[] = [
  {
    number: 1,
    name: 'Bases',
    modulos: [
      { code: 'M01', name: 'De la información al conocimiento', campos: ['comunicacion'], col: 3 },
    ],
  },
  {
    number: 2,
    name: 'Instrumentos',
    modulos: [
      {
        code: 'M02',
        name: 'El lenguaje en la relación del hombre con el mundo',
        campos: ['comunicacion', 'matematicas', 'experimentales', 'humanidades'],
        col: 1,
      },
      { code: 'M03', name: 'Representaciones simbólicas y algoritmos', campos: ['matematicas'], col: 2 },
      { code: 'M04', name: 'Ser social y sociedad', campos: ['humanidades'], col: 3 },
      { code: 'M05', name: 'Mi mundo en otra lengua', campos: ['comunicacion'], col: 4 },
      { code: 'M06', name: 'Tecnología de información y comunicación', campos: ['comunicacion'], col: 5 },
    ],
  },
  {
    number: 3,
    name: 'Métodos y Contextos',
    modulos: [
      { code: 'M07', name: 'Textos y visiones del mundo', campos: ['comunicacion', 'humanidades'], col: 1 },
      {
        code: 'M08',
        name: 'Matemáticas y representaciones del sistema natural',
        campos: ['experimentales', 'matematicas'],
        col: 2,
      },
      { code: 'M09', name: 'Universo natural', campos: ['experimentales'], col: 3 },
      { code: 'M10', name: 'Sociedad mexicana contemporánea', campos: ['humanidades'], col: 4 },
      { code: 'M11', name: 'Transformaciones en el mundo contemporáneo', campos: ['humanidades'], col: 5 },
      { code: 'M12', name: 'Mi vida en otra lengua', campos: ['comunicacion'], col: 6 },
    ],
  },
  {
    number: 4,
    name: 'Relaciones y Cambios',
    modulos: [
      {
        code: 'M13',
        name: 'Argumentación',
        campos: ['comunicacion', 'matematicas', 'experimentales', 'humanidades'],
        col: 1,
      },
      { code: 'M14', name: 'Variación de procesos sociales', campos: ['humanidades', 'matematicas'], col: 2 },
      {
        code: 'M15',
        name: 'Cálculo en fenómenos naturales y procesos sociales',
        campos: ['matematicas', 'humanidades', 'experimentales'],
        col: 3,
      },
      { code: 'M16', name: 'Hacia un desarrollo sustentable', campos: ['experimentales', 'humanidades'], col: 4 },
      {
        code: 'M17',
        name: 'Evolución y sus repercusiones sociales',
        campos: ['experimentales', 'humanidades'],
        col: 5,
      },
      {
        code: 'M18',
        name: 'Estadística en fenómenos naturales y procesos sociales',
        campos: ['matematicas', 'humanidades', 'experimentales'],
        col: 6,
      },
      {
        code: 'M19',
        name: 'Dinámica en la naturaleza: El movimiento',
        campos: ['experimentales', 'matematicas'],
        col: 7,
      },
    ],
  },
  {
    number: 5,
    name: 'Efectos y Propuestas',
    modulos: [
      {
        code: 'M20',
        name: 'Optimización en sistemas naturales y sociales',
        campos: ['humanidades', 'matematicas', 'experimentales', 'comunicacion'],
        col: 1,
      },
      {
        code: 'M21',
        name: 'Impacto de la ciencia y la tecnología',
        campos: ['experimentales', 'humanidades'],
        col: 2,
      },
    ],
  },
];

/** Variables CSS que ubican cada celda en la retícula de escritorio (xl). */
function place(col: string | number, row: string | number): CSSProperties {
  return { '--col': String(col), '--row': String(row) } as CSSProperties;
}

const PLACED = 'xl:[grid-column:var(--col)] xl:[grid-row:var(--row)]';

function CampoSquares({ campos }: { campos: CampoId[] }) {
  return (
    <span className="flex items-center gap-1">
      {campos.map((id) => (
        <span
          key={id}
          aria-hidden="true"
          className="w-2.5 h-2.5 rounded-[3px] shrink-0"
          style={{ backgroundColor: CAMPOS[id].color }}
        />
      ))}
      <span className="sr-only">
        Campos disciplinares: {campos.map((id) => CAMPOS[id].name).join(', ')}.
      </span>
    </span>
  );
}

export function PlanModularMap() {
  const [active, setActive] = useState<CampoId | null>(null);
  const total = active
    ? NIVELES.reduce((n, nivel) => n + nivel.modulos.filter((m) => m.campos.includes(active)).length, 0)
    : 21;

  return (
    <figure className="m-0">
      {/* Leyenda interactiva: al elegir un campo se resaltan sus módulos */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-5">
        <div>
          <p className="text-sm font-bold text-slate-900 mb-2.5">
            Toca un campo para ver en qué módulos aparece
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar módulos por campo disciplinar">
            {CAMPO_ORDER.map((id) => {
              const on = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(on ? null : id)}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2.5 text-xs sm:text-sm font-bold touch-manipulation transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D3B] ${
                    on
                      ? 'bg-[#071D3B] border-[#071D3B] text-white'
                      : 'bg-white border-[#d5dbe0] text-[#071D3B] hover:border-[#071D3B]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-[4px] shrink-0 ring-2 ring-white"
                    style={{ backgroundColor: CAMPOS[id].color }}
                  />
                  {CAMPOS[id].name}
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed lg:text-right" aria-live="polite">
          {active ? (
            <>
              <strong className="text-slate-900">{total} de 21 módulos</strong> básicos incluyen {CAMPOS[active].name}
            </>
          ) : (
            <>
              <strong className="text-slate-900">21 módulos</strong> básicos en 5 niveles y{' '}
              <strong className="text-slate-900">1 módulo</strong> profesional
            </>
          )}
        </p>
      </div>

      {/* Retícula del mapa: apilada en móvil y tablet, matriz completa en escritorio (xl) */}
      <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-2xs xl:grid xl:grid-cols-[168px_repeat(7,minmax(0,1fr))_104px] xl:grid-rows-[auto_repeat(5,minmax(124px,auto))]">
        {/* Esquina superior izquierda (solo escritorio) */}
        <div
          aria-hidden="true"
          className={`hidden xl:block bg-[#071D3B] ${PLACED}`}
          style={place(1, 1)}
        />

        {/* Cabecera: Componente básico */}
        <div
          className={`bg-[#071D3B] text-white text-center px-4 py-3 text-xs sm:text-[13px] font-extrabold uppercase tracking-wider ${PLACED}`}
          style={place('2 / span 7', 1)}
        >
          Componente básico
        </div>

        {/* Cabecera: Componente profesional (solo escritorio; en móvil acompaña al módulo M22) */}
        <div
          aria-hidden="true"
          className={`hidden xl:flex items-center justify-center bg-[#071D3B] text-white text-center px-2 py-3 text-[11px] font-extrabold uppercase tracking-wider leading-tight ${PLACED}`}
          style={place(9, 1)}
        >
          Componente profesional
        </div>

        {NIVELES.map((nivel, idx) => {
          const row = idx + 2;
          const tinted = idx % 2 === 1;
          return (
            <section key={nivel.number} aria-label={`Nivel ${nivel.number}: ${nivel.name}`} className="xl:contents">
              {/* Banda de fondo de la fila (solo escritorio) */}
              <div
                aria-hidden="true"
                className={`hidden xl:block border-t border-slate-200/90 ${tinted ? 'bg-[#F8F7F4]' : 'bg-white'} ${PLACED}`}
                style={place('2 / span 7', row)}
              />

              {/* Etiqueta del nivel */}
              <div
                className={`flex xl:flex-col xl:justify-center items-baseline xl:items-start gap-x-2 px-4 py-3 xl:py-4 bg-[#EEF1F5] border-t border-slate-200/90 xl:border-r ${PLACED}`}
                style={place(1, row)}
              >
                <h3 className="text-base xl:text-lg font-extrabold text-[#071D3B] tracking-tight leading-tight">
                  Nivel {nivel.number}
                </h3>
                <span className="text-sm font-semibold text-[#526174] leading-snug">{nivel.name}</span>
              </div>

              {/* Módulos del nivel */}
              <div
                className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 p-3 xl:p-0 xl:contents ${tinted ? 'bg-[#F8F7F4]' : 'bg-white'}`}
              >
                {nivel.modulos.map((m) => (
                  <div
                    key={m.code}
                    className={`relative xl:m-1.5 rounded-xl bg-white border p-3 flex flex-col gap-2 transition-[opacity,box-shadow,border-color] duration-200 ${
                      active && m.campos.includes(active)
                        ? 'border-[#071D3B] shadow-md'
                        : active
                          ? 'border-slate-200/90 opacity-30'
                          : 'border-slate-200/90 shadow-2xs hover:border-[#C9A33B]'
                    } ${PLACED}`}
                    style={place(m.col + 1, row)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <CampoSquares campos={m.campos} />
                      <span className="font-mono text-[11px] font-bold text-[#071D3B]">{m.code}</span>
                    </div>
                    <p lang="es" className="text-xs font-semibold text-slate-800 leading-snug hyphens-auto">
                      {m.name}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Componente profesional: M22 Informática */}
        <section
          aria-label="Componente profesional"
          className={`bg-[#C9A33B] text-[#071D3B] border-t border-[#071D3B]/10 xl:border-t-0 px-4 py-5 xl:p-3 flex xl:flex-col items-center justify-between xl:justify-center gap-3 ${PLACED}`}
          style={place(9, '2 / span 5')}
        >
          <div className="xl:hidden">
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#071D3B] mb-0.5">
              Componente profesional
            </span>
            <h3 className="text-lg font-extrabold text-[#071D3B] tracking-tight">Informática</h3>
          </div>
          <h3 className="hidden xl:block text-xl font-extrabold text-[#071D3B] tracking-tight [writing-mode:vertical-rl]">
            Informática
          </h3>
          <span className="font-mono text-xs font-bold bg-white/40 border border-[#071D3B]/25 rounded-md px-2 py-1">
            M22
          </span>
        </section>
      </div>

      <figcaption className="mt-4 text-xs text-slate-500 leading-relaxed">
        Mapa curricular del Plan de estudios modular de Preparatoria Abierta. Adaptación gráfica institucional
        con base en la información pública de la Secretaría de Educación Pública (
        <a
          href="https://prepaabierta.sep.gob.mx/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#071D3B] underline underline-offset-2 hover:text-[#071D3B]"
        >
          prepaabierta.sep.gob.mx
        </a>
        ). Los cuadros de color indican los campos disciplinares que integra cada módulo.
      </figcaption>
    </figure>
  );
}
