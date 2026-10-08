import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Building2,
  FileText,
  UserCheck,
  Lock,
  Scale,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  AlertTriangle,
  FileCheck2,
  Share2,
  Clock,
  ExternalLink,
  ChevronRight,
  Shield,
  BookOpen,
} from 'lucide-react';
import { HeroSection } from '@/components/shared/hero-section';
import {
  PrivacyInteractiveActions,
  SecondaryPurposesManifest,
  SpecificConsentChecklist,
} from './privacy-interactive';

export const metadata: Metadata = {
  title: 'Aviso de Privacidad Integral | ISCOBusiness A.C.',
  description:
    'Aviso de Privacidad Integral del International Supreme Council For Social, Businees And Industrial Development A.C. y el Instituto de Capacitación y Certificación Ibérica ECE760-26. El procedimiento para ejercer derechos de acceso, rectificación, cancelación y oposición (ARCO) conforme a la LFPDPPP.',
  alternates: {
    canonical: 'https://iscobusiness.edu.mx/aviso-de-privacidad',
  },
};

/* ═══════════════════════════════════════════════════════════════
   AVISO DE PRIVACIDAD INTEGRAL — iscobusiness.edu.mx/aviso-de-privacidad
   Conforme a la Ley Federal de Protección de Datos Personales en
   Posesión de los Particulares (DOF 20-03-2025 / 14-11-2025)
   ═══════════════════════════════════════════════════════════════ */

export default function AvisoPrivacidadPage() {
  return (
    <>
      {/* ── 1. HERO INSTITUCIONAL (LIGHT VARIANT CON FOTO AUTÉNTICA) ── */}
      <HeroSection
        variant="light"
        backgroundImage="/img/proposito-comunidad.jpg"
        backgroundOpacity={0.8}
        title="Aviso de Privacidad Integral"
        description="El procedimiento para ejercer derechos de acceso, rectificación, cancelación y oposición al tratamiento de datos personales."
        trustItems={[
          'LFPDPPP DOF 20-03-2025 / 14-11-2025',
          'Instituto Ibérica ECE760-26',
          'Última actualización: 1 de agosto de 2026',
        ]}
        className="min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-92px)] lg:min-h-[calc(100vh-176px)] flex flex-col justify-center"
      />

      {/* ── 2. CINTA EJECUTIVA DE NAVEGACIÓN DIRECTA (RIBBON NAV — DESKTOP ONLY) ── */}
      <section className="hidden lg:block bg-white/95 backdrop-blur-md border-y border-slate-200/90 shadow-xs sticky top-[68px] lg:top-[72px] z-30 overflow-x-auto no-scrollbar">
        <div className="shell">
          <div className="min-w-[940px] xl:min-w-0 grid grid-cols-7 text-center divide-x divide-slate-100">
            {/* 1. Responsable */}
            <a
              href="#responsable"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-slate-100/60 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#083665] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(8,54,101,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#083665] transition-colors">
                <div className="w-6 h-6 rounded-md bg-slate-100 text-[#083665] flex items-center justify-center ring-1 ring-slate-300 group-hover:bg-[#083665] group-hover:text-white group-hover:ring-[#083665] transition-all shrink-0">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <span>1. Responsable</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Identidad y Sede
              </span>
            </a>

            {/* 2. Datos */}
            <a
              href="#datos"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-sky-50/40 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#0284c7] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(2,132,199,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors">
                <div className="w-6 h-6 rounded-md bg-sky-50 text-[#0284c7] flex items-center justify-center ring-1 ring-sky-200/80 group-hover:bg-[#0284c7] group-hover:text-white group-hover:ring-[#0284c7] transition-all shrink-0">
                  <FileText className="w-3.5 h-3.5" />
                </div>
                <span>2. Datos</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Ordinarios y Sensibles
              </span>
            </a>

            {/* 3. Finalidades */}
            <a
              href="#finalidades"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-teal-50/40 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#0d9488] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(13,148,136,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#0d9488] transition-colors">
                <div className="w-6 h-6 rounded-md bg-teal-50 text-[#0d9488] flex items-center justify-center ring-1 ring-teal-200/80 group-hover:bg-[#0d9488] group-hover:text-white group-hover:ring-[#0d9488] transition-all shrink-0">
                  <Eye className="w-3.5 h-3.5" />
                </div>
                <span>3. Finalidades</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Primarias y Secundarias
              </span>
            </a>

            {/* 4. Transferencias */}
            <a
              href="#transferencias"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-amber-50/40 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#d97706] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(217,119,6,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#d97706] transition-colors">
                <div className="w-6 h-6 rounded-md bg-amber-50 text-[#d97706] flex items-center justify-center ring-1 ring-amber-200/80 group-hover:bg-[#d97706] group-hover:text-white group-hover:ring-[#d97706] transition-all shrink-0">
                  <Share2 className="w-3.5 h-3.5" />
                </div>
                <span>5. Transferencias</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                CONOCER y Terceros
              </span>
            </a>

            {/* 5. Derechos ARCO */}
            <a
              href="#arco"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-indigo-50/40 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#4f46e5] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(79,70,229,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#4f46e5] transition-colors">
                <div className="w-6 h-6 rounded-md bg-indigo-50 text-[#4f46e5] flex items-center justify-center ring-1 ring-indigo-200/80 group-hover:bg-[#4f46e5] group-hover:text-white group-hover:ring-[#4f46e5] transition-all shrink-0">
                  <Shield className="w-3.5 h-3.5" />
                </div>
                <span>7. Derechos ARCO</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Procedimiento y Plazos
              </span>
            </a>

            {/* 6. Seguridad */}
            <a
              href="#seguridad"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-blue-50/40 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#075fba] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(7,95,186,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#075fba] transition-colors">
                <div className="w-6 h-6 rounded-md bg-blue-50 text-[#075fba] flex items-center justify-center ring-1 ring-blue-200/80 group-hover:bg-[#075fba] group-hover:text-white group-hover:ring-[#075fba] transition-all shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>10. Seguridad</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Medidas y Custodia
              </span>
            </a>

            {/* 7. Consentimientos */}
            <a
              href="#consentimientos"
              className="relative py-3.5 px-2 transition-all duration-200 hover:bg-slate-100/60 flex flex-col items-center justify-center gap-1 group"
            >
              <div className="absolute top-0 inset-x-0 h-[3.5px] bg-[#083665] transition-all duration-300 group-hover:h-[5px] group-hover:shadow-[0_2px_10px_rgba(8,54,101,0.45)]" />
              <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#083665] transition-colors">
                <div className="w-6 h-6 rounded-md bg-slate-100 text-[#083665] flex items-center justify-center ring-1 ring-slate-300 group-hover:bg-[#083665] group-hover:text-white group-hover:ring-[#083665] transition-all shrink-0">
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
                <span>14. Consentimiento</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                Manifestación y Firma
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 3. RESUMEN EJECUTIVO Y BARRA DE ACCIÓN ── */}
      <section className="py-8 bg-white border-b border-slate-200/90">
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/80 p-6 md:p-8 rounded-2xl border border-slate-200/90 shadow-2xs">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                  Vigente 2026
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
                Protección, confidencialidad y ejercicio de derechos
              </h2>
              <p className="text-xs md:text-sm text-slate-600 max-w-3xl leading-relaxed">
                Este instrumento describe con rigor jurídico cómo salvaguardamos sus datos personales en nuestros servicios educativos, educación continua, acreditación como prestador de servicios de la red CONOCER, y evaluación y certificación de competencias, así como el procedimiento garantizado para ejercer sus derechos ARCO.
              </p>
            </div>

            <PrivacyInteractiveActions />
          </div>
        </div>
      </section>

      {/* ── 4. CUERPO DOCUMENTAL ÍNTEGRO DEL AVISO DE PRIVACIDAD ── */}
      <section className="section-padding bg-slate-50/60">
        <div className="shell">
          <div className="max-w-4xl mx-auto space-y-10">

            {/* ── SECCIÓN 1: Identidad y domicilio del responsable ── */}
            <article
              id="responsable"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-navy)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900 shrink-0">
                  <Building2 className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    1. Identidad y domicilio del responsable
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  <strong>International Supreme Council For Social, Businees And Industrial Development Asociación Civil</strong> y/o <strong>Instituto de Capacitación y Certificación Ibérica ECE760-26</strong>, con domicilio en calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México. Es responsable del tratamiento, uso, protección y resguardo de sus datos personales, de conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, su Reglamento y demás disposiciones aplicables.
                </p>

                <p className="font-semibold text-slate-800">
                  Para efectos del presente Aviso, podrá contactarnos mediante:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <Mail className="w-4 h-4 text-[var(--isco-blue)] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">1. Vía Correo Electrónico:</strong>
                      <span className="text-slate-600 text-xs block mb-1">Email oficial:</span>
                      <a href="mailto:avisoprivacidad@iscobusiness.edu.mx" className="text-[var(--isco-blue)] font-bold hover:underline">
                        avisoprivacidad@iscobusiness.edu.mx
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <MapPin className="w-4 h-4 text-[var(--isco-blue)] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">2. Directamente en el domicilio:</strong>
                      <span className="text-slate-600 text-xs block">
                        Calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México.
                      </span>
                      <span className="block text-[11px] font-semibold text-slate-500 mt-1">
                        Horarios: 10:00 a 18:00 de lunes a viernes.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* ── SECCIÓN 2: Datos personales que serán tratados ── */}
            <article
              id="datos"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-cyan)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-[#0284c7] shrink-0">
                  <FileText className="w-5 h-5 text-[#0284c7]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    2. Datos personales que serán tratados
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Para prestar los servicios relacionados con educativos, educación continua, la acreditación como prestador de servicios de la red conocer, la evaluación y certificación de competencias podremos tratar las siguientes categorías, según resulte necesario para cada proceso:
                </p>

                <div className="space-y-3 pt-1">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Identificación:</strong>
                      <span className="text-slate-600 text-xs">
                        Nombre, firma, fotografía, fecha y lugar de nacimiento, nacionalidad, edad, sexo, CURP y datos contenidos en la identificación oficial.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Contacto:</strong>
                      <span className="text-slate-600 text-xs">
                        Domicilio, teléfono, correo electrónico y medios autorizados para notificaciones.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Académicos, laborales y de competencia:</strong>
                      <span className="text-slate-600 text-xs">
                        Escolaridad, experiencia, ocupación, currículum, certificados, resultados de diagnóstico, instrumentos de evaluación, evidencias de desempeño, producto y conocimiento, juicio de competencia, retroalimentación y dictamen.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Fiscales y de facturación:</strong>
                      <span className="text-slate-600 text-xs">
                        RFC, constancia de situación fiscal, domicilio fiscal y datos necesarios para emitir comprobantes.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Financieros o patrimoniales:</strong>
                      <span className="text-slate-600 text-xs">
                        Información estrictamente necesaria para pagos, devoluciones o comprobación, cuando corresponda.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Imagen, voz y datos tecnológicos:</strong>
                      <span className="text-slate-600 text-xs">
                        Fotografía para el expediente o certificado; imagen o voz en evaluaciones remotas únicamente cuando resulte necesario y se haya informado; dirección IP, registros de acceso y datos de uso de plataformas institucionales.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 font-bold block mb-0.5">Datos derivados de atención:</strong>
                      <span className="text-slate-600 text-xs">
                        Solicitudes ARCO, quejas, aclaraciones, incidencias, comunicaciones y evidencia de entrega de resultados o certificados.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subapartado 2.1 Datos sensibles */}
                <div className="mt-6 p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 text-slate-700 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    <h4 className="font-extrabold text-slate-900 text-sm">
                      2.1 Datos personales sensibles
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Como regla general, no solicitamos datos personales sensibles. Sin embargo, podremos tratar información de salud, discapacidad, ajustes razonables, origen étnico o pertenencia a pueblos y comunidades indígenas cuando sea indispensable para garantizar accesibilidad, seguridad, trato pertinente o condiciones de evaluación, y siempre bajo una finalidad legítima, concreta y proporcional.
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Cuando resulte exigible, solicitaremos su consentimiento expreso y por escrito mediante firma autógrafa, firma electrónica u otro mecanismo de autenticación. Usted podrá negarse a proporcionar datos sensibles que no sean indispensables; le informaremos, en su caso, las consecuencias objetivas de no contar con aquellos que sí resulten necesarios.
                  </p>
                </div>
              </div>
            </article>

            {/* ── SECCIÓN 3: Finalidades del tratamiento ── */}
            <article
              id="finalidades"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-green)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-[#0d9488] shrink-0">
                  <Eye className="w-5 h-5 text-[#0d9488]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    3. Finalidades del tratamiento
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-6">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--isco-green)]" />
                    3.1 Finalidades primarias o necesarias
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {[
                      'Identificar, registrar y orientar a la persona interesada',
                      'Determinar el Estándar de Competencia y la viabilidad del proceso',
                      'Integrar, administrar y resguardar el expediente y portafolio de evidencias',
                      'Planear, ejecutar, documentar y verificar la evaluación',
                      'Emitir y comunicar el juicio de competencia y la retroalimentación',
                      'Presentar el expediente o muestra al grupo de dictamen',
                      'Gestionar ante la ECE y, cuando corresponda, ante el CONOCER, la solicitud, emisión, control y entrega del certificado',
                      'Validar autenticidad, exactitud e identidad',
                      'Atender pagos, facturación, aclaraciones, quejas y obligaciones contractuales',
                      'Cumplir requerimientos de supervisión, auditoría y autoridades competentes',
                      'Proteger la seguridad de usuarios, instalaciones, plataformas y expedientes',
                      'Atender derechos ARCO, revocaciones, limitaciones e incidentes',
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200/70"
                      >
                        <span className="text-xs font-bold text-teal-800 shrink-0 mt-0.5">
                          {idx + 1}.
                        </span>
                        <span className="text-slate-700 leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-4">
                  <h4 className="text-sm font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    3.2 Finalidades secundarias o no necesarias
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                    <li>Enviar información sobre cursos, evaluaciones, certificaciones, eventos o servicios relacionados.</li>
                    <li>Realizar encuestas de satisfacción y estudios de calidad no indispensables para concluir el proceso.</li>
                    <li>Publicar testimonios, imágenes o reconocimientos, únicamente con autorización específica cuando permita identificarle.</li>
                  </ul>

                  {/* Componente interactivo para manifestar negativa */}
                  <SecondaryPurposesManifest />
                </div>
              </div>
            </article>

            {/* ── SECCIÓN 4: Consentimiento ── */}
            <article
              id="consentimiento"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-slate-700 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                  <Scale className="w-5 h-5 text-slate-800" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    4. Consentimiento
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Cuando la legislación permita consentimiento tácito, se entenderá otorgado si, después de ponerse a su disposición este Aviso, usted no manifiesta oposición. Los datos financieros o patrimoniales requerirán consentimiento expreso, salvo que resulte aplicable una excepción legal. Para datos sensibles se obtendrá consentimiento expreso y por escrito, salvo excepción legal debidamente documentada.
                </p>
                <p>
                  La entrega de datos necesarios para ejecutar una relación jurídica, contractual o de servicio no convierte en opcionales las obligaciones indispensables para llevar a cabo y documentar el proceso. En todos los casos aplicaremos los principios de licitud, finalidad, lealtad, calidad, proporcionalidad, información y responsabilidad.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 5: Transferencias de datos personales ── */}
            <article
              id="transferencias"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-gold)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-[#d97706] shrink-0">
                  <Share2 className="w-5 h-5 text-[#d97706]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    5. Transferencias de datos personales
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Sus datos podrán comunicarse únicamente en la medida necesaria a los siguientes destinatarios:
                </p>

                {/* Tabla formal de transferencias */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-2xs">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100/90 text-slate-900 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Destinatario</th>
                        <th className="py-3 px-4">Finalidad</th>
                        <th className="py-3 px-4">¿Requiere consentimiento?</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Entidad de Certificación y Evaluación a la que se encuentre adscrito el CE o EI
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          Integrar, revisar, dictaminar, supervisar y gestionar el proceso de certificación.
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Se determinará conforme a la relación jurídica y al artículo 36 de la Ley.
                        </td>
                      </tr>
                      <tr className="bg-slate-50/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Consejo Nacional de Normalización y Certificación de Competencias Laborales (CONOCER)
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          Registro, control, emisión, verificación o entrega del certificado y supervisión del SNC.
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-semibold">
                          No, cuando sea necesaria para mantener o cumplir la relación jurídica o una obligación aplicable.
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Autoridades administrativas, fiscales o jurisdiccionales competentes
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          Cumplir requerimientos fundados y motivados, obligaciones legales o defender derechos.
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-semibold">
                          No, en los supuestos legales aplicables.
                        </td>
                      </tr>
                      <tr className="bg-slate-50/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Terceros distintos a los anteriores
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          Solo para finalidades expresamente informadas.
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-semibold text-amber-800">
                          Sí, cuando no opere una excepción legal.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="space-y-3 pt-2">
                  <p>
                    Los proveedores que traten datos exclusivamente por cuenta e instrucciones del responsable —por ejemplo, alojamiento, plataforma, correo o almacenamiento— actuarán como personas encargadas y estarán sujetos a obligaciones contractuales de confidencialidad y seguridad; dicha remisión no se considera transferencia en los términos aplicables.
                  </p>
                  <p>
                    Cuando una transferencia requiera su consentimiento, se recabará mediante el mecanismo correspondiente. El responsable comunicará al receptor este Aviso y las finalidades o limitaciones aceptadas por usted.
                  </p>
                </div>
              </div>
            </article>

            {/* ── SECCIÓN 6: Medios para limitar el uso o divulgación ── */}
            <article
              id="limitacion"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-slate-800 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 shrink-0">
                  <Lock className="w-5 h-5 text-slate-800" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    6. Medios para limitar el uso o divulgación
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Usted podrá limitar el uso o divulgación de sus datos personales mediante:
                </p>

                <div className="space-y-3 pt-1">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-slate-700 shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">Vía Electrónica:</strong>
                      <span className="text-slate-600 text-xs">
                        Solicitud dirigida al Departamento o Responsable de Datos Personales al correo{' '}
                        <a href="mailto:ece_arco@iberica.iscobissnes.edu.mx" className="text-[var(--isco-blue)] underline font-bold">
                          ece_arco@iberica.iscobissnes.edu.mx
                        </a>
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-slate-700 shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">Lista Interna de Exclusión:</strong>
                      <span className="text-slate-600 text-xs">
                        Registro en la Lista Interna de Exclusión para no recibir comunicaciones promocionales.
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-slate-700 shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">Desuscripción en Mensajes:</strong>
                      <span className="text-slate-600 text-xs">
                        Configuración o cancelación de suscripciones mediante el enlace incluido en mensajes electrónicos, cuando exista;
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-slate-700 shrink-0 mt-1.5" />
                    <div>
                      <strong className="text-slate-900 block font-bold mb-0.5">3. Escrito Presentado en Sede Oficial:</strong>
                      <span className="text-slate-600 text-xs">
                        Escrito presentado en: calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México. En horarios de 10:00 a 18:00 de lunes a viernes.
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500 pt-1">
                  La solicitud deberá indicar nombre, medio de contacto y el uso o divulgación que desea limitar. Confirmaremos su inscripción o determinación mediante el medio señalado por usted.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 7: Procedimiento para ejercer los derechos ARCO ── */}
            <article
              id="arco"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-violet)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-[#4f46e5] shrink-0">
                  <Shield className="w-5 h-5 text-[#4f46e5]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    7. Procedimiento para ejercer los derechos ARCO
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-6">
                <p>
                  <strong>Derechos ARCO</strong> — Usted o su representante legal podrá solicitar en cualquier momento el acceso, rectificación, cancelación u oposición al tratamiento de sus datos personales. El ejercicio de un derecho no es requisito previo ni impide ejercer otro.
                </p>

                {/* 7.1 ¿En qué consiste cada derecho? */}
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 mb-3">
                    7.1 ¿En qué consiste cada derecho?
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-2xs">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100/90 text-slate-900 font-bold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4 w-32 sm:w-40">Derecho</th>
                          <th className="py-3 px-4">Alcance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        <tr>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Acceso
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            Conocer qué datos personales poseemos y las condiciones y generalidades de su tratamiento.
                          </td>
                        </tr>
                        <tr className="bg-slate-50/50">
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Rectificación
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            Solicitar la corrección o actualización de datos inexactos, incompletos o desactualizados.
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Cancelación
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            Solicitar que los datos dejen de estar en posesión del responsable; puede implicar bloqueo previo y posterior supresión.
                          </td>
                        </tr>
                        <tr className="bg-slate-50/50">
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Oposición
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            Solicitar, por causa legítima, el cese de un tratamiento específico, incluidos determinados tratamientos automatizados en los supuestos legales.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 7.2 ¿Dónde y cómo presentar la solicitud? */}
                <div className="p-5 rounded-2xl bg-indigo-50/40 border border-indigo-100 space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.2 ¿Dónde y cómo presentar la solicitud?
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    La solicitud podrá presentarse por cualquiera de los siguientes medios:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                    <li>
                      <strong>Correo electrónico:</strong>{' '}
                      <a href="mailto:ece_arco@iberica.iscobissnes.edu.mx" className="text-[var(--isco-blue)] font-bold underline">
                        ece_arco@iberica.iscobissnes.edu.mx
                      </a>
                    </li>
                    <li>
                      <strong>Presencialmente:</strong> En calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México. En horarios de 10:00 a 18:00 de lunes a viernes.
                    </li>
                  </ul>
                  <p className="text-xs text-slate-600 pt-1">
                    La solicitud es de formato libre. Si lo prefiere, podrá pedir gratuitamente nuestro formato de Solicitud ARCO. La recepción se confirmará mediante un folio o acuse.
                  </p>
                </div>

                {/* 7.3 Requisitos de la solicitud */}
                <div className="space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.3 Requisitos de la solicitud
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Conforme al artículo 28 de la LFPDPPP, deberá contener y acompañar:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                    <li>Nombre de la persona titular y domicilio o cualquier otro medio para recibir notificaciones</li>
                    <li>Documentos que acrediten su identidad o, en su caso, la identidad y personalidad de su representante legal</li>
                    <li>Descripción clara y precisa de los datos personales respecto de los cuales pretende ejercer el derecho, salvo que se trate del derecho de acceso</li>
                    <li>Descripción del derecho ARCO que desea ejercer o de lo que solicita</li>
                    <li>Cualquier elemento o documento que facilite la localización de los datos</li>
                  </ul>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    Para rectificación deberá indicar las modificaciones solicitadas y aportar la documentación que sustente la petición. En cancelación u oposición conviene precisar la finalidad o tratamiento respecto del cual solicita el cese. Las copias de identificación se utilizarán exclusivamente para verificar identidad y se protegerán conforme a este Aviso.
                  </p>
                </div>

                {/* 7.4 Acreditación de identidad y representación */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.4 Acreditación de identidad y representación
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    La identidad se acreditará mediante identificación oficial vigente u otro medio jurídicamente válido. La representación podrá acreditarse mediante instrumento público, carta poder firmada ante dos testigos, comparecencia personal u otro mecanismo legal aplicable. En solicitudes electrónicas podremos requerir una verificación razonable antes de entregar datos.
                  </p>
                </div>

                {/* 7.5 Prevención y localización */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.5 Prevención y localización
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Si la solicitud no contiene información suficiente para atenderla, el responsable podrá requerir la aclaración o documentación necesaria en los términos y plazos previstos por el Reglamento. La prevención suspenderá el trámite conforme a las disposiciones aplicables. Nuestro personal orientará a la persona solicitante sin imponer requisitos innecesarios.
                  </p>
                </div>

                {/* 7.6 Plazos de respuesta y ejecución */}
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900 mb-3">
                    7.6 Plazos de respuesta y ejecución
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200/90 shadow-2xs">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100/90 text-slate-900 font-bold border-b border-slate-200">
                        <tr>
                          <th className="py-3 px-4 w-1/2">Actuación</th>
                          <th className="py-3 px-4 w-1/2">Plazo máximo</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        <tr>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Comunicar la determinación adoptada
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 font-medium">
                            20 días contados desde la recepción de la solicitud.
                          </td>
                        </tr>
                        <tr className="bg-slate-50/50">
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Hacer efectivo el derecho si resulta procedente
                          </td>
                          <td className="py-3.5 px-4 text-slate-700 font-medium">
                            15 días siguientes a la fecha en que se comunique la respuesta.
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            Ampliación
                          </td>
                          <td className="py-3.5 px-4 text-slate-700">
                            Los plazos anteriores podrán ampliarse una sola vez por un periodo igual, cuando las circunstancias lo justifiquen; se informará la razón.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-2">
                    Los plazos se computarán conforme a la normativa aplicable. La respuesta se comunicará por el mismo medio utilizado para presentar la solicitud, salvo que la persona titular señale válidamente otro.
                  </p>
                </div>

                {/* 7.7 Forma de entrega y gratuidad */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.7 Forma de entrega y gratuidad
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    El acceso se tendrá por cumplido al poner los datos a disposición, entregar copias simples, documentos electrónicos u otro medio indicado en este Aviso. El ejercicio de los derechos ARCO es gratuito; únicamente podrán cobrarse costos de reproducción, copias o envío en los términos legales. Si usted aporta el medio necesario para reproducir la información, la entrega se realizará sin costo.
                  </p>
                </div>

                {/* 7.8 Procedencia, negativa y cancelación */}
                <div className="space-y-3">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    7.8 Procedencia, negativa y cancelación
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    La determinación será fundada y motivada. Cuando un derecho no resulte procedente total o parcialmente por alguna causa legal —por ejemplo, falta de acreditación, inexistencia de datos, afectación a terceros, impedimento legal o cumplimiento previo— se le comunicará el motivo y las pruebas pertinentes.
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    La cancelación puede originar un periodo de bloqueo equivalente al plazo de prescripción de las responsabilidades derivadas de la relación jurídica. Durante el bloqueo los datos no serán utilizados para finalidades ordinarias y, concluido el plazo, se suprimirán. No procederá la cancelación cuando los datos deban conservarse para cumplir un contrato, disposición legal, actuación administrativa o judicial u otra excepción del artículo 25 de la LFPDPPP.
                  </p>
                </div>

                {/* 7.9 Responsable de atender solicitudes y 7.10 Solicitud de protección */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      7.9 Responsable de atender solicitudes
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      El <strong>departamento de jurídico</strong> con domicilio en calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México. En horarios de 10:00 a 18:00 de lunes a viernes, correo electrónico:{' '}
                      <a href="mailto:juridico_ece@iberica.iscobissnes.edu.mx" className="text-[var(--isco-blue)] font-bold underline">
                        juridico_ece@iberica.iscobissnes.edu.mx
                      </a>
                      , teléfono: <strong>55 9768 2758</strong>. Quien dará trámite a las solicitudes, auxiliará a las personas titulares y fomentará la protección de datos dentro de la organización.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <h4 className="text-sm font-extrabold text-slate-900">
                      7.10 Solicitud de protección de derechos ante la autoridad
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Si usted no recibe respuesta, no está conforme con ella o considera vulnerado su derecho, podrá presentar una solicitud de protección de datos personales ante la <strong>Secretaría Anticorrupción y Buen Gobierno</strong>, dentro de los plazos y mediante los canales que dicha autoridad tenga habilitados. Conforme al artículo 40 de la LFPDPPP, cuando exista respuesta, la solicitud de protección deberá presentarse dentro de los quince días siguientes a su comunicación; cuando no exista respuesta, podrá presentarse una vez vencido el plazo del responsable.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* ── SECCIÓN 8: Revocación del consentimiento ── */}
            <article
              id="revocacion"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-blue)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[var(--isco-blue)] shrink-0">
                  <Scale className="w-5 h-5 text-[var(--isco-blue)]" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    8. Revocación del consentimiento
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Usted podrá revocar su consentimiento en cualquier momento, sin efectos retroactivos, mediante una solicitud enviada a{' '}
                  <a href="mailto:ece_arco@iberica.iscobissnes.edu.mx" className="text-[var(--isco-blue)] font-bold underline">
                    ece_arco@iberica.iscobissnes.edu.mx
                  </a>{' '}
                  o presentada en el siguiente domicilio: calle José Ma. Mestre No. 186 piso 1, oficina 1, C.P. 14260, Colonia Miguel Hidalgo 1ra. Sección, Alcaldía Tlalpan, Ciudad de México. En horarios de 10:00 a 18:00 de lunes a viernes. Deberá indicar nombre, medio de respuesta, tratamiento respecto del cual revoca y documentos para acreditar identidad o representación. Aplicaremos, en lo conducente, el procedimiento y plazos ARCO.
                </p>
                <p>
                  La revocación no siempre permitirá concluir de inmediato el tratamiento cuando exista una obligación legal, contractual, fiscal, administrativa o de conservación del expediente. En ese caso se informará el fundamento y, cuando proceda, los datos serán bloqueados.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 9: Uso de tecnologías, plataformas y evaluaciones remotas ── */}
            <article
              id="tecnologias"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-sky-500 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                  <FileText className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    9. Uso de tecnologías, plataformas y evaluaciones remotas
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Cuando se utilicen sitios web, plataformas, videoconferencias o repositorios, podrán generarse registros técnicos necesarios para autenticación, seguridad, continuidad y evidencia del proceso. No grabaremos audio o video de una evaluación por defecto. Si una grabación resulta necesaria, se informará previamente su finalidad, duración de conservación, acceso y mecanismo de oposición cuando proceda.
                </p>
                <p>
                  Podremos utilizar cookies estrictamente necesarias para sesión y seguridad. Las cookies de analítica o publicidad, si se implementan, se describirán en el aviso específico del sitio y se ofrecerán controles acordes con su naturaleza.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 10: Medidas de seguridad y confidencialidad ── */}
            <article
              id="seguridad"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-navy)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900 shrink-0">
                  <ShieldCheck className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    10. Medidas de seguridad y confidencialidad
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Aplicamos medidas administrativas, físicas y técnicas razonables para proteger los datos contra daño, pérdida, alteración, destrucción, uso, acceso o tratamiento no autorizado. Entre otras: control de accesos, cuentas individuales, confidencialidad, capacitación, expedientes restringidos, cifrado o canales seguros, respaldos, bitácoras y eliminación segura.
                </p>
                <p>
                  Las personas que intervienen en cualquier fase del tratamiento están obligadas a guardar confidencialidad, incluso después de terminar su relación con el responsable.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 11: Vulneraciones de seguridad ── */}
            <article
              id="vulneraciones"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-rose-600 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 shrink-0">
                  <AlertTriangle className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    11. Vulneraciones de seguridad
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Si ocurre una vulneración que afecte significativamente sus derechos patrimoniales o morales, se lo informaremos de forma inmediata y sin dilación una vez confirmada y activada la revisión correspondiente. La comunicación indicará, al menos, la naturaleza del incidente, los datos comprometidos, las recomendaciones de protección, las acciones correctivas inmediatas y los medios para obtener más información.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 12: Conservación, bloqueo y supresión ── */}
            <article
              id="conservacion"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-emerald-600 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Clock className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    12. Conservación, bloqueo y supresión
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Conservaremos sus datos únicamente durante el tiempo necesario para cumplir las finalidades informadas y las obligaciones del proceso de evaluación y certificación, supervisión, auditoría, facturación, responsabilidades contractuales y defensa de derechos. Al concluir, se aplicará bloqueo y posterior supresión segura, salvo que una disposición obligue a conservarlos por un plazo mayor.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 13: Cambios al Aviso de Privacidad ── */}
            <article
              id="cambios"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-amber-600 scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
                  <Calendar className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    13. Cambios al Aviso de Privacidad
                  </h3>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
                <p>
                  Podremos modificar este Aviso por cambios legales, operativos, tecnológicos o de servicios. Las modificaciones se comunicarán mediante www.iberica.iscobissnes.edu.mx o correo electrónico a ece_arco@iberica.iscobissnes.edu.mx registrado, avisos en instalaciones o el medio que resulte adecuado. Si el cambio requiere un nuevo consentimiento, este se solicitará antes de aplicar la nueva finalidad.
                </p>
              </div>
            </article>

            {/* ── SECCIÓN 14: Consentimientos específicos ── */}
            <article
              id="consentimientos"
              className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-2xs border-t-4 border-t-[var(--isco-navy)] scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900 shrink-0">
                  <UserCheck className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    14. Consentimientos específicos
                  </h3>
                </div>
              </div>

              <SpecificConsentChecklist />

              <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
                <span>
                  <strong>Última actualización:</strong> 1 de agosto de 2026.
                </span>
              </div>
            </article>

            {/* ── FUENTES JURÍDICAS OFICIALES ── */}
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-2xs space-y-4">
              <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-slate-700" />
                Fuentes jurídicas oficiales
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-slate-400 font-bold">•</span>
                  <span>
                    Ley Federal de Protección de Datos Personales en Posesión de los Particulares, nueva Ley DOF 20-03-2025, última reforma DOF 14-11-2025:{' '}
                    <a
                      href="https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--isco-blue)] underline inline-flex items-center gap-1 font-semibold ml-1 break-all"
                    >
                      <span>https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-slate-400 font-bold">•</span>
                  <span>
                    Reglamento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, DOF 21-12-2011, texto vigente:{' '}
                    <a
                      href="https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LFPDPPP.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--isco-blue)] underline inline-flex items-center gap-1 font-semibold ml-1 break-all"
                    >
                      <span>https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LFPDPPP.pdf</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </span>
                </li>

                <li className="flex items-start gap-2">
                  <span className="text-slate-400 font-bold">•</span>
                  <span>
                    Lineamientos del Aviso de Privacidad, DOF 17-01-2013:{' '}
                    <a
                      href="https://dof.gob.mx/nota_detalle.php?codigo=5284966&fecha=17/01/2013"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--isco-blue)] underline inline-flex items-center gap-1 font-semibold ml-1 break-all"
                    >
                      <span>https://dof.gob.mx/nota_detalle.php?codigo=5284966&fecha=17/01/2013</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            {/* ── NAVEGACIÓN Y ENLACES INSTITUCIONALES ── */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/transparencia"
                className="isco-btn isco-btn-secondary inline-flex items-center gap-2 text-xs"
              >
                <span>← Volver al Portal de Transparencia</span>
              </Link>

              <Link
                href="/contacto"
                className="isco-btn isco-btn-primary inline-flex items-center gap-2 text-xs shadow-md"
              >
                <span>Contacto con Unidad de Enlace</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
