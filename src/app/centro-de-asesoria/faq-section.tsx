'use client';

import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════
   PREGUNTAS FRECUENTES — CENTRO DE ASESORÍA IBÉRICA
   Filtro por tema de un toque y respuestas en tarjetas desplegables.
   Solo se usa en /centro-de-asesoria; el acordeón compartido del
   portal no cambia.
   ═══════════════════════════════════════════════════════════════ */

export type FaqItem = {
  category: string;
  question: string;
  answer: string;
};

const CATEGORY_COLORS: Record<string, { bg: string; on: string }> = {
  'Para empezar': { bg: '#2F6BFF', on: '#FFFFFF' },
  Dinero: { bg: '#FFC83D', on: '#071D3B' },
  'Cómo se estudia': { bg: '#071D3B', on: '#FFFFFF' },
  'Trámites y certificado': { bg: '#DCE7FF', on: '#071D3B' },
};
const FALLBACK = { bg: '#071D3B', on: '#FFFFFF' };

export function FaqSection({ items, whatsappUrl }: { items: FaqItem[]; whatsappUrl: string }) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const [filter, setFilter] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(items[0]?.question ?? null);

  const visible = filter ? items.filter((i) => i.category === filter) : items;

  const chipBase =
    'rounded-full px-4 py-2 text-sm font-extrabold border-2 transition-colors touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]/30';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Columna de contexto */}
      <div className="lg:col-span-4 lg:sticky lg:top-44">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#071D3B] tracking-tight leading-[1.1] text-balance mb-4">
          Preguntas frecuentes sobre la Preparatoria Abierta
        </h2>
        <p className="text-base md:text-lg text-[#526174] leading-relaxed mb-8">
          Respuestas cortas y claras. Elige un tema o revísalas todas.
        </p>

        <div className="hidden lg:block rounded-3xl bg-[#071D3B] p-6">
          <p className="text-xl font-extrabold text-white leading-tight mb-2">¿Tu duda no está aquí?</p>
          <p className="text-sm text-slate-200 leading-relaxed mb-5">
            Escríbenos y un asesor del Centro te contesta por WhatsApp.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFC83D] px-5 py-3 text-sm font-extrabold text-[#071D3B] transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>

      {/* Preguntas */}
      <div className="lg:col-span-8">
        <div role="group" aria-label="Filtrar preguntas por tema" className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            aria-pressed={filter === null}
            onClick={() => setFilter(null)}
            className={`${chipBase} ${
              filter === null
                ? 'bg-[#071D3B] border-[#071D3B] text-white'
                : 'bg-white border-[#d5dbe0] text-[#071D3B] hover:border-[#071D3B]'
            }`}
          >
            Todas
          </button>
          {categories.map((c) => {
            const active = filter === c;
            const color = CATEGORY_COLORS[c] ?? FALLBACK;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(active ? null : c)}
                className={`${chipBase} ${active ? '' : 'bg-white border-[#d5dbe0] text-[#071D3B] hover:border-[#071D3B]'}`}
                style={active ? { backgroundColor: color.bg, borderColor: color.bg, color: color.on } : undefined}
              >
                {c}
              </button>
            );
          })}
        </div>

        <ul className="space-y-3">
          {visible.map((item) => {
            const isOpen = open === item.question;
            const color = CATEGORY_COLORS[item.category] ?? FALLBACK;
            const id = `faq-${items.indexOf(item)}`;
            return (
              <li
                key={item.question}
                className={`rounded-2xl border-2 transition-colors ${
                  isOpen ? 'bg-white border-[#071D3B]' : 'bg-[#F8F7F4] border-transparent hover:border-[#d5dbe0]'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-button`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpen(isOpen ? null : item.question)}
                    className="w-full flex items-center gap-4 text-left p-4 sm:p-5 rounded-2xl touch-manipulation focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]/30"
                  >
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: color.bg }}
                    />
                    <span className="flex-1 text-base sm:text-lg font-extrabold text-[#071D3B] leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-[transform,background-color] duration-300 ${
                        isOpen ? 'rotate-45 bg-[#071D3B] text-white' : 'bg-white text-[#071D3B]'
                      }`}
                    >
                      <Plus className="w-5 h-5" strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-button`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className={`overflow-hidden ${isOpen ? '' : 'invisible'}`}>
                    <p className="px-4 sm:px-5 pb-5 pl-11 sm:pl-12 pr-6 sm:pr-16 text-sm sm:text-base text-[#526174] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* En móvil, la ayuda va después de las preguntas */}
        <div className="lg:hidden mt-6 rounded-3xl bg-[#071D3B] p-6">
          <p className="text-xl font-extrabold text-white leading-tight mb-2">¿Tu duda no está aquí?</p>
          <p className="text-sm text-slate-200 leading-relaxed mb-5">
            Escríbenos y un asesor del Centro te contesta por WhatsApp.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFC83D] px-5 py-3 text-sm font-extrabold text-[#071D3B]"
          >
            <MessageCircle className="w-5 h-5" />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
