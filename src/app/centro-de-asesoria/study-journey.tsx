'use client';

import { useEffect, useRef, useState } from 'react';

/* ═══════════════════════════════════════════════════════════════
   CRONOLOGÍA CON SCROLLYTELLING — CENTRO DE ASESORÍA IBÉRICA
   La ilustración y el color cambian con el paso que el lector tiene
   al centro de la pantalla; la línea se llena conforme avanza.
   Ilustraciones originales en SVG (no son imágenes de archivo).
   ═══════════════════════════════════════════════════════════════ */

const INK = '#071D3B';

interface Step {
  number: string;
  title: string;
  description: string;
}

/** Color de cada paso y color del texto que va encima de él. */
const TONES = [
  { bg: '#2F6BFF', on: '#FFFFFF' }, // azul vivo
  { bg: '#FFC83D', on: INK }, // amarillo sol
  { bg: '#2F6BFF', on: '#FFFFFF' },
  { bg: '#FFC83D', on: INK },
  { bg: '#2F6BFF', on: '#FFFFFF' },
  { bg: '#C9A33B', on: INK }, // ocre del manual: la meta
];

function Illustration({ index }: { index: number }) {
  const common = { viewBox: '0 0 200 200', className: 'w-full h-full', 'aria-hidden': true } as const;
  switch (index) {
    case 0: // Platicamos contigo: dos globos de diálogo
      return (
        <svg {...common}>
          <rect x="22" y="34" width="112" height="76" rx="22" fill="#fff" />
          <path d="M48 106 L44 134 L76 108 Z" fill="#fff" />
          <circle cx="56" cy="72" r="7" fill={INK} />
          <circle cx="78" cy="72" r="7" fill={INK} />
          <circle cx="100" cy="72" r="7" fill={INK} />
          <rect x="84" y="96" width="96" height="66" rx="20" fill={INK} />
          <path d="M156 158 L162 182 L134 160 Z" fill={INK} />
          <path d="M108 128 q12 14 24 0 t24 0" fill="none" stroke="#FFC83D" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 1: // Estudias a tu paso: libro abierto y reloj
      return (
        <svg {...common}>
          <path d="M100 66 C76 48 46 50 24 60 V150 C46 140 76 138 100 156 Z" fill="#fff" />
          <path d="M100 66 C124 48 154 50 176 60 V150 C154 140 124 138 100 156 Z" fill="#fff" />
          <path d="M100 66 V156" stroke={INK} strokeWidth="5" />
          <path d="M40 82 H82 M40 100 H82 M40 118 H70" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M118 82 H160 M118 100 H160" stroke="#2F6BFF" strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="46" r="30" fill={INK} />
          <path d="M150 28 V46 L164 54" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2: // Resolvemos tus dudas: foco encendido
      return (
        <svg {...common}>
          <path d="M100 26 V10 M44 48 L32 36 M156 48 L168 36 M26 100 H10 M174 100 H190" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <path d="M100 38 a52 52 0 0 1 30 94 v14 h-60 v-14 a52 52 0 0 1 30 -94 Z" fill="#fff" />
          <rect x="72" y="150" width="56" height="14" rx="7" fill={INK} />
          <rect x="80" y="170" width="40" height="12" rx="6" fill={INK} />
          <path d="M86 78 a16 16 0 1 1 22 16 q-8 4 -8 14" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <circle cx="100" cy="126" r="5" fill={INK} />
        </svg>
      );
    case 3: // Practicas: hoja con palomitas y lápiz
      return (
        <svg {...common}>
          <rect x="30" y="24" width="112" height="152" rx="16" fill="#fff" />
          {[52, 88, 124].map((y) => (
            <g key={y}>
              <rect x="46" y={y - 12} width="24" height="24" rx="7" fill={INK} />
              <path d={`M52 ${y} l5 6 l9 -11`} fill="none" stroke="#FFC83D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M82 ${y} H126`} stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
          <g transform="rotate(38 150 110)">
            <rect x="140" y="50" width="22" height="100" rx="4" fill={INK} />
            <path d="M140 150 L151 174 L162 150 Z" fill="#fff" />
            <rect x="140" y="50" width="22" height="16" rx="4" fill="#2F6BFF" />
          </g>
        </svg>
      );
    case 4: // Presentas tu examen: pantalla con opciones
      return (
        <svg {...common}>
          <rect x="20" y="30" width="160" height="108" rx="16" fill="#fff" />
          <rect x="84" y="138" width="32" height="22" fill={INK} />
          <rect x="56" y="158" width="88" height="14" rx="7" fill={INK} />
          <path d="M40 56 H132" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          {[52, 100, 148].map((x, i) => (
            <circle key={x} cx={x} cy="100" r="17" fill={i === 1 ? '#FFC83D' : 'none'} stroke={INK} strokeWidth="6" />
          ))}
          <path d="M92 100 l6 7 l11 -13" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default: // Recibes tu certificado: documento con medalla
      return (
        <svg {...common}>
          <rect x="24" y="32" width="152" height="108" rx="14" fill="#fff" />
          <path d="M50 62 H150 M50 84 H128" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d="M118 128 L108 184 L132 168 L156 184 L146 128 Z" fill={INK} />
          <circle cx="132" cy="116" r="28" fill="#2F6BFF" stroke={INK} strokeWidth="6" />
          <path d="M132 100 l5 11 l12 1 l-9 8 l3 12 l-11 -7 l-11 7 l3 -12 l-9 -8 l12 -1 Z" fill="#fff" />
          <path d="M28 20 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z M178 150 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill={INK} />
        </svg>
      );
  }
}

export function StudyJourney({ steps }: { steps: Step[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const mid = window.innerHeight * 0.5;
      const rect = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - rect.top) / rect.height));
      setProgress(p);

      let best = 0;
      let bestDist = Infinity;
      Array.from(list.children).forEach((el, i) => {
        const r = (el as HTMLElement).getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const tone = TONES[active % TONES.length];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
      {/* Panel fijo (escritorio): ilustración y color del paso activo */}
      <div className="hidden lg:block lg:col-span-5">
        <div className="sticky top-44">
          <div
            className="relative rounded-[2.5rem] aspect-square overflow-hidden transition-colors duration-500"
            style={{ backgroundColor: tone.bg }}
          >
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="absolute inset-0 p-14 transition-[opacity,transform] duration-500 ease-out"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: i === active ? 'scale(1) rotate(0deg)' : 'scale(0.86) rotate(-6deg)',
                }}
              >
                <Illustration index={i} />
              </div>
            ))}
            <span
              className="absolute top-6 left-7 text-7xl font-extrabold leading-none tabular-nums transition-colors duration-500"
              style={{ color: tone.on }}
            >
              {active + 1}
            </span>
          </div>

          {/* Avance por pasos */}
          <div className="flex items-center gap-2 mt-6" aria-hidden="true">
            {steps.map((step, i) => (
              <span
                key={step.number}
                className="h-2.5 rounded-full transition-[width,background-color] duration-500"
                style={{
                  width: i === active ? 44 : 14,
                  backgroundColor: i <= active ? TONES[i % TONES.length].bg : 'rgba(255,255,255,0.22)',
                }}
              />
            ))}
            <span className="ml-3 text-sm font-bold text-white/80">
              Paso {active + 1} de {steps.length}
            </span>
          </div>
        </div>
      </div>

      {/* Lista de pasos con línea de avance */}
      <div className="lg:col-span-7 relative">
        <span aria-hidden="true" className="absolute left-[17px] sm:left-[27px] top-2 bottom-2 w-1.5 rounded-full bg-white/15" />
        <span
          aria-hidden="true"
          className="absolute left-[17px] sm:left-[27px] top-2 w-1.5 rounded-full bg-gradient-to-b from-[#2F6BFF] via-[#FFC83D] to-[#C9A33B]"
          style={{ height: `calc((100% - 16px) * ${progress})` }}
        />

        <ol ref={listRef} className="relative space-y-3 sm:space-y-6 lg:space-y-0">
          {steps.map((step, i) => {
            const t = TONES[i % TONES.length];
            const reached = i <= active;
            const current = i === active;
            return (
              <li key={step.number} className="relative flex gap-3 sm:gap-5 lg:gap-7 lg:min-h-[min(42vh,380px)] lg:items-center">
                <span
                  className="relative z-10 w-10 h-10 sm:w-[58px] sm:h-[58px] rounded-full flex items-center justify-center text-base sm:text-xl font-extrabold shrink-0 ring-4 ring-[#071D3B] transition-[background-color,color,transform] duration-300"
                  style={{
                    backgroundColor: reached ? t.bg : '#1b3358',
                    color: reached ? t.on : 'rgba(255,255,255,0.6)',
                    transform: current ? 'scale(1.12)' : 'scale(1)',
                  }}
                >
                  {i + 1}
                </span>

                <div
                  className="flex-1 flex items-start gap-3 sm:block rounded-3xl p-4 sm:p-6 lg:p-8 transition-[background-color,opacity,transform] duration-300"
                  style={{
                    backgroundColor: current ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.04)',
                    opacity: current ? 1 : 0.82,
                    transform: current ? 'translateX(0)' : 'translateX(-6px)',
                  }}
                >
                  {/* Ilustración en línea (móvil y tablet) */}
                  <div
                    className="lg:hidden shrink-0 w-14 h-14 rounded-2xl p-2 sm:w-24 sm:h-24 sm:rounded-3xl sm:p-3 sm:mb-4"
                    style={{ backgroundColor: t.bg }}
                  >
                    <Illustration index={i} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight mb-1 sm:mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[13px] sm:text-base text-slate-200 leading-relaxed max-w-xl">{step.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/** Barra fina que muestra cuánto de la página se ha recorrido. */
export function ReadingProgress() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 inset-x-0 h-1 z-[60] pointer-events-none">
      <div
        className="h-full origin-left bg-gradient-to-r from-[#2F6BFF] to-[#FFC83D]"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}

/**
 * Botón fijo hacia el formulario, solo en móvil y tablet.
 * Aparece al pasar el banner y se oculta cuando el formulario ya está en pantalla.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const target = document.getElementById('registro');
      const rect = target?.getBoundingClientRect();
      const inForm = rect ? rect.top < window.innerHeight * 0.85 && rect.bottom > 0 : false;
      const closing = document.getElementById('empieza')?.getBoundingClientRect();
      const atEnd = closing ? closing.top < window.innerHeight * 0.85 : false;
      setVisible(window.scrollY > window.innerHeight * 0.7 && !inForm && !atEnd);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      href="#registro"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`lg:hidden fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#FFC83D] px-5 py-3.5 text-sm font-extrabold text-[#071D3B] shadow-xl ring-2 ring-[#071D3B] transition-[opacity,transform] duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      Quiero orientación
      <span aria-hidden="true">→</span>
    </a>
  );
}
