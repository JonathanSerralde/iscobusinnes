import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import sharp from 'sharp';
import { CENTRO_ASESORIA } from '@/lib/centro-de-asesoria';
import { solicitudAsesoria } from './solicitud';

export const DESTINO = 'asesoria@iscobusiness.edu.mx';
const ESCUDO = 'escudo-iberica@iscobusiness.edu.mx';
const ZONA = 'America/Mexico_City';

// El correo lleva el escudo en línea y a doble resolución, sin descargar imágenes externas.
let escudoCorreo: Buffer | undefined;
async function obtenerEscudo() {
  escudoCorreo ??= await sharp(join(process.cwd(), 'public', 'img', 'escudo-iberica.webp'))
    .resize({ width: 106 })
    .png()
    .toBuffer();
  return escudoCorreo;
}

function escapar(texto: string) {
  return texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function fila([etiqueta, respuesta, enlace]: string[]) {
  const contenido = enlace
    ? `<a href="${escapar(enlace)}" style="color:#071D3B;text-decoration:none">${escapar(respuesta)}</a>`
    : escapar(respuesta);
  return `<tr>
    <th scope="row" align="left" valign="top" width="37%" style="padding:12px 10px 12px 0;border-bottom:1px solid #DFE5EC;color:#526174;font-size:14px;font-weight:600;line-height:21px">${etiqueta}</th>
    <td valign="top" style="padding:12px 0;border-bottom:1px solid #DFE5EC;color:#071D3B;font-size:15px;font-weight:700;line-height:21px;word-wrap:break-word;overflow-wrap:anywhere;word-break:break-word">${contenido}</td>
  </tr>`;
}

/** Prepara el contenido en el servidor. El transporte y el remitente se configuran por separado. */
export async function prepararFichaCandidato(entrada: unknown, fecha = new Date()) {
  const datos = solicitudAsesoria.parse(entrada);
  const folio = 'PA-' + randomUUID().replaceAll('-', '').slice(0, 10).toUpperCase();
  const dia = fecha.toLocaleDateString('es-MX', { timeZone: ZONA, dateStyle: 'medium' });
  const hora = fecha.toLocaleTimeString('es-MX', { timeZone: ZONA, timeStyle: 'short', hour12: false });
  const llamada = datos.canal === 'llamada';
  const telefono = datos.telefono.replace(/^52(\d{2})(\d{4})(\d{4})$/, '+52 $1 $2 $3');
  const enlace = llamada ? 'tel:+' + datos.telefono : 'https://wa.me/' + datos.telefono;
  const accion = llamada ? 'Llamar' : 'Escribir por WhatsApp';
  const mailto = datos.correo ? 'mailto:' + encodeURIComponent(datos.correo).replace('%40', '@') : '';
  const filas = [
    ['Prefiere', llamada ? 'Llamada telefónica' : 'WhatsApp'],
    ['Correo electrónico', datos.correo ?? '', mailto],
    ['Situación escolar', datos.situacion],
    ['Documentos', datos.documentos],
    ['Asesoría', datos.modalidad],
    ['Sede más cercana', datos.sede],
    ['Edad', datos.edad === 'Tengo menos de 18' ? 'Menor de 18 años' : '18 años o más'],
    ['¿Su familia o tutor lo sabe?', datos.tutor],
  ].filter(([, valor]) => valor);

  const subject = `Prepa Abierta Ibérica · Nuevo candidato · ${folio}`;
  const text = [
    CENTRO_ASESORIA,
    `Solicitud de orientación · ${folio} · ${dia}, ${hora} h (CDMX)`,
    '',
    datos.nombre,
    `Teléfono: ${telefono}`,
    `${accion}: ${enlace}`,
    '',
    ...(datos.mensaje ? ['Su pregunta', datos.mensaje, ''] : []),
    ...filas.map(([etiqueta, valor]) => `${etiqueta}: ${valor}`),
    '',
    'Aviso de privacidad aceptado. Uso interno del Centro para dar orientación.',
  ].join('\n');

  const html = `<!doctype html>
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${subject}</title>
  <style>
    @media only screen and (max-width:560px) {
      .margen { padding:10px !important }
      .interior { padding:22px 18px !important }
      .marca { font-size:20px !important; line-height:24px !important }
      .fecha { display:none !important }
      .fecha-movil { display:block !important }
      .movil { display:block !important; width:100% !important; text-align:left !important }
      .boton { padding-top:18px !important }
      .nombre { font-size:26px !important; line-height:31px !important }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#EEF1F5;color:#071D3B;font-family:Nunito,Arial,sans-serif">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all">Nueva solicitud de orientación. Consulta la ficha para responder por el medio elegido.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#EEF1F5">
    <tr><td class="margen" align="center" style="padding:28px 16px">
      <!--[if mso]><table role="presentation" width="640"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#FFFFFF"
        style="max-width:640px;table-layout:fixed;border-radius:20px;border:1px solid #D5DBE0;font-family:Nunito,Arial,sans-serif;color:#071D3B">
        <tr><td class="interior" bgcolor="#071D3B" style="padding:26px 34px;border-radius:19px 19px 0 0;border-bottom:4px solid #FFC83D">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td width="71" valign="middle"><img src="cid:${ESCUDO}" width="53" height="69" alt="Escudo de Ibérica" style="display:block;border:0;font-size:12px;color:#FFFFFF"></td>
              <td valign="middle" class="marca" style="font-size:24px;font-weight:700;line-height:29px;color:#FFFFFF">
                <span style="display:block;font-size:15px;font-weight:700;line-height:22px;color:#FFC83D">Centro de Asesoría</span> Prepa Abierta Ibérica
                <span class="fecha-movil" style="display:none;mso-hide:all;font-size:12px;font-weight:400;line-height:20px;color:#D7DEE8">${dia} · ${hora} h CDMX</span>
              </td>
              <td class="fecha" width="122" align="right" style="color:#D7DEE8;font-size:13px;line-height:20px">
                <strong style="color:#FFFFFF;font-size:14px">${dia}</strong><br>${hora} h · CDMX
              </td>
            </tr>
          </table>
        </td></tr>
        <tr><td class="interior" style="padding:30px 34px 26px">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
            <tr>
              <td class="movil" style="font-size:12px;font-weight:700;color:#075FBA;letter-spacing:1.3px;line-height:21px">NUEVO CANDIDATO</td>
              <td class="movil" align="right" style="font-size:13px;color:#526174;line-height:21px">Folio <strong>${folio}</strong></td>
            </tr>
          </table>
          <h1 class="nombre" style="margin:10px 0 5px;font-size:32px;font-weight:700;line-height:39px;letter-spacing:-0.6px;overflow-wrap:anywhere;word-break:break-word">${escapar(datos.nombre)}</h1>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed">
            <tr>
              <td class="movil" style="font-size:16px;line-height:23px;word-wrap:break-word;overflow-wrap:anywhere;word-break:break-word">
                <a href="${enlace}" style="color:#526174;text-decoration:underline">${telefono}</a>
              </td>
              <td class="movil boton" width="226" align="right">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr><td align="center" bgcolor="#FFC83D" style="border-radius:12px">
                    <a href="${enlace}" style="display:inline-block;border:12px solid #FFC83D;border-width:13px 18px;border-radius:12px;color:#071D3B;font-size:15px;line-height:20px;font-weight:700;text-decoration:none">${accion}&nbsp;&#8594;</a>
                  </td></tr>
                </table>
              </td>
            </tr>
          </table>
          ${datos.mensaje ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;table-layout:fixed">
            <tr><td bgcolor="#F8F7F4" style="padding:17px 20px;border-left:4px solid #C9A33B;border-radius:0 12px 12px 0;color:#071D3B;font-size:17px;line-height:25px;word-wrap:break-word;overflow-wrap:anywhere;word-break:break-word">
              <strong style="display:block;font-size:14px;line-height:21px;margin-bottom:5px;color:#526174">Su pregunta</strong>
              ${escapar(datos.mensaje).replace(/\r?\n/g, '<br>')}
            </td></tr>
          </table>` : ''}
          <h2 style="font-size:19px;line-height:25px;font-weight:700;margin:26px 0 5px">Solicitud de orientación</h2>
          <table width="100%" cellspacing="0" cellpadding="0" border="0" style="table-layout:fixed">${filas.map(fila).join('')}</table>
          <p style="margin:18px 0 0;font-size:13px;line-height:20px;color:#526174"><strong style="color:#071D3B">&#10003;</strong>&nbsp; Aviso de privacidad aceptado</p>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
      <p style="margin:15px 0 0;color:#526174;font-size:12px;line-height:18px">Uso interno del Centro de Asesoría · Prepa Abierta Ibérica</p>
    </td></tr>
  </table>
</body>
</html>`;

  return {
    to: DESTINO,
    folio,
    subject,
    ...(datos.correo && { replyTo: datos.correo }),
    html,
    text,
    attachments: [{ filename: 'escudo-iberica.png', contentType: 'image/png', cid: ESCUDO, content: await obtenerEscudo() }],
  };
}
