import { cn } from '@/lib/utils';

interface Step {
  number: string;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: Step[];
  columns?: 3 | 4 | 5;
  className?: string;
  accentColor?: string;
}

/**
 * Numbered process steps (Estándar Ejecutivo Opción A).
 * Tarjetas limpias con badges mono, acento cromático y tipografía de alto contraste.
 */
export function ProcessSteps({
  steps,
  columns = 4,
  className,
  accentColor = 'border-t-[var(--primary)]',
}: ProcessStepsProps) {
  const colClass =
    columns === 3
      ? 'md:grid-cols-3'
      : columns === 5
        ? 'md:grid-cols-3 lg:grid-cols-5'
        : 'md:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={cn('grid grid-cols-1 gap-5', colClass, className)}>
      {steps.map((step) => (
        <div
          key={step.number}
          className={cn(
            'bg-white rounded-2xl p-6 md:p-7 border border-slate-200/90 border-t-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group',
            accentColor
          )}
        >
          <div>
            <div className="mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-center text-slate-900 font-extrabold text-sm shadow-2xs group-hover:scale-105 transition-transform">
                {step.number}
              </div>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-[var(--primary)] transition-colors">
              {step.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {step.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

