'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════
   PRE-REGISTRO DEL CENTRO DE ASESORÍA IBÉRICA
   Tres pasos cortos con opciones de un toque. Al terminar se abre
   WhatsApp con el mensaje ya redactado: la persona lo envía desde
   su propio teléfono. El sitio no guarda los datos.
   ═══════════════════════════════════════════════════════════════ */

// Mismo número que el botón flotante de WhatsApp del portal.
const WHATSAPP = '522221050550';

const SITUACIONES = [
  { value: 'Acabo de terminar la secundaria', hint: 'Ya tengo o estoy por recibir mi certificado' },
  { value: 'Terminé la secundaria hace tiempo', hint: 'Y quiero empezar la prepa' },
  { value: 'Dejé la prepa a medias', hint: 'Cursé materias o semestres en otra escuela' },
  { value: 'Sigo en la secundaria', hint: 'Quiero saber qué sigue' },
];
const DOCUMENTOS = ['Sí, tengo boletas o certificado parcial', 'No tengo documentos', 'No estoy seguro'];
const MODALIDADES = ['En persona', 'En línea', 'Cualquiera de las dos'];
const SEDES = ['Puebla', 'Córdoba', 'Ciudad de México', 'Otra ciudad'];
const EDADES = ['Tengo 18 o más', 'Tengo menos de 18'];
const TUTOR = ['Sí, ya sabe', 'Todavía no'];

const STEP_COLORS = ['#2F6BFF', '#2F6BFF', '#2F6BFF'];
const STEP_TITLES = ['¿En qué punto estás?', '¿Cómo te queda mejor?', 'Ya casi. ¿Cómo te llamas?'];

type Data = {
  situacion: string;
  documentos: string;
  modalidad: string;
  sede: string;
  edad: string;
  tutor: string;
  nombre: string;
  mensaje: string;
  privacidad: boolean;
};

const EMPTY: Data = {
  situacion: '',
  documentos: '',
  modalidad: '',
  sede: '',
  edad: '',
  tutor: '',
  nombre: '',
  mensaje: '',
  privacidad: false,
};

type Errors = Partial<Record<keyof Data, string>>;

function validate(step: number, d: Data): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!d.situacion) e.situacion = 'Elige la opción que más se parezca a tu caso.';
    if (d.situacion === 'Dejé la prepa a medias' && !d.documentos) e.documentos = 'Dinos si conservas algún documento.';
  }
  if (step === 1) {
    if (!d.modalidad) e.modalidad = 'Elige cómo prefieres tu asesoría.';
    if (d.modalidad !== 'En línea' && !d.sede) e.sede = 'Elige la sede que te queda más cerca.';
    if (!d.edad) e.edad = 'Lo preguntamos porque el trámite cambia si eres menor de edad.';
  }
  if (step === 2) {
    if (!d.nombre.trim()) e.nombre = 'Escribe tu nombre.';
    if (!d.privacidad) e.privacidad = 'Necesitamos tu aceptación para continuar.';
  }
  return e;
}

function buildMessage(d: Data) {
  const lines = [
    'Hola, quiero orientación para estudiar la Preparatoria Abierta.',
    `Nombre: ${d.nombre.trim()}`,
    `Mi situación: ${d.situacion}`,
    d.documentos ? `Documentos de prepa: ${d.documentos}` : '',
    `Asesoría: ${d.modalidad}`,
    d.sede ? `Sede: ${d.sede}` : '',
    d.edad === 'Tengo menos de 18'
      ? `Soy menor de 18.${d.tutor ? ` ¿Mi mamá, papá o tutor sabe?: ${d.tutor}` : ''}`
      : 'Tengo 18 años o más',
    d.mensaje.trim() ? `Mi duda: ${d.mensaje.trim()}` : '',
  ];
  return lines.filter(Boolean).join('\n');
}

const inputClass =
  'w-full px-4 py-3 text-base rounded-xl border-2 border-[#d5dbe0] bg-white text-[#071D3B] placeholder:text-[#8a96a3] focus:outline-none focus-visible:border-[#2F6BFF] focus-visible:ring-4 focus-visible:ring-[#2F6BFF]/20 transition-colors';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-bold text-[#B4321A]">
      {message}
    </p>
  );
}

function Choices({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  columns = 'sm:grid-cols-2',
}: {
  name: string;
  legend: string;
  options: { value: string; hint?: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  columns?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="block text-base font-extrabold text-[#071D3B] mb-3">{legend}</legend>
      <div className={`grid grid-cols-1 ${columns} gap-2.5`}>
        {options.map((o) => (
          <label key={o.value} className="relative cursor-pointer touch-manipulation">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="flex h-full items-start gap-3 rounded-2xl border-2 border-[#d5dbe0] bg-white px-4 py-3.5 transition-colors hover:border-[#071D3B] peer-checked:border-[#071D3B] peer-checked:bg-[#071D3B] peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-[#2F6BFF]/30 text-[#071D3B] peer-checked:[&_.hint]:text-slate-200 peer-checked:[&_.dot]:bg-[#FFC83D] peer-checked:[&_.dot]:border-[#FFC83D]">
              <span aria-hidden="true" className="dot mt-1 w-4 h-4 rounded-full border-2 border-[#8a96a3] shrink-0 transition-colors" />
              <span>
                <span className="block text-sm sm:text-base font-extrabold leading-snug">{o.value}</span>
                {o.hint && <span className="hint block text-xs font-semibold text-[#526174] mt-0.5">{o.hint}</span>}
              </span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} message={error} />
    </fieldset>
  );
}

export function PreRegistrationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Al cambiar de paso, el foco pasa al título para lectores de pantalla y teclado.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, sent]);

  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(buildMessage(data))}`;

  const next = () => {
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => s + 1);
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    const e = validate(2, data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    // Algunos navegadores dentro de aplicaciones bloquean las ventanas nuevas:
    // si no abre, se navega a WhatsApp en la misma pestaña.
    const win = window.open(waUrl, '_blank');
    if (win) win.opener = null;
    else window.location.href = waUrl;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white rounded-3xl p-7 md:p-10 border border-[#d5dbe0] shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[#19C39C] flex items-center justify-center mb-5">
          <Check className="w-8 h-8 text-[#071D3B]" strokeWidth={3} />
        </div>
        <h3 ref={headingRef} tabIndex={-1} className="text-2xl md:text-3xl font-extrabold text-[#071D3B] leading-tight mb-3 focus:outline-none">
          Listo, {data.nombre.trim().split(' ')[0]}. Solo falta que envíes el mensaje.
        </h3>
        <p className="text-base text-[#526174] leading-relaxed mb-6">
          Tu mensaje ya está escrito en WhatsApp. Presiona enviar y un asesor del Centro te responde por ahí mismo. Si WhatsApp no se abrió, usa el botón de abajo.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Abrir WhatsApp</span>
        </a>
        <p className="text-sm text-[#526174] leading-relaxed mt-6">
          Pedir orientación no te compromete a nada ni genera ningún pago.
        </p>
        <button
          type="button"
          onClick={() => {
            setData(EMPTY);
            setErrors({});
            setStep(0);
            setSent(false);
          }}
          className="mt-4 text-sm font-extrabold text-[#071D3B] underline underline-offset-4"
        >
          Llenar el formulario para otra persona
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-3xl p-6 md:p-9 border border-[#d5dbe0] shadow-xl"
    >
      {/* Progreso */}
      <div className="flex items-center gap-2 mb-6">
        {STEP_TITLES.map((t, i) => (
          <span
            key={t}
            aria-hidden="true"
            className="h-2.5 flex-1 rounded-full transition-colors duration-300"
            style={{ backgroundColor: i <= step ? STEP_COLORS[i] : '#EEF1F5' }}
          />
        ))}
        <span className="text-xs font-extrabold text-[#526174] ml-1 tabular-nums whitespace-nowrap">
          Paso {step + 1} de 3
        </span>
      </div>

      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl md:text-3xl font-extrabold text-[#071D3B] tracking-tight leading-tight mb-6 focus:outline-none"
      >
        {STEP_TITLES[step]}
      </h3>

      {/* ── Paso 1 ── */}
      {step === 0 && (
        <div className="space-y-6">
          <Choices
            name="situacion"
            legend="Elige la que más se parezca a tu caso"
            options={SITUACIONES}
            value={data.situacion}
            onChange={(v) => {
              set('situacion', v);
              if (v !== 'Dejé la prepa a medias') set('documentos', '');
            }}
            error={errors.situacion}
          />
          {data.situacion === 'Dejé la prepa a medias' && (
            <Choices
              name="documentos"
              legend="¿Conservas boletas o un certificado parcial?"
              options={DOCUMENTOS.map((value) => ({ value }))}
              value={data.documentos}
              onChange={(v) => set('documentos', v)}
              error={errors.documentos}
              columns="sm:grid-cols-3"
            />
          )}
          {data.situacion === 'Sigo en la secundaria' && (
            <p className="rounded-2xl bg-[#FFC83D] text-[#071D3B] text-sm font-bold leading-relaxed px-4 py-3">
              Podrás inscribirte en cuanto tengas tu certificado de secundaria. Mientras tanto, te explicamos cómo funciona todo.
            </p>
          )}
        </div>
      )}

      {/* ── Paso 2 ── */}
      {step === 1 && (
        <div className="space-y-6">
          <Choices
            name="modalidad"
            legend="¿Cómo prefieres tu asesoría?"
            options={MODALIDADES.map((value) => ({ value }))}
            value={data.modalidad}
            onChange={(v) => {
              set('modalidad', v);
              if (v === 'En línea') set('sede', '');
            }}
            error={errors.modalidad}
            columns="sm:grid-cols-3"
          />
          {data.modalidad !== 'En línea' && (
            <Choices
              name="sede"
              legend="¿Qué sede te queda más cerca?"
              options={SEDES.map((value) => ({ value }))}
              value={data.sede}
              onChange={(v) => set('sede', v)}
              error={errors.sede}
            />
          )}
          <Choices
            name="edad"
            legend="¿Cuántos años tienes?"
            options={EDADES.map((value) => ({ value }))}
            value={data.edad}
            onChange={(v) => {
              set('edad', v);
              if (v !== 'Tengo menos de 18') set('tutor', '');
            }}
            error={errors.edad}
          />
          {data.edad === 'Tengo menos de 18' && (
            <div>
              <Choices
                name="tutor"
                legend="¿Tu mamá, papá o tutor ya sabe que quieres estudiar la prepa? (opcional)"
                options={TUTOR.map((value) => ({ value }))}
                value={data.tutor}
                onChange={(v) => set('tutor', v)}
                error={errors.tutor}
              />
              <p className="text-sm text-[#526174] leading-relaxed mt-3">
                La SEP pide su identificación para inscribirte, así que conviene que esté al tanto.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Paso 3 ── */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label htmlFor="nombre" className="block text-base font-extrabold text-[#071D3B] mb-2">
              Tu nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              autoComplete="given-name"
              autoCapitalize="words"
              value={data.nombre}
              onChange={(e) => set('nombre', e.target.value)}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
              aria-invalid={!!errors.nombre}
              className={inputClass}
            />
            <FieldError id="nombre-error" message={errors.nombre} />
          </div>

          <div>
            <label htmlFor="mensaje" className="block text-base font-extrabold text-[#071D3B] mb-2">
              ¿Tienes alguna duda? <span className="font-semibold text-[#526174]">(opcional)</span>
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={2}
              maxLength={300}
              value={data.mensaje}
              onChange={(e) => set('mensaje', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="privacidad"
                checked={data.privacidad}
                onChange={(e) => set('privacidad', e.target.checked)}
                aria-describedby={errors.privacidad ? 'privacidad-error' : undefined}
                className="mt-1 w-5 h-5 rounded border-2 border-[#8a96a3] accent-[#071D3B] shrink-0"
              />
              <span className="text-sm text-[#526174] leading-relaxed">
                Leí y acepto el{' '}
                <a
                  href="/aviso-de-privacidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-[#071D3B] underline underline-offset-2"
                >
                  Aviso de Privacidad
                </a>
                . Mis datos se usan solo para darme orientación.
              </span>
            </label>
            <FieldError id="privacidad-error" message={errors.privacidad} />
          </div>
        </div>
      )}

      {/* Navegación */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 mt-8">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setStep((s) => s - 1);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-extrabold text-[#071D3B] rounded-xl hover:bg-[#EEF1F5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Regresar
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="btn-primary inline-flex items-center justify-center gap-2 group">
          {step < 2 ? (
            <>
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            <>
              <MessageCircle className="w-5 h-5" />
              <span>Enviar por WhatsApp</span>
            </>
          )}
        </button>
      </div>

      {step === 2 && (
        <p className="text-xs text-[#526174] leading-relaxed mt-4">
          Al presionar el botón se abre WhatsApp con tu mensaje ya escrito, para que tú lo envíes al Centro.
        </p>
      )}
    </form>
  );
}
