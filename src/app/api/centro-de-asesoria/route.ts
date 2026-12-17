import { crearRegistro } from '@/backend/asesoria/registro';
import { enviarFicha } from '@/backend/asesoria/smtp';

export const runtime = 'nodejs';
export const POST = crearRegistro(enviarFicha);
