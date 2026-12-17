import type { Metadata } from 'next';
import {
  BookOpen,
  Clock,
  Compass,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  HelpCircle,
  Layers,
  ShieldCheck,
  Check,
  UserCheck,
  Briefcase,
  Users,
  HeartHandshake,
  ArrowRight,
  FileText,
  Fingerprint,
  Camera,
  X,
  MessageCircle,
  CalendarDays,
  Lightbulb,
  TrendingUp,
  ClipboardCheck,
  Bell, Video, FolderOpen, HeartPulse, KeyRound,
} from 'lucide-react';
import { PreRegistrationForm } from './pre-registration-form';
import { FaqSection, type FaqItem } from './faq-section';
import { PlanModularMap } from './plan-modular-map';
import { MobileMore, MobileReveal } from './mobile-more';
import { StudyJourney, ReadingProgress, MobileCta } from './study-journey';
import { Nunito } from 'next/font/google';
import { CENTRO_ACTUALIZADO, CENTRO_ASESORIA, CENTRO_NOMBRE, CENTRO_TIPO } from '@/lib/centro-de-asesoria';
import { whatsappInstitucional } from '@/lib/contacto';

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
  weight: 'variable',
});

const SITE_URL = 'https://iscobusiness.edu.mx';
const PAGE_URL = `${SITE_URL}/centro-de-asesoria`;
const PAGE_TITLE = `${CENTRO_ASESORIA} | Plan de la SEP`;
const HERO_TITLE = 'Avanza a tu ritmo, módulo por módulo';
const PAGE_DESCRIPTION =
  'Estudia a tu ritmo los 22 módulos de la Preparatoria Abierta de la SEP. En Ibérica te ayudamos a resolver dudas y a preparar cada examen, en persona o en línea.';
const OG_IMAGE = {
  url: `${SITE_URL}/img/prepa-abierta-iberica-og.jpg`,
  width: 1200,
  height: 630,
  alt: `${CENTRO_ASESORIA}. ${HERO_TITLE}. Asesoría presencial o en línea para los 22 módulos del plan de la SEP.`,
  type: 'image/jpeg',
};

// La revisión de los trámites de la SEP tiene su propia fecha.
const LAST_REVIEWED = '2026-12-08';
const LAST_REVIEWED_LABEL = '8 de diciembre de 2026';
const SEP_SOURCE = 'https://prepaabierta.sep.gob.mx/preparatoria-abierta-cdmx';
const JOURNEY_TITLE = 'Así se ve tu camino, del primer día al certificado';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [CENTRO_ASESORIA, 'Preparatoria Abierta SEP', 'bachillerato modular', 'asesoría presencial y en línea'],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: 'ISCOBusiness',
    title: CENTRO_ASESORIA,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: CENTRO_ASESORIA,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/* ═══════════════════════════════════════════════════════════════
   DATOS DEL CENTRO DE ASESORÍA IBÉRICA
   Preparatoria Abierta · Plan de estudios modular (22 módulos)
   Paleta y tipografía internas: Manual de marca Ibérica v1.1 (ver specs/08)
   ═══════════════════════════════════════════════════════════════ */

// ── CINTA DE NAVEGACIÓN (RIBBON NAV) ──
const ribbonTabs = [
  { href: '#flexibilidad', icon: Compass, title: 'Flexibilidad', sub: 'A tu propio ritmo', color: '#2F6BFF' },
  { href: '#plan-modular', icon: BookOpen, title: 'Plan Modular', sub: '22 módulos SEP', color: '#2F6BFF' },
  { href: '#metodologia', icon: Layers, title: 'Metodología', sub: 'Acompañamiento', color: '#2F6BFF' },
  { href: '#perfiles', icon: Users, title: 'Para quién es', sub: 'Jóvenes y adultos', color: '#2F6BFF' },
  { href: '#tramites', icon: FileCheck, title: 'Trámites SEP', sub: 'Inscripción y exámenes', color: '#2F6BFF' },
  { href: '#registro', icon: GraduationCap, title: 'Pre-registro', sub: 'Solicita orientación', color: '#2F6BFF' },
  { href: '#preguntas', icon: HelpCircle, title: 'Preguntas', sub: 'Dudas frecuentes', color: '#2F6BFF' },
];

// ── 6 ETAPAS METODOLÓGICAS (PROCESS STEPS) ──
const studySteps = [
  {
    number: '01',
    title: 'Platicamos contigo',
    description:
      'Nos cuentas hasta dónde estudiaste y cómo son tus horarios. Con eso te proponemos por dónde empezar.',
  },
  {
    number: '02',
    title: 'Estudias a tu paso',
    description:
      'Estudias con los libros de Preparatoria Abierta, que te regalamos en formato digital, los días y a la hora que tú puedas.',
  },
  {
    number: '03',
    title: 'Resolvemos tus dudas',
    description:
      'Cuando algo no te queda claro, vienes o te conectas. Un asesor te lo explica con calma y con ejemplos de todos los días.',
  },
  {
    number: '04',
    title: 'Practicas',
    description:
      'Haces ejercicios y exámenes de práctica para que el día del examen nada te tome por sorpresa.',
  },
  {
    number: '05',
    title: 'Presentas tu examen',
    description:
      'Cuando te sientes listo, solicitas el examen de tu módulo y lo presentas en un Centro de Servicios de Preparatoria Abierta, en papel o en computadora, en las fechas que marca la SEP.',
  },
  {
    number: '06',
    title: 'Recibes tu certificado',
    description:
      'Cuando acreditas los 22 módulos, pides tu Certificado de Terminación de Estudios. Lo expide la SEP y es válido en todo el país.',
  },
];

// ── PREGUNTAS FRECUENTES ──
// Ordenadas por lo que más pregunta quien acaba de salir de la secundaria.
const centroAnswer =
  'Es un lugar donde te ayudamos a estudiar la Preparatoria Abierta de la SEP, en persona o en línea. Organizamos contigo tu estudio, te explicamos lo que no entiendas de los 22 módulos del plan modular y te orientamos en tus trámites. La inscripción, la acreditación y la certificación son responsabilidad exclusiva de la SEP.';

const faqItems: FaqItem[] = [
  {
    category: 'Para empezar',
    question: '¿Qué es la Preparatoria Abierta?',
    answer:
      'Es un servicio de la Secretaría de Educación Pública (SEP) para estudiar la preparatoria en modalidad no escolarizada, sin clases diarias ni horarios fijos. El plan tiene 22 módulos (21 básicos y 1 de Informática) y presentas un examen por módulo, uno a la vez. No hay examen de admisión ni edad mínima; se pide el certificado de secundaria. Al acreditar los 22 módulos, la SEP expide el Certificado de Terminación de Estudios, con validez oficial en todo el país.',
  },
  {
    category: 'Para empezar',
    question: `¿Qué es el ${CENTRO_ASESORIA}?`,
    answer: centroAnswer,
  },
  {
    category: 'Para empezar',
    question: '¿Desde qué edad puedo estudiar la Preparatoria Abierta?',
    answer:
      'Desde que terminas la secundaria. La Preparatoria Abierta no fija edad mínima ni máxima; lo que pide es tu certificado de secundaria. Si eres menor de edad, te inscribes con la identificación de tu mamá, papá o tutor.',
  },
  {
    category: 'Dinero',
    question: '¿Cuánto cuesta estudiar la Preparatoria Abierta?',
    answer:
      'Son dos pagos distintos. A la SEP le pagas cada examen: en la Ciudad de México son $101.00 (dato consultado en diciembre de 2026; revisa la tarifa vigente en prepaabierta.sep.gob.mx); la inscripción y el certificado no cuestan. Al Centro le pagas la asesoría, que es un servicio particular e independiente de la SEP: te damos el precio por escrito antes de que te comprometas a nada. Los libros digitales te los regalamos.',
  },
  {
    category: 'Dinero',
    question: '¿Tengo que comprar libros?',
    answer:
      'No. En el Centro te regalamos los libros de Preparatoria Abierta en formato digital, para que estudies desde tu celular o tu computadora. Lo único que se paga a la SEP son tus exámenes; la asesoría del Centro se paga aparte.',
  },
  {
    category: 'Cómo se estudia',
    question: '¿Tengo que ir a clases todos los días?',
    answer:
      'No. La Preparatoria Abierta es no escolarizada, pensada para quien trabaja o tiene responsabilidades en casa. Tú decides cuántas horas a la semana estudias con tus libros y guías oficiales, y agendas tu asesoría en el Centro cuando tengas dudas.',
  },
  {
    category: 'Cómo se estudia',
    question: '¿En qué se diferencia de una prepa tradicional?',
    answer:
      'En una prepa escolarizada llevas varias materias al mismo tiempo, por semestres. Aquí estudias y presentas un módulo a la vez. Si uno te cuesta más trabajo, le dedicas más tiempo, pides asesoría y presentas el examen cuando ya te sientes preparado. Un módulo difícil no te hace repetir un semestre ni perder el año.',
  },
  {
    category: 'Cómo se estudia',
    question: '¿En cuánto tiempo puedo terminar?',
    answer:
      'Depende de tu ritmo. Avanzas un módulo a la vez y presentas cada examen cuando te sientes listo, en las fechas que marca la SEP. En tu primera plática armamos contigo un calendario con el tiempo que de verdad tienes.',
  },
  {
    category: 'Para empezar',
    question: '¿Qué documentos necesito para inscribirme?',
    answer:
      'Acta de nacimiento, CURP vigente, certificado de secundaria, identificación oficial vigente (si eres menor de edad, la de tu mamá, papá o tutor) y una fotografía digital reciente. Si dejaste la prepa a medias, se agregan la resolución de equivalencia o revalidación y tu certificado parcial. No hay examen de admisión.',
  },
  {
    category: 'Trámites y certificado',
    question: 'Empecé la prepa en otra escuela y no la terminé. ¿Pierdo mis materias?',
    answer:
      'No necesariamente. Si tienes certificado parcial o boletas oficiales de CCH, ENP, CECyT, CETIS, CBTIS, Colegio de Bachilleres o de una preparatoria incorporada, puedes solicitar la Equivalencia de Estudios ante la Dirección General del Bachillerato, y te ayudamos a preparar la solicitud. Qué materias se reconocen lo decide la autoridad educativa.',
  },
  {
    category: 'Trámites y certificado',
    question: '¿El certificado me sirve para entrar a la universidad?',
    answer:
      'Sí. El Certificado de Terminación de Estudios de Preparatoria Abierta lo expide la SEP, tiene validez oficial en todo el país y con él puedes seguir estudiando el nivel superior. El Centro de Asesoría no emite certificados; nuestro trabajo es ayudarte a llegar preparado a cada examen.',
  },
];

const faqWhatsapp = whatsappInstitucional('Hola, tengo una duda sobre la Preparatoria Abierta.');

// Datos estructurados para buscadores y asistentes (schema.org).
// Solo usa datos que ya están en la página: sin precios, domicilios ni reseñas.
const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      headline: HERO_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-MX',
      dateModified: CENTRO_ACTUALIZADO,
      isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'ISCOBusiness' },
      publisher: { '@type': 'EducationalOrganization', '@id': `${SITE_URL}/#organization`, name: 'ISCOBusiness', url: SITE_URL },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        '@id': `${PAGE_URL}#imagen`,
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        caption: OG_IMAGE.alt,
      },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      mainEntity: { '@id': `${PAGE_URL}#servicio` },
      citation: SEP_SOURCE,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#ca-resumen', '#ca-definicion'] },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: CENTRO_ASESORIA, item: PAGE_URL },
      ],
    },
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#servicio`,
      name: CENTRO_ASESORIA,
      serviceType: 'Asesoría para estudiar la Preparatoria Abierta de la SEP, en persona o en línea',
      description: centroAnswer,
      image: { '@id': `${PAGE_URL}#imagen` },
      url: PAGE_URL,
      provider: { '@type': 'EducationalOrganization', '@id': `${SITE_URL}/#organization`, name: 'ISCOBusiness', url: SITE_URL },
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#pasos`,
      name: JOURNEY_TITLE,
      inLanguage: 'es-MX',
      step: studySteps.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.title,
        text: step.description,
        url: `${PAGE_URL}#metodologia`,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#preguntas`,
      inLanguage: 'es-MX',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

export default function CentroDeAsesoriaPage() {
  return (
    <div className={`ca-theme ${nunito.variable} flex flex-col`}>
      <ReadingProgress />
      <MobileCta />
      {/* ── 1. HERO CENTRO DE ASESORÍA ──────────────────────── */}
      <section className="relative overflow-hidden bg-[#071D3B] flex flex-col justify-center min-h-[min(calc(100vh-64px),900px)] md:min-h-[min(calc(100vh-92px),900px)] lg:min-h-[min(calc(100vh-176px),900px)] py-8 sm:py-12 md:py-14">
        <style>{`
          @keyframes ca-float { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, -12px, 0); } }
          @keyframes ca-float-alt { 0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); } 50% { transform: translate3d(0, 10px, 0) rotate(2deg); } }
          .ca-float { animation: ca-float 6s ease-in-out infinite; }
          .ca-float-slow { animation: ca-float 9s ease-in-out infinite; will-change: transform; }
          .ca-float-alt { animation: ca-float-alt 7s ease-in-out infinite; will-change: transform; }
          .ca-float-card { animation: ca-float 4.5s ease-in-out -1.5s infinite; will-change: transform; }
          /* ── Celular: menos aire, letra un poco menor y tarjetas que se deslizan de lado ── */
          @media (max-width: 639px) {
            .ca-theme .section-padding { padding-block: 44px; }
            .ca-theme h2:not(.sr-only) { font-size: 1.625rem; line-height: 1.15; }
            .ca-theme p.text-base { font-size: 0.9375rem; }
            .ca-swipe {
              display: flex !important;
              overflow-x: auto;
              scroll-snap-type: x mandatory;
              scroll-padding-inline: 24px;
              margin-inline: -24px;
              padding-inline: 24px;
              padding-bottom: 10px;
              scrollbar-width: none;
              -webkit-overflow-scrolling: touch;
            }
            .ca-swipe::-webkit-scrollbar { display: none; }
            .ca-swipe > * { flex: 0 0 84%; scroll-snap-align: start; }
            .ca-clamp .ca-swipe, .ca-theme .rounded-3xl .ca-swipe { margin-inline: -20px; padding-inline: 20px; scroll-padding-inline: 20px; }
            .ca-theme h3.text-2xl { font-size: 1.3125rem; }
            .ca-clamp {
              max-height: var(--ca-clamp);
              overflow: hidden;
              -webkit-mask-image: linear-gradient(#000 72%, transparent);
              mask-image: linear-gradient(#000 72%, transparent);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .ca-float, .ca-float-slow, .ca-float-alt, .ca-float-card { animation: none; }
          }
        `}</style>
        <div aria-hidden="true" className="ca-float-slow absolute -top-36 -left-28 w-44 h-44 lg:-top-60 lg:-left-40 lg:w-72 lg:h-72 rounded-full bg-[#2F6BFF]" />
        <div aria-hidden="true" className="ca-float-alt hidden lg:block absolute -bottom-24 right-[38%] w-44 h-44 rounded-full bg-[#FFC83D]" />
        <div className="shell relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="mb-5 sm:mb-6 flex items-center gap-3 sm:gap-4">
                <img
                  src="/img/escudo-iberica.webp"
                  width={853}
                  height={1111}
                  alt="Escudo de Ibérica"
                  className="h-auto w-11 shrink-0 sm:w-14"
                />
                <p className="font-extrabold leading-tight">
                  <span className="block text-sm sm:text-lg text-[#FFC83D]">{CENTRO_TIPO}</span>{' '}
                  <span className="block text-xl sm:text-2xl text-white">{CENTRO_NOMBRE}</span>
                </p>
              </div>
              <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-extrabold !text-white tracking-tight leading-[1.08] text-balance mb-3 sm:mb-5">
                {HERO_TITLE}
              </h1>
              <p id="ca-resumen" className="text-base md:text-lg text-[#D7DEE8] leading-relaxed max-w-xl mb-5 sm:mb-7">
                Te ayudamos a resolver dudas y a preparar cada examen, en persona o en línea.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-5 mb-5 sm:mb-8">
                <a
                  href="#registro"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC83D] px-6 py-3.5 sm:py-4 text-base font-extrabold text-[#071D3B] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                >
                  <span>Quiero empezar mi prepa</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <p className="text-sm text-[#D7DEE8] leading-snug">
                  Pide orientación por WhatsApp
                  <br className="hidden sm:block" /> o por llamada.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 sm:gap-2.5">
                {['Sin examen de admisión', 'Sin horarios fijos','Certificado expedido por la SEP'].map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-bold text-white"
                  >
                    <Check className="w-4 h-4 text-[#FFC83D]" strokeWidth={3.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 relative">
              <div aria-hidden="true" className="ca-float-alt absolute -top-4 -right-4 w-2/3 h-2/3 rounded-[2rem] bg-[#FFC83D]" />
              <div aria-hidden="true" className="ca-float-slow absolute -bottom-4 -left-4 w-1/3 h-1/3 rounded-[2rem] bg-[#2F6BFF]" />
              <img
                src="/img/fcs-educacion-prepa.webp"
                srcSet="/img/fcs-educacion-prepa-640.webp 640w, /img/fcs-educacion-prepa.webp 1376w"
                sizes="(min-width: 1024px) 480px, 92vw"
                alt="Estudiantes y asesores conversan alrededor de una mesa con computadoras y cuadernos"
                width={1376}
                height={768}
                fetchPriority="high"
                className="ca-float relative w-full aspect-[16/9] sm:aspect-[16/11] lg:aspect-[4/5] xl:aspect-[5/5] object-cover object-[62%_40%] rounded-[2rem]"
              />
              <div className="ca-float-card absolute -bottom-5 right-4 sm:right-6 rounded-2xl bg-white px-4 py-3 shadow-xl hidden sm:flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#2F6BFF] text-white flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <p className="text-sm font-extrabold text-[#071D3B] leading-tight">
                  22 módulos
                  <span className="block text-xs font-semibold text-[#526174]">uno a la vez</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CINTA DE NAVEGACIÓN DIRECTA EJECUTIVA E INSTITUCIONAL (RIBBON NAV) ── */}
      <section className="hidden lg:block bg-white/95 backdrop-blur-md border-y border-slate-200/90 shadow-xs sticky top-[68px] lg:top-[72px] z-30 overflow-x-auto no-scrollbar">
        <div className="shell">
          <div className="min-w-[940px] xl:min-w-0 grid grid-cols-7 text-center divide-x divide-slate-100">
            {ribbonTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <a
                  key={tab.href}
                  href={tab.href}
                  className="relative py-4 px-2 transition-all duration-200 hover:bg-[#F8F7F4] flex flex-col items-center justify-center gap-1 group"
                >
                  <div
                    className="absolute top-0 inset-x-0 h-[3.5px] transition-all duration-300 group-hover:h-[6px]"
                    style={{ backgroundColor: tab.color }}
                  />
                  <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-slate-900 transition-colors">
                    <div className="w-6 h-6 rounded-md bg-[#EEF1F5] text-[#071D3B] flex items-center justify-center ring-1 ring-[#d5dbe0] group-hover:bg-[#071D3B] group-hover:text-white group-hover:ring-[#071D3B] transition-all shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span>{tab.title}</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                    {tab.sub}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2B. SECCIÓN: DE LA SECUNDARIA A LA PREPA ─────────── */}
      <section id="secundaria" className="relative overflow-hidden bg-[#FFC83D] text-[#071D3B] py-10 sm:py-14 md:py-20 scroll-mt-28">
        <div aria-hidden="true" className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-white/40" />
        <div aria-hidden="true" className="absolute -bottom-28 -left-16 w-64 h-64 rounded-full bg-[#2F6BFF]" />
        <div className="shell relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#071D3B] tracking-tight leading-[1.02] text-balance mb-5">
                ¿Ya saliste de la secundaria? Sigue directo con tu prepa.
              </h2>
              <p className="text-base md:text-xl font-semibold text-[#071D3B] leading-relaxed max-w-xl mb-5 sm:mb-7">
                Con tu certificado de secundaria en la mano ya puedes inscribirte a la Preparatoria Abierta de la SEP. No haces examen de admisión ni esperas a que abra una convocatoria.
              </p>
              <ul className="flex flex-wrap gap-2 sm:gap-2.5 mb-6 sm:mb-8">
                {['Sin examen de admisión', 'Te inscribes cualquier día hábil', 'Sin edad mínima'].map((t, i) => (
                  <li
                    key={t}
                    className={`${i === 0 ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-extrabold text-[#071D3B]`}
                  >
                    <Check className="w-4 h-4 text-[#19C39C]" strokeWidth={3.5} />
                    {t}
                  </li>
                ))}
              </ul>
              <a href="#registro" className="btn-primary inline-flex items-center gap-2 group">
                <span>Quiero empezar mi prepa</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-sm font-semibold text-[#071D3B] leading-relaxed max-w-lg mt-5">
                ¿Aún no cumples 18? Te inscribes con la identificación de tu mamá, papá o tutor.
              </p>
            </div>

            {/* Ilustración: del certificado de secundaria a la prepa */}
            <div className="lg:col-span-5">
              <div className="relative max-w-[290px] sm:max-w-sm mx-auto lg:ml-auto lg:mr-0 pb-2 sm:pb-4">
                <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl -rotate-3 transition-transform duration-300 hover:rotate-0">
                  <div className="flex items-center justify-between mb-2 sm:mb-4">
                    <span className="text-xs font-extrabold text-[#526174]">Paso cumplido</span>
                    <span className="w-9 h-9 rounded-full bg-[#19C39C] flex items-center justify-center">
                      <Check className="w-5 h-5 text-[#071D3B]" strokeWidth={3.5} />
                    </span>
                  </div>
                  <p className="text-lg sm:text-2xl font-extrabold text-[#071D3B] leading-tight">Certificado de secundaria</p>
                  <div aria-hidden="true" className="hidden sm:block mt-4 space-y-2">
                    <div className="h-2 rounded-full bg-[#EEF1F5]" />
                    <div className="h-2 w-2/3 rounded-full bg-[#EEF1F5]" />
                  </div>
                </div>

                <svg aria-hidden="true" viewBox="0 0 60 70" className="w-9 h-10 sm:w-12 sm:h-14 mx-auto -my-1 relative z-10">
                  <path d="M30 4 C 8 22, 52 34, 30 56" fill="none" stroke="#071D3B" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 12" />
                  <path d="M18 50 L30 64 L44 52" fill="none" stroke="#071D3B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>

                <div className="bg-[#071D3B] rounded-3xl p-4 sm:p-6 shadow-xl rotate-2 transition-transform duration-300 hover:rotate-0">
                  <span className="text-xs font-extrabold text-[#FFC83D]">Lo que sigue</span>
                  <p className="text-lg sm:text-2xl font-extrabold text-white leading-tight mt-1 sm:mt-2">Tu Preparatoria Abierta</p>
                  <p className="hidden sm:block text-sm font-semibold text-slate-200 mt-2">22 módulos, uno a la vez y a tu ritmo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SECCIÓN: ALTERNATIVA FLEXIBLE (FOTOGRAFÍA + TRES RAZONES) ── */}
      <section id="flexibilidad" className="section-padding bg-white border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Fotografía */}
            <div className="lg:col-span-5 relative">
              <div aria-hidden="true" className="absolute -bottom-4 -left-4 w-2/3 h-2/3 rounded-[2rem] bg-[#2F6BFF]" />
              <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute -top-5 -right-2 w-16 h-16 sm:-top-7 sm:-right-3 sm:w-24 sm:h-24 z-10">
                <circle cx="60" cy="60" r="52" fill="#FFC83D" />
                <path d="M30 66 q10 -18 20 0 t20 0 t20 0" fill="none" stroke="#071D3B" strokeWidth="7" strokeLinecap="round" />
              </svg>
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] bg-[#EEF1F5]">
                <img
                  src="/img/ruta-prepa-abierta.webp"
                  srcSet="/img/ruta-prepa-abierta-480.webp 480w, /img/ruta-prepa-abierta.webp 896w"
                  sizes="(min-width: 1024px) 420px, 92vw"
                  alt="Una joven estudia con cuaderno y libros en una mesa de biblioteca"
                  width={896}
                  height={1200}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-[60%_35%]"
                />
              </div>
              <p className="absolute bottom-3 right-3 left-3 sm:bottom-5 sm:right-5 sm:left-auto sm:max-w-[260px] bg-white rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-[13px] sm:text-sm font-bold text-[#071D3B] shadow-lg leading-snug">
                Estudias donde puedas: en casa, en el camión o en tu descanso.
              </p>
            </div>

            {/* Mensaje y razones */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-5">
                La prepa se adapta a tu vida, no al revés
              </h2>
              <p id="ca-definicion" className="text-base md:text-lg font-bold text-[#071D3B] leading-relaxed max-w-xl mb-4">
                La Preparatoria Abierta es un servicio de la SEP para estudiar la preparatoria sin clases diarias ni horarios fijos. Son 22 módulos y presentas un examen por módulo, uno a la vez.
              </p>
              <p className="hidden sm:block text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Si trabajas, cuidas a alguien o simplemente aprendes mejor a tu paso, la Preparatoria Abierta está hecha para ti. En el Centro de Asesoría Ibérica te explicamos lo que no entiendas y te ayudamos a no soltar el ritmo.
              </p>

              <ul className="space-y-2.5 sm:space-y-3">
                {[
                  {
                    icon: Clock,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Sin horario fijo ni clases diarias',
                    text: 'Tú decides qué días y a qué hora estudias cada semana.',
                  },
                  {
                    icon: Layers,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Un módulo a la vez',
                    text: 'Presentas el examen cuando te sientes listo. No pierdes un semestre por una materia.',
                  },
                  {
                    icon: ShieldCheck,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Certificado de la SEP',
                    text: 'Al acreditar los 22 módulos, la SEP te expide tu certificado, válido en todo el país.',
                  },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <li
                      key={r.title}
                      className={`${r.title === 'Un módulo a la vez' ? 'hidden sm:flex' : 'flex'} items-start gap-3 sm:gap-4 rounded-2xl bg-[#F8F7F4] p-3.5 sm:p-5`}
                    >
                      <span className={`w-10 h-10 rounded-xl sm:w-12 sm:h-12 sm:rounded-2xl flex items-center justify-center shrink-0 ${r.tone}`}>
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2} />
                      </span>
                      <span>
                        <strong className="block text-base sm:text-lg font-extrabold text-slate-900 leading-snug">{r.title}</strong>
                        <span className="block text-sm text-slate-600 leading-relaxed mt-0.5">{r.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SECCIÓN: INDICADORES CLAVE (PATRÓN 4 DATA STRIP) ── */}
      <section id="indicadores" className="py-10 sm:py-14 md:py-20 bg-[#071D3B] text-white scroll-mt-28">
        <div className="shell">
          <h2 className="sr-only">La Preparatoria Abierta en cifras</h2>
          <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {[
              { n: '22', color: '#FFC83D', label: 'módulos en total', note: '21 básicos y 1 de Informática' },
              { n: '1', color: '#6F9BFF', label: 'módulo a la vez', note: 'En el orden y al ritmo que elijas' },
              { n: '0', color: '#FFC83D', label: 'exámenes de admisión', note: 'Te inscribes cualquier día hábil del año' },
              { n: '2', color: '#6F9BFF', label: 'pagos, y te decimos cuáles', note: 'Tus exámenes a la SEP y tu asesoría al Centro' },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight leading-none mb-2 sm:mb-3 tabular-nums"
                  style={{ color: s.color }}
                >
                  {s.n}
                </div>
                <strong className="text-base md:text-lg font-extrabold text-white block leading-snug">
                  {s.label}
                </strong>
                <div className="text-[13px] sm:text-sm text-slate-300 mt-1 leading-snug">{s.note}</div>
              </div>
            ))}
          </div>


          {/* Libros digitales de regalo */}
          <div id="libros" className="relative overflow-hidden sm:mt-12 rounded-3xl bg-[#FFC83D] text-[#071D3B] p-5 sm:p-6 md:p-8 lg:p-10 scroll-mt-28">
            <div aria-hidden="true" className="absolute -bottom-16 -right-10 w-56 h-56 rounded-full bg-white/40" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-3 sm:gap-6 md:gap-10">
              <svg aria-hidden="true" viewBox="0 0 160 130" className="w-20 sm:w-32 md:w-40 shrink-0">
                <rect x="14" y="26" width="92" height="92" rx="12" fill="#2F6BFF" transform="rotate(-8 60 72)" />
                <rect x="34" y="18" width="92" height="96" rx="12" fill="#071D3B" />
                <rect x="46" y="32" width="68" height="52" rx="6" fill="#FFFFFF" />
                <path d="M56 46h48M56 58h48M56 70h30" stroke="#071D3B" strokeWidth="5" strokeLinecap="round" />
                <circle cx="80" cy="99" r="5" fill="#FFC83D" />
                <circle cx="132" cy="24" r="20" fill="#FFFFFF" />
                <text x="132" y="31" textAnchor="middle" fontSize="20" fontWeight="800" fill="#071D3B">$0</text>
              </svg>
              <div className="flex-1">
                <p className="text-2xl md:text-4xl font-extrabold tracking-tight leading-[1.05] text-balance mb-3">
                  Tus libros van por nuestra cuenta.
                </p>
                <p className="text-base md:text-lg font-semibold leading-relaxed max-w-2xl">
                  Te regalamos los libros de Preparatoria Abierta en formato digital, para que estudies desde tu celular o tu computadora. No tienes que comprar ninguno.
                </p>
              </div>
              <a
                href="#registro"
                className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-[#071D3B] px-6 py-4 text-base font-extrabold text-white shrink-0 transition-transform duration-200 hover:-translate-y-0.5 group"
              >
                <span>Quiero empezar mi prepa</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. SECCIÓN: PLAN DE ESTUDIOS MODULAR (22 MÓDULOS) ── */}
      <section id="plan-modular" className="section-padding bg-[#F8F7F4] scroll-mt-28 border-b border-slate-200/80">
        <div className="shell">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
              Los 22 módulos, de un vistazo
            </h2>
            <p className="hidden sm:block text-sm md:text-base text-slate-600 leading-relaxed">
              El plan se recorre en cinco niveles. Cada módulo combina uno o varios campos disciplinares, y el último, Informática, te prepara para el trabajo. Presentas uno a la vez. Toca un campo para ver en qué módulos aparece.
            </p>
          </div>

          <div className="mb-10">
            <MobileMore height={560} label="Ver los 22 módulos">
              <PlanModularMap />
            </MobileMore>
          </div>

          {/* Banner de Consulta Curricular */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/90 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-[#071D3B] uppercase tracking-wider block mb-1">
                Plan de estudios
              </span>
              <h3 className="text-base md:text-lg font-extrabold text-slate-900 mb-1">
                ¿Quieres saber qué temas se ven en cada módulo?
              </h3>
              <p className="text-sm text-slate-600">
                Cuéntanos tu caso y un asesor te explica el plan, módulo por módulo.
              </p>
            </div>
            <a href="#registro" className="btn-primary shrink-0 text-sm">
              Quiero orientación
            </a>
          </div>
        </div>
      </section>

      {/* ── 6. SECCIÓN: METODOLOGÍA DE APRENDIZAJE ─────────────── */}
      <section id="metodologia" className="section-padding bg-[#071D3B] scroll-mt-28">
        <div className="shell">
          <div className="max-w-3xl mb-12 lg:mb-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1] text-balance mb-4">
              Así se ve tu camino, del primer día al certificado
            </h2>
            <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Estudias por tu cuenta y, en cada paso, tienes a un asesor que te explica y te ayuda a organizarte.
            </p>
          </div>

          <StudyJourney steps={studySteps} />

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl bg-white/10 border border-white/15 p-6 md:p-8">
            <p className="text-xl md:text-2xl font-extrabold text-white leading-tight flex-1">
              El primer paso es platicar. ¿Lo damos hoy?
            </p>
            <a href="#registro" className="isco-btn-gold isco-btn inline-flex items-center justify-center gap-2 shrink-0">
              <span>Quiero orientación</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 6B. SECCIÓN: PLATAFORMA (GOOGLE CLASSROOM) ───────── */}
      <section id="plataforma" className="section-padding bg-white border-b border-slate-200/80 scroll-mt-28 overflow-hidden">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-14 items-start">
            {/* Ilustración: la clase en el celular */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-5">
                Tu salón de clases cabe en tu celular
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mb-0">
                Si estudias en línea, tomas tu asesoría en Google Classroom, la aplicación de clases de Google que quizá ya usaste en la secundaria. Usamos Google for Education y entras desde tu celular o tu computadora. Ahí está todo lo de tu módulo.
              </p>

              <div className="relative flex justify-center mt-0 mb-0 sm:mt-10 sm:mb-10">
              <div aria-hidden="true" className="absolute top-6 left-1/2 -translate-x-1/2 w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-[#FFC83D]" />
              <div aria-hidden="true" className="absolute bottom-2 left-[12%] w-24 h-24 rounded-3xl bg-[#2F6BFF] rotate-12" />
              <div aria-hidden="true" className="absolute top-2 right-[10%] w-16 h-16 rounded-full bg-[#071D3B]" />

              <div
                role="img"
                aria-label="Ilustración de un celular con la clase del Centro: libros, ejercicios y mensajes del asesor"
                className="relative w-[250px] sm:w-[270px] scale-[0.78] -my-10 sm:my-0 sm:scale-100 rounded-[2.5rem] bg-[#071D3B] p-3 shadow-2xl rotate-[-4deg] transition-transform duration-500 hover:rotate-0"
              >
                <div aria-hidden="true" className="rounded-[2rem] bg-[#F8F7F4] overflow-hidden">
                  <div className="bg-[#2F6BFF] px-4 pt-6 pb-5">
                    <div className="w-12 h-1.5 rounded-full bg-white/50 mx-auto mb-5" />
                    <p className="text-[11px] font-bold text-white/90">Mi prepa abierta</p>
                    <p className="text-xl font-extrabold text-white leading-tight">Módulo 1</p>
                  </div>
                  <div className="p-3 space-y-2.5">
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <span className="w-9 h-9 rounded-xl bg-[#2F6BFF] flex items-center justify-center shrink-0">
                        <BookOpen className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-xs font-extrabold text-[#071D3B] leading-tight">Libro digital del módulo</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <span className="w-9 h-9 rounded-xl bg-[#2F6BFF] flex items-center justify-center shrink-0">
                        <ClipboardCheck className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-xs font-extrabold text-[#071D3B] leading-tight">Examen de práctica</span>
                    </div>
                    <div className="rounded-2xl bg-[#071D3B] p-3">
                      <p className="text-[10px] font-bold text-[#FFC83D] mb-1">Tu asesor</p>
                      <p className="text-xs font-semibold text-white leading-snug">Ya revisé tu ejercicio. ¡Vas muy bien!</p>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <span className="w-9 h-9 rounded-xl bg-[#FFC83D] flex items-center justify-center shrink-0">
                        <Bell className="w-4 h-4 text-[#071D3B]" />
                      </span>
                      <span className="text-xs font-extrabold text-[#071D3B] leading-tight">Aviso: fechas de examen</span>
                    </div>
                  </div>
                </div>
              </div>
              </div>

              <ul aria-label="Plataformas que usamos" className="flex flex-wrap justify-center lg:justify-start gap-3">
                <li className="inline-flex items-center gap-3 rounded-2xl bg-white border border-[#d5dbe0] px-3 py-2 sm:px-4 sm:py-3 shadow-[0_3px_0_0_rgba(7,29,59,0.08)]">
                  <img src="/img/logos/google-classroom.svg" alt="" width={32} height={32} className="w-6 h-6 sm:w-8 sm:h-8" loading="lazy" />
                  <span className="text-sm sm:text-base font-bold text-[#3c4043] leading-none">Google Classroom</span>
                </li>
                <li className="inline-flex items-center gap-2 rounded-2xl bg-white border border-[#d5dbe0] px-3 py-2 sm:px-4 sm:py-3 shadow-[0_3px_0_0_rgba(7,29,59,0.08)]">
                  <img src="/img/logos/google.svg" alt="Google" width={74} height={24} className="h-5 sm:h-6 w-auto" loading="lazy" />
                  <span className="text-sm sm:text-base font-semibold text-[#5f6368] leading-none translate-y-[1px]">for Education</span>
                </li>
              </ul>
            </div>

            {/* Mensaje */}
            <div className="lg:col-span-7">

              <ul className="ca-swipe grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  {
                    icon: BookOpen,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Tus libros digitales',
                    text: 'Los abres ahí mismo. No compras ninguno.',
                  },
                  {
                    icon: MessageCircle,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Tus dudas, por escrito',
                    text: 'Le escribes a tu asesor y te contesta en tu clase.',
                  },
                  {
                    icon: ClipboardCheck,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Ejercicios y exámenes de práctica',
                    text: 'Los resuelves cuando tengas un rato libre.',
                  },
                  {
                    icon: Bell,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Avisos y fechas',
                    text: 'Te enteras a tiempo de lo que sigue.',
                  },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <li key={r.title} className="flex items-start gap-4 rounded-2xl bg-[#F8F7F4] p-4">
                      <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${r.tone}`}>
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </span>
                      <span>
                        <strong className="block text-base font-extrabold text-slate-900 leading-snug">{r.title}</strong>
                        <span className="block text-sm text-slate-600 leading-snug mt-0.5">{r.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="rounded-3xl bg-[#071D3B] p-5 sm:p-6 mb-4">
                <div className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-[#FFC83D] text-[#071D3B] flex items-center justify-center shrink-0">
                    <KeyRound className="w-6 h-6" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-white leading-snug">La cuenta te la damos nosotros</h3>
                    <p className="text-sm text-white/80 leading-relaxed mt-1.5">
                      Al empezar recibes una cuenta de Google for Education del Centro y la usas mientras estudias con nosotros. Con ella entras a tu clase, así que no necesitas tu correo personal para estudiar.
                    </p>
                  </div>
                </div>

                <p className="text-sm font-extrabold text-[#FFC83D] mt-5 mb-3">Con esa misma cuenta también tienes</p>
                <ul className="ca-swipe grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { icon: Video, name: 'Google Meet', use: 'Asesorías por videollamada.' },
                    { icon: FolderOpen, name: 'Google Drive', use: 'Tus archivos guardados en un solo lugar.' },
                    { icon: FileText, name: 'Documentos de Google', use: 'Para escribir y entregar tus ejercicios.' },
                    { icon: CalendarDays, name: 'Google Calendar', use: 'Tus asesorías y fechas de examen.' },
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <li key={t.name} className="flex items-center gap-3 rounded-2xl bg-white/10 px-3.5 py-3">
                        <span className="w-9 h-9 rounded-xl bg-white text-[#071D3B] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </span>
                        <span>
                          <strong className="block text-sm font-extrabold text-white leading-tight">{t.name}</strong>
                          <span className="block text-xs text-white/75 leading-snug mt-0.5">{t.use}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="rounded-2xl border-2 border-dashed border-[#c5ccd4] px-4 py-3.5 text-sm font-semibold text-[#071D3B] leading-relaxed mb-7">
                Solo necesitas internet y un celular o una computadora. ¿Nunca has usado Classroom? En tu primera asesoría te enseñamos.
              </p>

              <a href="#registro" className="btn-primary inline-flex items-center justify-center gap-2 group">
                <span>Quiero orientación</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-xs text-slate-500 leading-relaxed mt-6">
                Google Classroom, Google for Education, Meet, Drive, Documentos y Calendar son marcas de Google LLC. El Centro de Asesoría Ibérica las usa como plataforma de estudio; no son un servicio de la SEP.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SECCIÓN: ACOMPAÑAMIENTO HUMANO E INSTITUCIONAL ─── */}
      <section id="acompanamiento" className="section-padding bg-[#F8F7F4] border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-5">
                Aquí tienes a quien preguntarle
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8">
                Estudiar por tu cuenta se pone difícil cuando te atoras en una duda y no tienes a quién preguntarle. Para eso está el Centro de Asesoría: te escuchamos, te explicamos con paciencia y celebramos contigo cada módulo que acreditas.
              </p>
              <div className="relative lg:flex-1 lg:min-h-[280px]">
                <div aria-hidden="true" className="absolute -top-3 -right-3 w-1/2 h-1/2 rounded-[2rem] bg-[#FFC83D]" />
                <img
                  src="/img/cta-conversacion.webp"
                  srcSet="/img/cta-conversacion-640.webp 640w, /img/cta-conversacion.webp 1376w"
                  sizes="(min-width: 1024px) 520px, 92vw"
                  alt="Dos personas conversan frente a una computadora y un cuaderno de notas"
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="relative w-full aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0 lg:h-full object-cover rounded-[2rem]"
                />
              </div>
              <a href="#registro" className="btn-primary w-full mt-6 inline-flex items-center justify-center gap-2 group">
                <span>Quiero orientación</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="ca-swipe lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: MessageCircle,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Orientación sin tecnicismos',
                  desc: 'Te explicamos en palabras sencillas cómo funciona cada módulo, los calendarios y cómo vas avanzando.',
                },
                {
                  icon: CalendarDays,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Plan de estudio a tu medida',
                  desc: 'Armamos contigo un calendario realista, que respete tus turnos de trabajo, tus descansos y el tiempo con tu familia.',
                },
                {
                  icon: Lightbulb,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Asesores que explican con calma',
                  desc: 'Los temas difíciles se explican las veces que haga falta, con ejemplos de la vida diaria.',
                },
                {
                  icon: TrendingUp,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Alguien pendiente de tu avance',
                  desc: 'Cada cierto tiempo revisamos contigo cómo vas, para que no pierdas el ritmo entre un módulo y otro.',
                },
                {
                  icon: ClipboardCheck,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Exámenes de práctica',
                  desc: 'Practicas con preguntas en el formato del examen para llegar tranquilo el día que lo presentas.',
                },
                {
                  icon: FileCheck,
                  color: '#2F6BFF',
                  on: 'text-white',
                  title: 'Ayuda con tus trámites',
                  desc: 'Te decimos qué documentos reunir y cómo hacer cada trámite ante la SEP, paso a paso.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden bg-white rounded-3xl p-5 sm:p-6 shadow-[0_6px_0_0_rgba(7,29,59,0.08)] border border-slate-200/90 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_10px_0_0_rgba(7,29,59,0.10)]"
                  >
                    <span
                      className={`relative w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:-rotate-6 ${item.on}`}
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon className="w-6 h-6" strokeWidth={2} />
                    </span>
                    <h3 className="relative text-lg font-extrabold text-[#071D3B] leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="relative text-sm text-[#526174] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. SECCIÓN: ¿PARA QUIÉN ES EL CENTRO DE ASESORÍA? ─── */}
      <section id="perfiles" className="section-padding bg-white border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="max-w-3xl mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-4">
              ¿Te suena alguna de estas?
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              Cada quien llega con una historia distinta. Aquí nadie te juzga por la tuya: vemos desde dónde partes y armamos el plan contigo.
            </p>
          </div>

          <div className="ca-swipe grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: GraduationCap,
                title: 'Acabo de salir de la secundaria',
                desc: 'Puedes empezar la prepa de inmediato, sin examen de admisión y sin esperar una convocatoria.',
                tone: 'bg-[#2459E6]',
                titleTone: 'text-white',
                descTone: 'text-white',
                plate: 'bg-white text-[#2F6BFF]',
              },
              {
                icon: Briefcase,
                title: 'Trabajo y mi horario cambia',
                desc: 'Estudias en tus ratos libres y agendas tu asesoría en el horario que acuerdes con tu asesor.',
                tone: 'bg-[#FFC83D]',
                titleTone: 'text-[#071D3B]',
                descTone: 'text-[#071D3B]',
                plate: 'bg-[#071D3B] text-white',
              },
              {
                icon: Layers,
                title: 'Dejé la prepa a medias',
                desc: 'Lo que ya cursaste puede contar. Te orientamos para solicitar la Equivalencia de Estudios.',
                tone: 'bg-[#071D3B]',
                titleTone: 'text-white',
                descTone: 'text-white',
                plate: 'bg-[#FFC83D] text-[#071D3B]',
              },
              {
                icon: UserCheck,
                title: 'Tengo hijos o cuido a alguien',
                desc: 'Avanzas sin horarios fijos: un módulo a la vez, al paso que tu casa te permita.',
                tone: 'bg-white border border-[#d5dbe0]',
                titleTone: 'text-[#071D3B]',
                descTone: 'text-[#071D3B]',
                plate: 'bg-[#071D3B] text-white',
              },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className={`rounded-3xl p-6 md:p-7 flex flex-col min-h-[260px] transition-transform duration-200 hover:-translate-y-1.5 hover:rotate-[-1deg] ${p.tone}`}>
                  <span className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-auto ${p.plate}`}>
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </span>
                  <h3 className={`text-xl md:text-2xl font-extrabold tracking-tight leading-tight mt-8 mb-2 ${p.titleTone}`}>
                    {p.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${p.descTone}`}>{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a href="#registro" className="btn-primary inline-flex items-center justify-center gap-2 group">
              <span>Quiero orientación</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <span className="text-sm font-semibold text-slate-600">¿Tu caso es otro? También te orientamos.</span>
          </div>
        </div>
      </section>

      {/* ── 9. SECCIÓN: QUÉ HACE LA SEP Y QUÉ HACE EL CENTRO ──── */}
      <section id="tramites" className="section-padding bg-[#F8F7F4] border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="max-w-3xl mb-7 sm:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
              Qué hace la SEP y qué hacemos nosotros
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              La Preparatoria Abierta es un servicio de la Secretaría de Educación Pública: ella te inscribe, aplica los exámenes y entrega el certificado. Nosotros te ayudamos a estudiar y a que tus trámites lleguen completos.
            </p>
          </div>

          <div className="ca-swipe grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {[
              {
                key: 'sep',
                card: 'bg-[#071D3B]',
                tag: 'La autoridad',
                tagTone: 'bg-white/15 text-white',
                title: 'Lo que hace la SEP',
                titleTone: 'text-white',
                itemTone: 'bg-white/10',
                strongTone: 'text-white',
                noteTone: 'text-slate-200',
                items: [
                  { icon: FileCheck, tile: 'bg-[#FFC83D] text-[#071D3B]', title: 'Te inscribe', note: 'Gratis, cualquier día hábil del año y sin examen de admisión.' },
                  { icon: BookOpen, tile: 'bg-[#2F6BFF] text-white', title: 'Aplica tus exámenes', note: 'Impresos o por computadora, en sus Centros de Servicios de Preparatoria Abierta.' },
                  { icon: Layers, tile: 'bg-[#2F6BFF] text-white', title: 'Registra tus calificaciones', note: 'Y lleva tu historial académico.' },
                  { icon: ShieldCheck, tile: 'bg-[#6F9BFF] text-[#071D3B]', title: 'Expide tu certificado', note: 'El de Terminación de Estudios, con validez oficial en todo el país.' },
                ],
              },
              {
                key: 'centro',
                card: 'bg-white border border-slate-200/90',
                tag: 'Tu apoyo',
                tagTone: 'bg-[#FFC83D] text-[#071D3B]',
                title: 'Lo que hacemos nosotros',
                titleTone: 'text-[#071D3B]',
                itemTone: 'bg-[#F8F7F4]',
                strongTone: 'text-[#071D3B]',
                noteTone: 'text-[#526174]',
                items: [
                  { icon: HeartHandshake, tile: 'bg-[#2F6BFF] text-white', title: 'Te asesoramos en cada módulo', note: 'En persona o en línea, por Google Classroom.' },
                  { icon: BookOpen, tile: 'bg-[#2F6BFF] text-white', title: 'Te regalamos tus libros digitales', note: 'No compras ninguno, y te enseñamos a aprovecharlos.' },
                  { icon: Compass, tile: 'bg-[#2F6BFF] text-white', title: 'Armamos tu plan de estudio', note: 'Y revisamos contigo cómo vas.' },
                  { icon: FileCheck, tile: 'bg-[#2F6BFF] text-white', title: 'Te orientamos en tus trámites', note: 'Tus documentos originales siempre se quedan contigo.' },
                ],
              },
            ].map((c) => (
              <div key={c.key} className={`rounded-3xl p-5 sm:p-6 md:p-8 shadow-xs ${c.card}`}>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold mb-3 ${c.tagTone}`}>{c.tag}</span>
                <h3 className={`text-2xl md:text-3xl font-extrabold tracking-tight leading-tight mb-5 ${c.titleTone}`}>{c.title}</h3>
                <ul className="space-y-2.5">
                  {c.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.title} className={`flex items-center gap-4 rounded-2xl p-3.5 ${c.itemTone}`}>
                        <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.tile}`}>
                          <Icon className="w-5 h-5" strokeWidth={2} />
                        </span>
                        <span>
                          <strong className={`block text-base font-extrabold leading-snug ${c.strongTone}`}>{item.title}</strong>
                          <span className={`block text-sm leading-snug mt-0.5 ${c.noteTone}`}>{item.note}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Documentos de inscripción */}
            <div id="ca-documentos" className="ca-clamp [--ca-clamp:300px] lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200/90 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight">
                  ¿Qué documentos necesito para inscribirme?
                </h3>
                <span className="rounded-full bg-[#FFC83D] px-3 py-1 text-xs font-extrabold text-[#071D3B]">
                  Sin examen de admisión
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Es lo que pide la SEP para inscribirte en la Ciudad de México. En otros estados puede cambiar algún requisito y te confirmamos los de tu sede. Si te falta alguno, te decimos cómo conseguirlo.
              </p>

              <ul className="ca-swipe grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    icon: GraduationCap,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Certificado de secundaria',
                    note: 'Es el que te abre la puerta a la prepa.',
                    wide: true,
                  },
                  {
                    icon: FileText,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Acta de nacimiento',
                    note: '',
                  },
                  {
                    icon: Fingerprint,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'CURP',
                    note: 'Que esté vigente.',
                  },
                  {
                    icon: UserCheck,
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Identificación oficial vigente',
                    note: '¿Aún no cumples 18? Sirve la de tu mamá, papá o tutor.',
                  },
                  {
                    icon: Camera,
                    tone: 'bg-[#FFC83D] text-[#071D3B]',
                    title: 'Fotografía digital',
                    note: 'Reciente, a color y con fondo claro.',
                  },
                ].map((d) => {
                  const Icon = d.icon;
                  return (
                    <li
                      key={d.title}
                      className={`flex items-center gap-4 rounded-2xl bg-[#F8F7F4] p-4 ${d.wide ? 'sm:col-span-2' : ''}`}
                    >
                      <span className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${d.tone}`}>
                        <Icon className="w-6 h-6" strokeWidth={2} />
                      </span>
                      <span>
                        <strong className="block text-base font-extrabold text-slate-900 leading-snug">{d.title}</strong>
                        {d.note && <span className="block text-sm text-slate-600 leading-snug mt-0.5">{d.note}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 rounded-2xl border-2 border-dashed border-[#c5ccd4] p-4 sm:p-5">
                <p className="text-sm font-extrabold text-[#071D3B] mb-1">¿Dejaste la prepa a medias en otra escuela?</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Entonces agrega dos más: la resolución de equivalencia o revalidación y tu certificado parcial.
                </p>
              </div>
            </div>
            <MobileReveal target="ca-documentos" label="Ver los documentos" className="-mt-3" />

            {/* Costos: separados por a quién se le paga */}
            <div id="ca-costos" className="ca-clamp [--ca-clamp:300px] lg:col-span-5 bg-[#EEF1F5] rounded-3xl p-5 sm:p-6 md:p-8 border border-[#d5dbe0]">
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight mb-2">¿Cuánto cuesta la Preparatoria Abierta?</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Son dos pagos distintos y no se mezclan: uno es de la SEP y el otro es del Centro.
              </p>

              {/* Pago 1: SEP */}
              <div className="rounded-2xl bg-white border border-[#d5dbe0] p-4 sm:p-5 mb-3">
                <p className="flex items-center gap-2.5 text-base font-extrabold text-[#071D3B] mb-3">
                  <span className="w-7 h-7 rounded-lg bg-[#071D3B] text-white text-sm flex items-center justify-center shrink-0">1</span>
                  Lo que le pagas a la SEP
                </p>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#EEF1F5] pb-2.5">
                    <dt className="text-slate-600">Inscripción</dt>
                    <dd className="font-extrabold text-[#071D3B]">Gratuita</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#EEF1F5] pb-2.5">
                    <dt className="text-slate-600">Cada examen (tarifa en CDMX)</dt>
                    <dd className="font-extrabold text-[#071D3B] tabular-nums whitespace-nowrap">$101.00</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-slate-600">Certificado de terminación</dt>
                    <dd className="font-extrabold text-[#071D3B]">Gratuito</dd>
                  </div>
                </dl>
                <p className="text-xs text-slate-500 leading-relaxed mt-3">
                  Son 22 módulos y cada examen se paga por separado. Con la tarifa de la Ciudad de México, los 22 exámenes suman $2,222.00. En otros estados la tarifa puede cambiar y te confirmamos la de tu sede.
                </p>
              </div>

              {/* Pago 2: Centro */}
              <div className="rounded-2xl bg-[#FFC83D] p-4 sm:p-5">
                <p className="flex items-center gap-2.5 text-base font-extrabold text-[#071D3B] mb-3">
                  <span className="w-7 h-7 rounded-lg bg-[#071D3B] text-white text-sm flex items-center justify-center shrink-0">2</span>
                  Lo que le pagas al Centro
                </p>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#071D3B]/15 pb-2.5">
                    <dt className="text-[#071D3B]">Asesoría académica</dt>
                    <dd className="font-extrabold text-[#071D3B] text-right">Tiene costo</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#071D3B]">Libros digitales</dt>
                    <dd className="font-extrabold text-[#071D3B] text-right">Te los regalamos</dd>
                  </div>
                </dl>
                <p className="text-xs font-semibold text-[#071D3B] leading-relaxed mt-3">
                  Te damos el precio de la asesoría por escrito antes de que te comprometas a nada. Es un servicio particular del Centro, independiente de la SEP.
                </p>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed mt-5">
                Tarifas de la SEP consultadas en diciembre de 2026. Verifica las vigentes en{' '}
                <a
                  href="https://prepaabierta.sep.gob.mx/preparatoria-abierta-cdmx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#071D3B] underline underline-offset-2"
                >
                  prepaabierta.sep.gob.mx
                </a>
                .
              </p>
            </div>
            <MobileReveal target="ca-costos" label="Ver cuánto cuesta" className="-mt-3" />
          </div>

          {/* Un extra: seguro facultativo del IMSS */}
          <div id="seguro-imss" className="ca-clamp [--ca-clamp:250px] relative mt-8 rounded-3xl bg-[#DCE7FF] p-5 sm:p-8 overflow-hidden scroll-mt-28">
            <div aria-hidden="true" className="absolute -top-16 -right-12 w-44 h-44 rounded-full bg-[#071D3B]/10" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#071D3B] text-white text-xs font-extrabold px-3.5 py-1.5 mb-4">
                  Un extra por ser estudiante
                </span>
                <div className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-white text-[#071D3B] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-6 h-6" strokeWidth={2} />
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071D3B] tracking-tight leading-tight text-balance">
                    Puedes pedir el seguro médico del IMSS
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#071D3B] leading-relaxed mt-4">
                  Como estudiante activo de Preparatoria Abierta puedes solicitar tu incorporación al seguro facultativo del IMSS. El trámite es tuyo y lo resuelven la SEP y el IMSS. Nosotros te explicamos cómo pedirlo.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ol className="ca-swipe grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { n: '1', title: 'Saca tu Número de Seguridad Social', text: 'Se tramita en la página del IMSS con tu CURP.' },
                    { n: '2', title: 'Ten tu matrícula a la mano', text: 'Y tu credencial de Preparatoria Abierta o una identificación oficial vigente.' },
                    { n: '3', title: 'Pide tu registro a la SEP', text: 'Por correo, con tu nombre completo, matrícula, CURP y Número de Seguridad Social.' },
                  ].map((p) => (
                    <li key={p.n} className="rounded-2xl bg-white p-4">
                      <span className="w-8 h-8 rounded-lg bg-[#071D3B] text-white text-sm font-extrabold flex items-center justify-center mb-3">{p.n}</span>
                      <strong className="block text-sm font-extrabold text-[#071D3B] leading-snug">{p.title}</strong>
                      <span className="block text-xs text-[#526174] leading-relaxed mt-1">{p.text}</span>
                    </li>
                  ))}
                </ol>
                <p className="text-xs font-semibold text-[#071D3B] leading-relaxed mt-4">
                  Estos son los requisitos que publica la SEP para estudiantes de la Ciudad de México. Si te inscribes en otro estado, pregunta en tu oficina de Preparatoria Abierta cómo se pide ahí. El IMSS decide si procede en tu caso.{' '}
                  <a
                    href="https://prepaabierta.sep.gob.mx/Beneficios-para-estudiantes-de-Preparatoria-Abierta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-extrabold underline underline-offset-2"
                  >
                    Ver requisitos en el sitio de la SEP
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
          <MobileReveal target="seguro-imss" label="Ver cómo pedir el seguro" className="mt-3" />

          <p className="mt-6 sm:mt-8 text-sm font-bold text-[#071D3B] bg-white border border-slate-200/90 border-l-4 border-l-[#C9A33B] rounded-xl px-5 py-4">
            La inscripción, la acreditación y la certificación son responsabilidad exclusiva de la Secretaría de Educación Pública (SEP).
          </p>
          <p className="mt-3 text-xs text-[#526174] leading-relaxed">
            Información revisada el <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED_LABEL}</time> por el Centro de Asesoría Ibérica, con base en lo que publica la SEP en{' '}
            <a href={SEP_SOURCE} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 text-[#071D3B]">
              prepaabierta.sep.gob.mx
            </a>
            .
          </p>
        </div>
      </section>

      {/* ── 10. SECCIÓN: ESTUDIOS PREVIOS (EQUIVALENCIA) ──────── */}
      <section id="equivalencias" className="section-padding bg-white border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-4">
                ¿Dejaste la prepa a medias? Lo que ya cursaste puede contar.
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mb-5">
                Si cursaste semestres en alguna de estas escuelas, quizá no tengas que empezar desde cero.
              </p>

              <ul className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                {['CCH', 'ENP', 'CECyT', 'CETIS', 'CBTIS', 'Colegio de Bachilleres', 'Otra pública o incorporada'].map((escuela) => (
                  <li
                    key={escuela}
                    className="rounded-full bg-[#EEF1F5] px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-extrabold text-[#071D3B]"
                  >
                    {escuela}
                  </li>
                ))}
              </ul>

              <ol className="ca-swipe grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                {[
                  {
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Reúnes tus papeles',
                    note: 'Tu certificado parcial o tus boletas oficiales.',
                  },
                  {
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Pides la equivalencia',
                    note: 'Ante la Dirección General del Bachillerato.',
                  },
                  {
                    tone: 'bg-[#2F6BFF] text-white',
                    title: 'Te inscribes',
                    note: 'A la Preparatoria Abierta, ya con tu resolución.',
                  },
                ].map((paso, idx) => (
                  <li key={paso.title} className="rounded-2xl bg-[#F8F7F4] p-5">
                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-extrabold mb-4 ${paso.tone}`}>
                      {idx + 1}
                    </span>
                    <strong className="block text-base font-extrabold text-slate-900 leading-snug">{paso.title}</strong>
                    <span className="block text-sm text-slate-600 leading-snug mt-1">{paso.note}</span>
                  </li>
                ))}
              </ol>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a href="#registro" className="btn-primary inline-flex items-center justify-center gap-2 group">
                  <span>Quiero orientación</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <span className="text-sm font-semibold text-slate-600">Te ayudamos a preparar la solicitud.</span>
              </div>
            </div>

            {/* Te hablamos claro */}
            <div id="ca-claro" className="ca-clamp [--ca-clamp:330px] lg:col-span-5 bg-[#071D3B] rounded-3xl p-5 sm:p-6 md:p-8 shadow-md">
              <span className="inline-block rounded-full bg-[#FFC83D] px-3 py-1 text-xs font-extrabold text-[#071D3B] mb-3">
                Te hablamos claro
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-6">
                Lo que sí hacemos y lo que nadie puede prometerte
              </h3>

              <p className="text-sm font-extrabold text-[#19C39C] mb-2.5">Lo que sí hacemos</p>
              <ul className="space-y-2.5 mb-6">
                {[
                  'Te ayudamos a armar bien tu expediente, para que presentes completo todo lo que ya acreditaste.',
                  'Te acompañamos durante todo tu avance, módulo por módulo.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5">
                    <span className="w-7 h-7 rounded-lg bg-[#19C39C] flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-[#071D3B]" strokeWidth={3.5} />
                    </span>
                    <span className="text-sm font-semibold text-white leading-snug pt-0.5">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-extrabold text-[#FF8E6B] mb-2.5">Lo que nadie puede prometerte</p>
              <ul className="space-y-2.5">
                {[
                  'Una revalidación automática. Solo la autoridad educativa decide qué estudios reconoce.',
                  'Que vas a acreditar. Eso lo decide tu examen.',
                  'Documentos oficiales del Centro. Los expide únicamente la SEP.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl bg-white/10 p-3.5">
                    <span className="w-7 h-7 rounded-lg bg-[#FF6B3D] flex items-center justify-center shrink-0">
                      <X className="w-4 h-4 text-[#071D3B]" strokeWidth={3.5} />
                    </span>
                    <span className="text-sm font-semibold text-white leading-snug pt-0.5">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <MobileReveal target="ca-claro" label="Ver lo que nadie puede prometerte" className="-mt-6" />
          </div>
        </div>
      </section>

      {/* ── 11. SECCIÓN: FORMULARIO DE REGISTRO DE ASESORÍA ──── */}
      <section id="registro" className="section-padding bg-[#F8F7F4] border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-44">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance mb-4">
                Cuéntanos de ti y te orientamos
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed lg:mb-8">
                Son tres pasos y te toma menos de un minuto. Casi todo se contesta con un toque.
              </p>
              <ol className="hidden lg:block space-y-4">
                {[
                  { color: '#2F6BFF', on: 'text-white', text: 'Nos dices en qué punto estás y cómo te queda mejor la asesoría.' },
                  { color: '#FFC83D', on: 'text-[#071D3B]', text: 'Eliges si prefieres que te escribamos por WhatsApp o te llamemos.' },
                  { color: '#2F6BFF', on: 'text-white', text: 'Un asesor del Centro se comunica contigo y revisan tu caso juntos.' },
                ].map((item, idx) => (
                  <li key={item.text} className="flex items-start gap-4">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-base font-extrabold shrink-0 ${item.on}`}
                      style={{ backgroundColor: item.color }}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm md:text-base font-semibold text-[#071D3B] leading-relaxed pt-1">{item.text}</span>
                  </li>
                ))}
              </ol>
              <p className="hidden lg:block text-sm text-slate-600 leading-relaxed mt-8">
                Pedir orientación no te compromete a nada ni genera ningún pago.
              </p>
            </div>

            <div className="lg:col-span-7">
              <PreRegistrationForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. SECCIÓN: PREGUNTAS FRECUENTES (FAQ) ─────────── */}
      <section id="preguntas" className="section-padding bg-white border-b border-slate-200/80 scroll-mt-28">
        <div className="shell">
          <FaqSection items={faqItems} whatsappUrl={faqWhatsapp} />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, '\\u003c') }}
        />
      </section>

      {/* ── 13. CIERRE: LLAMADO FINAL ────────────────────────── */}
      <section id="empieza" className="bg-[#F8F7F4] py-12 md:py-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-[#071D3B]">
            <div aria-hidden="true" className="absolute -top-28 -left-24 w-56 h-56 rounded-full bg-[#2F6BFF]" />
            <div aria-hidden="true" className="hidden lg:block absolute -bottom-28 left-[52%] w-48 h-48 rounded-full bg-[#FFC83D]" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 xl:p-16">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.02] text-balance mb-5">
                  Empieza o retoma tu prepa hoy.
                </h2>
                <p className="text-base md:text-xl font-semibold text-slate-200 leading-relaxed max-w-xl mb-7">
                  No importa si acabas de salir de la secundaria o si dejaste de estudiar hace años. Aquí avanzas un módulo a la vez y siempre tienes a quién preguntarle.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <a
                    href="#registro"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC83D] px-6 py-3.5 sm:py-4 text-base font-extrabold text-[#071D3B] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                  >
                    <span>Quiero orientación</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={whatsappInstitucional('Hola, quiero orientación para estudiar la Preparatoria Abierta.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 px-6 py-4 text-base font-extrabold text-white transition-colors duration-200 hover:bg-white hover:text-[#071D3B] hover:border-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Escribir por WhatsApp</span>
                  </a>
                </div>

                <ul className="hidden sm:flex flex-wrap gap-x-6 gap-y-2.5">
                  {['Sin examen de admisión', 'Sin horarios fijos', 'Certificado de la SEP'].map((t) => (
                    <li key={t} className="inline-flex items-center gap-2 text-sm font-bold text-white">
                      <span className="w-5 h-5 rounded-full bg-[#19C39C] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#071D3B]" strokeWidth={4} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-0 p-4 pt-0 lg:p-5 lg:pl-0">
                <img
                  src="/img/cta-conversacion.webp"
                  srcSet="/img/cta-conversacion-640.webp 640w, /img/cta-conversacion.webp 1376w"
                  sizes="(min-width: 1024px) 520px, 92vw"
                  alt="Dos personas conversan sonrientes frente a una computadora y un cuaderno de notas"
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="absolute inset-4 top-0 lg:inset-5 lg:left-0 w-[calc(100%-2rem)] lg:w-[calc(100%-1.25rem)] h-[calc(100%-1rem)] lg:h-[calc(100%-2.5rem)] object-cover object-[45%_30%] rounded-[1.5rem] md:rounded-[2rem]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
