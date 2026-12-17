import { z } from 'zod';

// Opciones compartidas por el formulario y la ficha de orientación del Centro.
export const SITUACIONES = [
  { value: 'Acabo de terminar la secundaria', hint: 'Ya tengo o estoy por recibir mi certificado' },
  { value: 'Terminé la secundaria hace tiempo', hint: 'Y quiero empezar la prepa' },
  { value: 'Dejé la prepa a medias', hint: 'Cursé materias o semestres en otra escuela' },
  { value: 'Sigo en la secundaria', hint: 'Quiero saber qué sigue' },
];
export const DOCUMENTOS = ['Sí, tengo boletas o certificado parcial', 'No tengo documentos', 'No estoy seguro'] as const;
export const MODALIDADES = ['En persona', 'En línea', 'Cualquiera de las dos'] as const;
export const SEDES = ['Puebla', 'Córdoba', 'Ciudad de México', 'Otra ciudad'] as const;
export const EDADES = ['Tengo 18 o más', 'Tengo menos de 18'] as const;
export const TUTOR = ['Sí, ya sabe', 'Todavía no'] as const;

// La ficha y el servidor comparten el formato internacional de México sin signo +.
export const telefonoSchema = z.string().max(28)
  .transform((valor) => valor.replace(/[ ()-]/g, ''))
  .refine((valor) => /^(?:\+?52)?[2-9]\d{9}$/.test(valor))
  .transform((valor) => '52' + valor.slice(-10));

// Se usa en Reply-To. Rechazar saltos de línea antes de recortar espacios.
export const correoSchema = z.string().regex(/^[^\r\n]*$/).trim().max(254)
  .pipe(z.literal('').or(z.string().email()))
  .optional();
