import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ZodError } from 'zod';
import { prepararFichaCandidato } from '../../src/backend/asesoria/ficha-candidato';
import { solicitudAsesoria } from '../../src/backend/asesoria/solicitud';

const solicitud = {
  situacion: 'Dejé la prepa a medias',
  documentos: 'Sí, tengo boletas o certificado parcial',
  modalidad: 'En persona',
  sede: 'Córdoba',
  edad: 'Tengo 18 o más',
  tutor: '',
  nombre: 'Ana García',
  canal: 'whatsapp',
  telefono: '2221234567',
  correo: 'ana@example.org',
  mensaje: '¿Puedo retomar mis estudios?',
  privacidad: true,
};

test('prepara la ficha presencial con WhatsApp, correo adicional, folio y escudo', async () => {
  const datos = solicitudAsesoria.parse(solicitud);
  assert.equal(datos.telefono, '522221234567');
  const ficha = await prepararFichaCandidato(datos);
  assert.equal(ficha.to, 'asesoria@iscobusiness.edu.mx');
  assert.equal(ficha.replyTo, solicitud.correo);
  assert.match(ficha.html, /href="mailto:ana@example\.org"/);
  assert.match(ficha.html, /href="https:\/\/wa\.me\/522221234567"/);
  assert.match(ficha.text, /Prefiere: WhatsApp/);
  assert.match(ficha.folio, /^PA-[A-F0-9]{10}$/);
  assert.ok(ficha.subject.includes(ficha.folio));
  assert.doesNotMatch(ficha.subject, /Ana|García|example\.org|Córdoba|retomar|2221234567|[\r\n]/i);
  for (const cuerpo of [ficha.html, ficha.text]) {
    for (const dato of [
      ficha.folio, solicitud.nombre, solicitud.sede, solicitud.documentos, solicitud.mensaje,
      'Escribir por WhatsApp', 'Correo electrónico', solicitud.correo,
    ]) {
      assert.ok(cuerpo.includes(dato), `Falta ${dato} en la ficha`);
    }
  }
  const [escudo] = ficha.attachments;
  assert.equal(escudo.contentType, 'image/png');
  assert.equal(escudo.content.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.ok(ficha.html.includes(`cid:${escudo.cid}`));
});

test('enlaza la llamada y omite el correo ausente y las respuestas que dejaron de aplicar', async () => {
  for (const correo of ['', undefined]) {
    const ficha = await prepararFichaCandidato({
      ...solicitud, canal: 'llamada', telefono: '+52 222 123 4567', correo, modalidad: 'En línea',
      situacion: 'Terminé la secundaria hace tiempo', tutor: 'Todavía no',
    });
    assert.equal(ficha.replyTo, undefined);
    assert.match(ficha.html, /href="tel:\+522221234567"/);
    for (const cuerpo of [ficha.html, ficha.text]) {
      assert.match(cuerpo, /Llamada telefónica/);
      assert.match(cuerpo, /Llamar/);
      assert.doesNotMatch(cuerpo, /Córdoba|boletas|Todavía no|WhatsApp|Correo electrónico|mailto:/);
    }
  }
});

test('muestra la respuesta opcional del tutor y conserva la duda como texto', async () => {
  const menor = { ...solicitud, edad: 'Tengo menos de 18', mensaje: '¿Puedo ir?\n<b>Hoy</b> & mañana' };
  const ficha = await prepararFichaCandidato({ ...menor, tutor: 'Sí, ya sabe' });
  assert.match(ficha.text, /Sí, ya sabe/);
  assert.ok(ficha.text.includes(menor.mensaje));
  assert.match(ficha.html, /&lt;b&gt;Hoy&lt;\/b&gt; &amp; mañana/);
  assert.doesNotMatch(ficha.html, /<b>Hoy<\/b>/);
  await prepararFichaCandidato({ ...menor, mensaje: '' });
});

test('rechaza destinatarios externos, datos inválidos y solicitudes sin aceptación', async () => {
  for (const cambio of [
    { to: 'otro@example.org' }, { privacidad: false }, { nombre: '  ' },
    { situacion: 'Otra' }, { documentos: '' }, { sede: '' }, { edad: '' },
    { mensaje: 'a'.repeat(301) }, { canal: 'correo' }, { contacto: 'ana@example.org' },
    { correo: 'sin-correo' }, { correo: 'ana@example.org\r\nBcc: otro@example.org' },
    { correo: '\nana@example.org' }, { telefono: '123' }, { telefono: '+1 222 123 4567' },
    { canal: 'llamada', telefono: '' },
  ]) {
    await assert.rejects(prepararFichaCandidato({ ...solicitud, ...cambio }), ZodError, JSON.stringify(cambio));
  }
});
