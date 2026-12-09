'use client';

import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * En celular recorta un bloque largo y ofrece un botón para verlo completo.
 * De 640 px en adelante el contenido se muestra entero y el botón no existe.
 * El contenido siempre está en el HTML, así que buscadores y lectores lo leen.
 */
export function MobileMore({
  children,
  height,
  label,
}: {
  children: ReactNode;
  height: number;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div>
      <div
        id={id}
        className={open ? undefined : 'ca-clamp'}
        style={{ ['--ca-clamp' as string]: `${height}px` }}
      >
        {children}
      </div>
      {!open && (
        <button
          type="button"
          aria-expanded={false}
          aria-controls={id}
          onClick={() => setOpen(true)}
          className="sm:hidden mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#071D3B] bg-white px-5 py-3 text-sm font-extrabold text-[#071D3B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]/30"
        >
          <span>{label}</span>
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/**
 * Botón (solo celular) que despliega un bloque recortado con la clase `ca-clamp`.
 * El bloque se identifica por su id y no necesita envolverse, así conserva
 * su lugar en la cuadrícula de escritorio.
 */
export function MobileReveal({ target, label, className = '' }: { target: string; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  if (open) return null;

  return (
    <button
      type="button"
      aria-expanded={false}
      aria-controls={target}
      onClick={() => {
        document.getElementById(target)?.classList.remove('ca-clamp');
        setOpen(true);
      }}
      className={`sm:hidden w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#071D3B] bg-white px-5 py-3 text-sm font-extrabold text-[#071D3B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2F6BFF]/30 ${className}`}
    >
      <span>{label}</span>
      <ChevronDown className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
