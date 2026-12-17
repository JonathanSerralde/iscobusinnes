import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { createTransport } from 'nodemailer';
import { prepararFichaCandidato } from '../../src/backend/asesoria/ficha-candidato';
import { entregarFichaSMTP } from '../../src/backend/asesoria/smtp';
import { CENTRO_ASESORIA } from '../../src/frontend/lib/centro-de-asesoria';

const destino = 'asesoria@iscobusiness.edu.mx';
const entorno = { ASESORIA_SMTP_PASS: randomUUID() };
const ficha = {
  to: destino, folio: 'PA-0123456789', subject: 'Orientación', replyTo: 'ana@example.org',
  text: 'Solicitud de prueba', html: '<p>Solicitud de prueba</p>',
  attachments: [{
    filename: 'escudo-iberica.png', contentType: 'image/png', cid: 'escudo-iberica@iscobusiness.edu.mx',
    content: Buffer.from('89504e470d0a1a0a', 'hex'),
  }],
};

test('Nodemailer genera un mensaje completo con escudo y folio sin conectar a la red', async () => {
  const datos = await prepararFichaCandidato({
    situacion: 'Acabo de terminar la secundaria', documentos: '', modalidad: 'En línea', sede: '',
    edad: 'Tengo 18 o más', tutor: '', privacidad: true, canal: 'llamada', telefono: '5550000000',
    nombre: 'Mariana', correo: 'mariana@example.com', mensaje: '¿Cómo empiezo?',
  });
  const local = createTransport({ streamTransport: true, buffer: true });
  let contenido = '';
  await entregarFichaSMTP(datos, entorno, async (_, mensaje) => {
    const info = await local.sendMail(mensaje);
    contenido = info.message.toString();
    return { accepted: info.envelope.to };
  });
  assert.ok(contenido.includes('To: ' + destino));
  assert.ok(contenido.includes('Reply-To: mariana@example.com'));
  assert.ok(contenido.includes(datos.folio));
  assert.ok(contenido.includes('Content-ID: <' + datos.attachments[0].cid + '>'));
  assert.match(contenido, /Content-Type: image\/png/i);
  assert.match(contenido, /Content-Type: text\/html/i);
  assert.match(contenido, /Content-Type: text\/plain/i);
  assert.ok(!contenido.includes(entorno.ASESORIA_SMTP_PASS));
});

test('Exim local requiere STARTTLS y mantiene fijos el servidor, remitente y destinatario', async () => {
  const local = { ASESORIA_SMTP_MODE: 'local' };
  for (const config of [local, {
    ...local, ...entorno, ASESORIA_SMTP_HOST: 'example.org', ASESORIA_SMTP_PORT: '465',
    ASESORIA_SMTP_FROM: 'otro@example.org',
  }]) {
    await entregarFichaSMTP(ficha, config, async (opciones, mensaje) => {
      assert.equal(opciones.host, '127.0.0.1');
      assert.equal(opciones.port, 25);
      assert.equal(opciones.servername, 'mail.iscobusiness.edu.mx');
      assert.equal(opciones.secure, false);
      assert.equal(opciones.requireTLS, true);
      assert.equal(opciones.tls?.rejectUnauthorized, true);
      assert.equal(opciones.auth, undefined);
      assert.deepEqual(mensaje.from, { name: CENTRO_ASESORIA, address: destino });
      assert.equal(mensaje.to, destino);
      assert.equal(mensaje.replyTo, ficha.replyTo);
      return { accepted: [destino] };
    });
  }
  let intentos = 0;
  await assert.rejects(entregarFichaSMTP({ ...ficha, to: 'otro@example.org' }, local, async () => {
    intentos++;
    return { accepted: [destino] };
  }));
  assert.equal(intentos, 0);
});

test('el transporte predeterminado usa autenticación, TLS implícito y destino fijo', async () => {
  const entrada = { ...ficha, bcc: 'otro@example.org' };
  await entregarFichaSMTP(entrada, entorno, async (opciones, mensaje) => {
    assert.equal(opciones.host, 'mail.iscobusiness.edu.mx');
    assert.equal(opciones.port, 465);
    assert.equal(opciones.secure, true);
    assert.equal(opciones.tls?.rejectUnauthorized, true);
    assert.deepEqual(opciones.auth, { user: destino, pass: entorno.ASESORIA_SMTP_PASS });
    assert.equal(opciones.disableFileAccess, true);
    assert.equal(opciones.disableUrlAccess, true);
    assert.equal(mensaje.to, destino);
    assert.deepEqual(mensaje.from, { name: CENTRO_ASESORIA, address: destino });
    assert.equal(mensaje.replyTo, ficha.replyTo);
    assert.equal(mensaje.bcc, undefined);
    assert.ok(!('folio' in mensaje));
    assert.deepEqual(mensaje.attachments, [{ ...ficha.attachments[0], contentDisposition: 'inline' }]);
    return { accepted: [destino] };
  });
});

test('587 exige STARTTLS, admite remitente propio y omite Reply-To si falta el correo', async () => {
  const ajustes = {
    ...entorno, ASESORIA_SMTP_HOST: 'smtp.example.org', ASESORIA_SMTP_PORT: '587',
    ASESORIA_SMTP_USER: 'cuenta', ASESORIA_SMTP_FROM: 'orientacion@example.org',
  };
  await entregarFichaSMTP({ ...ficha, replyTo: undefined }, ajustes, async (opciones, mensaje) => {
    assert.equal(opciones.host, ajustes.ASESORIA_SMTP_HOST);
    assert.equal(opciones.port, 587);
    assert.equal(opciones.secure, false);
    assert.equal(opciones.requireTLS, true);
    assert.deepEqual(mensaje.from, { name: CENTRO_ASESORIA, address: ajustes.ASESORIA_SMTP_FROM });
    assert.equal(mensaje.replyTo, undefined);
    return { accepted: [destino] };
  });
});

test('una clave ausente, datos inválidos o un destinatario alterado impiden la conexión', async () => {
  let intentos = 0;
  const entregar = async () => { intentos++; return { accepted: [destino] }; };
  for (const config of [
    {}, { ASESORIA_SMTP_PASS: ' ' }, { ...entorno, ASESORIA_SMTP_PORT: '25' },
    { ...entorno, ASESORIA_SMTP_MODE: 'otro' },
    { ...entorno, ASESORIA_SMTP_HOST: 'https://example.org' },
    { ...entorno, ASESORIA_SMTP_USER: 'sin-correo' },
    { ...entorno, ASESORIA_SMTP_FROM: 'ana@example.org\r\nBcc: otro@example.org' },
  ]) {
    await assert.rejects(entregarFichaSMTP(ficha, config, entregar));
  }
  await assert.rejects(entregarFichaSMTP({ ...ficha, to: 'otro@example.org' }, entorno, entregar));
  await assert.rejects(entregarFichaSMTP({ ...ficha, attachments: [] }, entorno, entregar));
  assert.equal(intentos, 0);
});

test('un rechazo o error SMTP produce el mismo mensaje sin datos del transporte', async () => {
  const error = { message: 'No se pudo entregar la solicitud de orientación.' };
  for (const accepted of [[], ['otro@example.org']]) {
    await assert.rejects(entregarFichaSMTP(ficha, entorno, async () => ({ accepted })), error);
  }
  await assert.rejects(entregarFichaSMTP(ficha, entorno, async () => {
    throw new Error('Error SMTP ' + entorno.ASESORIA_SMTP_PASS);
  }), error);
});
