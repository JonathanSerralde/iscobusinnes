'use client';

import React, { useState } from 'react';
import { Printer, Check, Copy, ShieldCheck, Mail, Download } from 'lucide-react';

export function PrivacyInteractiveActions() {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const handleCopyEmail = (email: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 print:hidden">
      <a
        href="/docs/aviso-de-privacidad.docx"
        download
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all"
        title="Descargar documento oficial en formato Word"
      >
        <Download className="w-4 h-4 text-slate-600" />
        <span>Descargar (.docx)</span>
      </a>

      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all"
        title="Imprimir o guardar en PDF"
      >
        <Printer className="w-4 h-4 text-slate-600" />
        <span>Imprimir o PDF</span>
      </button>

      <button
        type="button"
        onClick={() => handleCopyEmail('ece_arco@iberica.iscobissnes.edu.mx')}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100/80 hover:bg-slate-200/80 text-slate-800 font-bold text-xs border border-slate-200/90 shadow-2xs transition-all"
        title="Copiar correo de la Unidad de Datos"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700">¡Correo copiado!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-slate-600" />
            <span>Copiar correo ARCO</span>
          </>
        )}
      </button>

      <a
        href="mailto:ece_arco@iberica.iscobissnes.edu.mx?subject=Solicitud%20de%20Derechos%20ARCO%20-%20ISCOBusiness"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--isco-blue)] hover:bg-[#0788dc] text-white font-bold text-xs shadow-2xs hover:shadow-sm transition-all"
      >
        <Mail className="w-4 h-4 text-white" />
        <span>Enviar correo a Oficialía</span>
      </a>
    </div>
  );
}

export function SecondaryPurposesManifest() {
  const [noPromo, setNoPromo] = useState(false);
  const [noTestimonios, setNoTestimonios] = useState(false);

  return (
    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-4">
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[var(--isco-blue)] shrink-0 mt-0.5" />
        <div>
          <h5 className="text-sm font-extrabold text-slate-900">
            Mecanismo de negativa para finalidades secundarias
          </h5>
          <p className="text-xs text-slate-600 leading-relaxed mt-1">
            Si no desea que sus datos sean tratados para las finalidades secundarias, podrá manifestarlo desde este momento mediante las casillas de selección a continuación o enviando un mensaje a{' '}
            <a
              href="mailto:ece_arco@iberica.iscobissnes.edu.mx"
              className="text-slate-900 font-bold underline hover:text-[var(--primary)]"
            >
              ece_arco@iberica.iscobissnes.edu.mx
            </a>
            . La negativa no afectará la prestación de los servicios ni el proceso de evaluación o certificación.
          </p>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-200/70">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Manifestación de la persona titular
          </span>
          <span className="text-xs font-medium text-slate-400">
            Selección
          </span>
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-slate-200/80 cursor-pointer hover:border-slate-300 transition-colors">
            <input
              type="checkbox"
              checked={noPromo}
              onChange={(e) => setNoPromo(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[var(--isco-blue)] focus:ring-[var(--isco-blue)]"
            />
            <div className="text-xs leading-relaxed">
              <strong className="text-slate-900 block font-bold mb-0.5">
                No consiento el tratamiento para finalidades secundarias de promoción y encuestas.
              </strong>
              <span className="text-slate-500">
                Exclusión de envío de información sobre cursos, evaluaciones, eventos y encuestas de satisfacción.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-slate-200/80 cursor-pointer hover:border-slate-300 transition-colors">
            <input
              type="checkbox"
              checked={noTestimonios}
              onChange={(e) => setNoTestimonios(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[var(--isco-blue)] focus:ring-[var(--isco-blue)]"
            />
            <div className="text-xs leading-relaxed">
              <strong className="text-slate-900 block font-bold mb-0.5">
                No autorizo la publicación de testimonios, imágenes o reconocimientos.
              </strong>
              <span className="text-slate-500">
                Sus testimonios o fotografías no serán publicados en medios institucionales.
              </span>
            </div>
          </label>
        </div>
      </div>

      {(noPromo || noTestimonios) && (
        <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-xs leading-relaxed">
          <strong>Aviso de registro:</strong> Para formalizar esta exclusión en su expediente activo o en caso de trámite presencial, por favor remita un correo a{' '}
          <a
            href="mailto:ece_arco@iberica.iscobissnes.edu.mx"
            className="underline font-bold hover:text-amber-950"
          >
            ece_arco@iberica.iscobissnes.edu.mx
          </a>{' '}
          indicando su nombre completo y las casillas de negativa marcadas.
        </div>
      )}
    </div>
  );
}

export function SpecificConsentChecklist() {
  const [consents, setConsents] = useState<{
    financieros: 'si' | 'no' | null;
    sensibles: 'si' | 'no' | null;
    transferencias: 'si' | 'no' | null;
  }>({
    financieros: null,
    sensibles: null,
    transferencias: null,
  });

  const handleSelect = (key: 'financieros' | 'sensibles' | 'transferencias', value: 'si' | 'no') => {
    setConsents((prev) => ({
      ...prev,
      [key]: prev[key] === value ? null : value,
    }));
  };

  const rows = [
    {
      id: 'financieros' as const,
      text: 'Consiento expresamente el tratamiento de mis datos financieros o patrimoniales para las finalidades informadas.',
    },
    {
      id: 'sensibles' as const,
      text: 'Consiento expresamente y por escrito el tratamiento de los datos sensibles identificados en este Aviso para las finalidades necesarias informadas.',
    },
    {
      id: 'transferencias' as const,
      text: 'Acepto las transferencias que requieren mi consentimiento y que fueron identificadas previamente por el responsable.',
    },
  ];

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        Marque únicamente cuando corresponda al tratamiento real:
      </p>

      {/* Tabla Oficial de Consentimientos Específicos */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-2xs bg-white">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="bg-slate-100/90 text-slate-900 font-bold border-b border-slate-200">
            <tr>
              <th className="py-3.5 px-4 sm:px-6">Manifestación</th>
              <th className="py-3.5 px-3 sm:px-4 text-center w-20 sm:w-24">Sí</th>
              <th className="py-3.5 px-3 sm:px-4 text-center w-20 sm:w-24">No</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-4 px-4 sm:px-6 text-slate-800 leading-relaxed font-medium">
                  {row.text}
                </td>
                <td className="py-4 px-3 sm:px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelect(row.id, 'si')}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center mx-auto transition-all ${
                      consents[row.id] === 'si'
                        ? 'bg-[var(--isco-blue)] border-[var(--isco-blue)] text-white shadow-2xs scale-105'
                        : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                    }`}
                    aria-label={`Sí para ${row.text}`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </button>
                </td>
                <td className="py-4 px-3 sm:px-4 text-center">
                  <button
                    type="button"
                    onClick={() => handleSelect(row.id, 'no')}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg border flex items-center justify-center mx-auto transition-all ${
                      consents[row.id] === 'no'
                        ? 'bg-rose-600 border-rose-600 text-white shadow-2xs scale-105'
                        : 'bg-white border-slate-300 text-transparent hover:border-slate-400'
                    }`}
                    aria-label={`No para ${row.text}`}
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(consents.financieros || consents.sensibles || consents.transferencias) && (
        <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-200 text-sky-950 text-xs leading-relaxed flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[var(--isco-blue)] shrink-0 mt-0.5" />
          <span>
            <strong>Registro de manifestación:</strong> Estas selecciones quedan registradas para su consulta o impresión en PDF. En caso de requerir formalización física en su expediente oficial, puede imprimir el documento firmado o remitirlo a{' '}
            <a href="mailto:ece_arco@iberica.iscobissnes.edu.mx" className="underline font-bold text-[var(--isco-blue)]">
              ece_arco@iberica.iscobissnes.edu.mx
            </a>.
          </span>
        </div>
      )}
    </div>
  );
}
