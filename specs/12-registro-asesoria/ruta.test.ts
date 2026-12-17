import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { crearRegistro } from '../../src/backend/asesoria/registro';

const origen = 'https://iscobusiness.edu.mx';
const solicitud = {
  situacion: 'Terminé la secundaria hace tiempo', documentos: '',
  modalidad: 'En línea', sede: '', edad: 'Tengo 18 o más', tutor: '',
  nombre: 'Ana García', telefono: '2221234567', canal: 'whatsapp',
  mensaje: '¿Cuándo puedo iniciar?', privacidad: true,
};

function peticion(datos: unknown = solicitud, headers: Record<string, string> = {}) {
  return new Request(origen + '/api/centro-de-asesoria', {
    method: 'POST',
    headers: {
      origin: origen, 'content-type': 'application/json',
      'idempotency-key': randomUUID(), 'x-forwarded-for': '192.0.2.1', ...headers,
    },
    body: typeof datos === 'string' ? datos : JSON.stringify(datos),
  });
}

test('dos envíos simultáneos y un reintento entregan una ficha y devuelven solo su folio', async () => {
  const entregas: string[] = [];
  const post = crearRegistro(async (ficha) => {
    assert.equal(ficha.to, 'asesoria@iscobusiness.edu.mx');
    assert.equal(ficha.replyTo, undefined);
    assert.match(ficha.html, /https:\/\/wa\.me\/522221234567/);
    entregas.push(ficha.folio);
  });
  const headers = { 'idempotency-key': randomUUID() };
  const enviar = () => post(peticion(solicitud, headers));
  const respuestas = await Promise.all([enviar(), enviar()]);
  respuestas.push(await enviar());
  assert.equal(entregas.length, 1);
  assert.ok(entregas[0]);
  for (const respuesta of respuestas) {
    assert.equal(respuesta.status, 200);
    assert.deepEqual(await respuesta.json(), { folio: entregas[0] });
  }
});

test('rechaza peticiones inválidas antes de entregar la ficha', async () => {
  let entregas = 0;
  const post = crearRegistro(async () => { entregas++; });
  const casos: [Request, number][] = [
    [peticion(solicitud, { origin: 'https://otro.example' }), 403],
    [peticion(solicitud, { 'content-type': 'text/plain' }), 415],
    [peticion({ ...solicitud, mensaje: 'á'.repeat(4200) }), 413],
    [peticion('{'), 400],
    [peticion({ ...solicitud, privacidad: false }), 400],
    [peticion({ ...solicitud, telefono: '123' }), 400],
    [peticion({ ...solicitud, to: 'otro@example.org' }), 400],
  ];
  for (const [i, [request, estado]] of casos.entries()) {
    request.headers.set('x-forwarded-for', '192.0.2.' + (10 + i));
    const respuesta = await post(request);
    assert.equal(respuesta.status, estado);
    assert.doesNotMatch(await respuesta.text(), /Ana García|2221234567|otro@example\.org/);
  }
  assert.equal(entregas, 0);
});

test('un fallo de entrega no expone datos ni impide reintentar con la misma llave', async () => {
  let intentos = 0;
  const post = crearRegistro(async (ficha) => {
    if (++intentos === 1) throw new Error('Fallo SMTP para ana@example.org y 2221234567');
    assert.equal(ficha.replyTo, 'ana@example.org');
    assert.match(ficha.html, /href="tel:/);
  });
  const datos = { ...solicitud, canal: 'llamada', correo: 'ana@example.org' };
  const headers = { 'idempotency-key': randomUUID(), 'x-forwarded-for': '192.0.2.2' };
  const fallo = await post(peticion(datos, headers));
  assert.equal(fallo.status, 503);
  assert.doesNotMatch(await fallo.text(), /SMTP|ana@example\.org|2221234567|Ana García|PA-/);
  assert.equal((await post(peticion(datos, headers))).status, 200);
  assert.equal(intentos, 2);
});

test('limita a cinco solicitudes distintas por IP sin bloquear a otras personas', async () => {
  let entregas = 0;
  const post = crearRegistro(async () => { entregas++; });
  for (let i = 1; i <= 6; i++) {
    const request = peticion({ ...solicitud, mensaje: 'Solicitud ' + i }, { 'x-forwarded-for': '192.0.2.3' });
    assert.equal((await post(request)).status, i <= 5 ? 200 : 429);
  }
  assert.equal(entregas, 5);
  assert.equal((await post(peticion(solicitud, { 'x-forwarded-for': '192.0.2.4' }))).status, 200);
  assert.equal(entregas, 6);
});
