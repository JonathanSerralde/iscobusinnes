import { z } from 'zod';
import {
  DOCUMENTOS, EDADES, MODALIDADES, SEDES, SITUACIONES, TUTOR, correoSchema, telefonoSchema,
} from '@/lib/pre-registro';

export const solicitudAsesoria = z.object({
  situacion: z.string().refine((valor) => SITUACIONES.some((opcion) => opcion.value === valor)),
  documentos: z.enum(DOCUMENTOS).or(z.literal('')),
  modalidad: z.enum(MODALIDADES),
  sede: z.enum(SEDES).or(z.literal('')),
  edad: z.enum(EDADES),
  tutor: z.enum(TUTOR).or(z.literal('')),
  nombre: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  canal: z.enum(['whatsapp', 'llamada']),
  telefono: telefonoSchema,
  correo: correoSchema,
  mensaje: z.string().trim().max(300),
  privacidad: z.literal(true),
}).strict()
  .refine((d) => d.situacion !== 'Dejé la prepa a medias' || d.documentos, { path: ['documentos'] })
  .refine((d) => d.modalidad === 'En línea' || d.sede, { path: ['sede'] })
  // Al retroceder y cambiar una respuesta, hay datos que dejan de aplicar.
  .transform((d) => ({
    ...d,
    documentos: d.situacion === 'Dejé la prepa a medias' ? d.documentos : '',
    sede: d.modalidad === 'En línea' ? '' : d.sede,
    tutor: d.edad === 'Tengo menos de 18' ? d.tutor : '',
  }));
