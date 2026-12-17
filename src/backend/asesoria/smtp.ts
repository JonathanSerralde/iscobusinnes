import { createTransport, type SMTPTransportOptions, type SendMailOptions, type SMTPSentMessageInfo } from 'nodemailer';
import { z } from 'zod';
import { CENTRO_ASESORIA } from '@/lib/centro-de-asesoria';
import { DESTINO, type prepararFichaCandidato } from './ficha-candidato';

type Ficha = Awaited<ReturnType<typeof prepararFichaCandidato>>;
type Entregar = (
  opciones: SMTPTransportOptions,
  mensaje: SendMailOptions,
) => Promise<Pick<SMTPSentMessageInfo, 'accepted'>>;

const correo = z.string().max(254).email();
const SERVIDOR_CORREO = 'mail.iscobusiness.edu.mx';
const configuracion = z.object({
  ASESORIA_SMTP_MODE: z.literal('auth').optional(),
  ASESORIA_SMTP_HOST: z.string().max(253).refine((host) =>
    host.split('.').every((parte) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(parte)))
    .default(SERVIDOR_CORREO),
  ASESORIA_SMTP_PORT: z.enum(['465', '587']).default('465'),
  ASESORIA_SMTP_USER: z.string().regex(/^\S+$/).default(DESTINO),
  ASESORIA_SMTP_PASS: z.string().refine((valor) => valor.trim() !== '' && !/[\r\n]/.test(valor)),
  ASESORIA_SMTP_FROM: correo.or(z.literal('')).optional(),
});

function transporte(entorno: Record<string, string | undefined>): {
  remitente: string;
  opciones: SMTPTransportOptions;
} {
  // Exim en el mismo VPS. Nunca recurrir a esta ruta ante fallos del SMTP autenticado.
  if (entorno.ASESORIA_SMTP_MODE === 'local') {
    return {
      remitente: DESTINO,
      opciones: {
        host: '127.0.0.1', port: 25, servername: SERVIDOR_CORREO,
        secure: false, requireTLS: true,
      },
    };
  }
  const config = configuracion.parse(entorno);
  const port = Number(config.ASESORIA_SMTP_PORT);
  return {
    remitente: correo.parse(config.ASESORIA_SMTP_FROM || config.ASESORIA_SMTP_USER),
    opciones: {
      host: config.ASESORIA_SMTP_HOST, port,
      secure: port === 465, requireTLS: port === 587,
      auth: { user: config.ASESORIA_SMTP_USER, pass: config.ASESORIA_SMTP_PASS },
      forceAuth: true,
    },
  };
}

export async function enviarFicha(ficha: Ficha): Promise<void> {
  return entregarFichaSMTP(ficha, process.env, (opciones, mensaje) =>
    createTransport(opciones).sendMail(mensaje));
}

// La inyección del transporte permite probar la entrega sin abrir conexiones.
export async function entregarFichaSMTP(
  ficha: Ficha,
  entorno: Record<string, string | undefined>,
  entregar: Entregar,
): Promise<void> {
  try {
    const { opciones, remitente } = transporte(entorno);
    const [escudo] = ficha.attachments;
    if (ficha.to !== DESTINO || ficha.attachments.length !== 1 || !Buffer.isBuffer(escudo.content)) {
      throw new Error();
    }

    const { accepted } = await entregar({
      ...opciones,
      tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
      dnsTimeout: 5000,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
      disableFileAccess: true,
      disableUrlAccess: true,
    }, {
      from: { name: CENTRO_ASESORIA, address: remitente },
      to: DESTINO,
      subject: ficha.subject,
      ...(ficha.replyTo && { replyTo: correo.parse(ficha.replyTo) }),
      text: ficha.text,
      html: ficha.html,
      attachments: [{
        filename: escudo.filename, contentType: 'image/png', contentDisposition: 'inline',
        cid: escudo.cid, content: escudo.content,
      }],
    });

    if (accepted.includes(DESTINO)) return;
  } catch {
    // Los errores del servidor pueden contener credenciales o datos de la persona.
  }
  throw new Error('No se pudo entregar la solicitud de orientación.');
}
