'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import { whatsappInstitucional } from '@/lib/contacto';
import {
  correoSchema, telefonoSchema, DOCUMENTOS, EDADES, MODALIDADES, SEDES, SITUACIONES, TUTOR,
} from '@/lib/pre-registro';
import styles from './pre-registration-form.module.css';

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
  telefono: string;
  correo: string;
  canal: 'whatsapp' | 'llamada';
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
  telefono: '',
  correo: '',
  canal: 'whatsapp',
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
    if (!telefonoSchema.safeParse(d.telefono).success) e.telefono = 'Escribe tu teléfono a 10 dígitos.';
    if (!correoSchema.safeParse(d.correo).success) e.correo = 'Revisa el correo o deja este campo vacío.';
    if (!d.privacidad) e.privacidad = 'Necesitamos tu aceptación para continuar.';
  }
  return e;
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
  const [folio, setFolio] = useState('');
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState('');
  const requestId = useRef('');
  const inFlight = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef({ step, folio });

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    requestId.current = '';
    setFailure('');
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  // Al cambiar de paso, el foco pasa al título para lectores de pantalla y teclado.
  useEffect(() => {
    if (previousStep.current.step === step && previousStep.current.folio === folio) return;
    previousStep.current = { step, folio };
    headingRef.current?.focus();
  }, [step, folio]);

  const handleSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (inFlight.current) return;
    const e = validate(step, data);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    inFlight.current = true;
    setSending(true);
    setFailure('');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      // Conservar la clave al reintentar si no cambió ninguna respuesta.
      requestId.current ||= crypto.randomUUID();
      const response = await fetch('/api/centro-de-asesoria', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestId.current },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      if (response.status === 429) {
        setFailure('Has hecho varios intentos. Espera unos minutos antes de volver a enviar la solicitud.');
        return;
      }
      const result = response.ok ? await response.json() : null;
      if (typeof result?.folio !== 'string' || !/^PA-[A-F0-9]{10}$/.test(result.folio)) {
        throw new Error('Sin confirmación');
      }
      setFolio(result.folio);
    } catch {
      setFailure('No pudimos confirmar el envío. Tus respuestas siguen aquí. Puedes volver a intentarlo.');
    } finally {
      window.clearTimeout(timeout);
      inFlight.current = false;
      setSending(false);
    }
  };

  if (folio) {
    return (
      <div className="bg-white rounded-3xl p-7 md:p-10 border border-[#d5dbe0] shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[#19C39C] flex items-center justify-center mb-5">
          <Check className="w-8 h-8 text-[#071D3B]" strokeWidth={3} />
        </div>
        <h3 ref={headingRef} tabIndex={-1} className="text-2xl md:text-3xl font-extrabold text-[#071D3B] leading-tight mb-3 focus:outline-none">
          Gracias, {data.nombre.trim().split(/\s+/)[0]}. Tu solicitud fue enviada.
        </h3>
        <p className="text-base text-[#526174] leading-relaxed mb-6">
          Un asesor del Centro {data.canal === 'whatsapp' ? 'te escribirá por WhatsApp' : 'te llamará'} al número que nos compartiste.
        </p>
        <p className="text-base text-[#071D3B]">Tu folio es <strong>{folio}</strong>.</p>
        <p className="text-sm text-[#526174] leading-relaxed mt-6">
          Pedir orientación no te compromete a nada ni genera ningún pago.
        </p>
        <button
          type="button"
          onClick={() => {
            setData(EMPTY);
            setErrors({});
            setStep(0);
            requestId.current = '';
            setFolio('');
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
      method="post"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className={`bg-white rounded-3xl p-6 md:p-9 border border-[#d5dbe0] shadow-xl ${step === 2 ? styles.final : ''}`}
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
        <fieldset disabled={sending} className={styles.fields} aria-label="Datos de contacto">
          <div className={styles.contact}>
            <div>
              <label htmlFor="nombre">Tu nombre</label>
              <input
                id="nombre" name="nombre" type="text" required maxLength={100}
                autoComplete="given-name" autoCapitalize="words"
                value={data.nombre}
                onChange={(e) => set('nombre', e.target.value)}
                aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                aria-invalid={!!errors.nombre}
                className={inputClass}
              />
              <FieldError id="nombre-error" message={errors.nombre} />
            </div>
            <div>
              <label htmlFor="telefono">
                Tu teléfono <span className={styles.digits}>(10 dígitos)</span>
              </label>
              <input
                id="telefono" name="telefono" type="tel" required maxLength={28}
                autoComplete="tel" inputMode="tel"
                value={data.telefono}
                onChange={(e) => set('telefono', e.target.value)}
                aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                aria-invalid={!!errors.telefono}
                className={inputClass}
              />
              <FieldError id="telefono-error" message={errors.telefono} />
            </div>
            <div>
              <label htmlFor="correo">
                Correo<span className={styles.fullLabel}> electrónico</span> <span className="font-semibold text-[#526174]">(opcional)</span>
              </label>
              <input
                id="correo" name="correo" type="email" maxLength={254} autoComplete="email"
                autoCapitalize="none" spellCheck={false} placeholder="nombre@ejemplo.com"
                value={data.correo}
                onChange={(e) => set('correo', e.target.value)}
                aria-describedby={errors.correo ? 'correo-error' : undefined}
                aria-invalid={!!errors.correo}
                className={inputClass}
              />
              <FieldError id="correo-error" message={errors.correo} />
            </div>
          </div>

          <div role="radiogroup" aria-labelledby="preferencia" className={styles.preference}>
            <span id="preferencia" className="font-extrabold text-[#071D3B]">¿Cómo prefieres que te contactemos?</span>
            <div className={styles.options}>
              {(['whatsapp', 'llamada'] as const).map((canal) => (
                <label key={canal} className="relative flex-1 cursor-pointer">
                  <input
                    type="radio" name="canal" value={canal}
                    checked={data.canal === canal} onChange={() => set('canal', canal)}
                    className="sr-only"
                  />
                  <span>{canal === 'whatsapp' ? 'WhatsApp' : 'Llamada'}</span>
                </label>
              ))}
            </div>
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
                required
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
        </fieldset>
      )}

      {/* Navegación */}
      <div className={`flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 mt-8 ${styles.navigation}`}>
        {step > 0 ? (
          <button
            type="button"
            disabled={sending}
            onClick={() => {
              setErrors({});
              setFailure('');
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
        <button type="submit" disabled={sending} className="btn-primary inline-flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-wait">
          {step < 2 ? (
            <>
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            <>
              <Send aria-hidden="true" className="w-5 h-5" />
              <span>{sending ? 'Enviando…' : 'Enviar mi solicitud'}</span>
            </>
          )}
        </button>
      </div>

      {failure ? (
        <p role="alert" className="mt-4 text-sm leading-relaxed text-[#071D3B]">
          {failure}{' '}
          <a href={whatsappInstitucional()} target="_blank" rel="noopener noreferrer"
            className="font-extrabold underline underline-offset-2">
            Escribir al Centro por WhatsApp
          </a>
        </p>
      ) : step === 2 && (
        <p className={`text-xs text-[#526174] leading-relaxed mt-2 ${styles.help}`}>
          Un asesor {data.canal === 'whatsapp' ? 'te escribirá por WhatsApp' : 'te llamará'} al número que nos compartas.
        </p>
      )}
    </form>
  );
}
