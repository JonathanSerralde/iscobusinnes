import { createHash } from 'node:crypto';
import { z } from 'zod';
import { prepararFichaCandidato } from './ficha-candidato';
import { solicitudAsesoria } from './solicitud';

type Entregar = (ficha: Awaited<ReturnType<typeof prepararFichaCandidato>>) => Promise<void>;

const MAX_BYTES = 8192;
const VENTANA = 10 * 60 * 1000;
const MAX_INTENTOS = 5;
const MAX_REGISTROS = 2048;
const clave = z.string().uuid();

function responder(status: number, folio?: string) {
  return Response.json(folio ? { folio } : { ok: false }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function mismoOrigen(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const host = request.headers.get('host') ?? new URL(request.url).host;
  return origin === 'https://' + host || origin === 'http://' + host;
}

async function leerCuerpo(request: Request) {
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) return Buffer.concat(chunks).toString('utf8');
    bytes += value.byteLength;
    if (bytes > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

function hash(valor: string) {
  return createHash('sha256').update(valor).digest('hex');
}

// Los controles son locales al proceso de Node. No se almacena la ficha del candidato.
export function crearRegistro(entregar: Entregar) {
  const intentos = new Map<string, { hasta: number; cantidad: number }>();
  const solicitudes = new Map<string, { hasta: number; resultado: Promise<string> }>();

  return async function registrar(request: Request): Promise<Response> {
    if (!mismoOrigen(request)) return responder(403);
    if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return responder(415);
    const id = clave.safeParse(request.headers.get('idempotency-key'));
    if (!id.success) return responder(400);

    let entrada: unknown;
    try {
      const contenido = await leerCuerpo(request);
      if (contenido === null) return responder(413);
      entrada = JSON.parse(contenido);
    } catch {
      return responder(400);
    }
    const validacion = solicitudAsesoria.safeParse(entrada);
    if (!validacion.success) return responder(400);

    const ahora = Date.now();
    for (const [key, item] of intentos) if (item.hasta <= ahora) intentos.delete(key);
    for (const [key, item] of solicitudes) if (item.hasta <= ahora) solicitudes.delete(key);

    const key = hash(id.data + JSON.stringify(validacion.data));
    let solicitud = solicitudes.get(key);
    if (!solicitud) {
      // El proxy del VPS debe sobrescribir X-Real-IP con la dirección del visitante.
      const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',').pop()?.trim();
      const origen = hash(ip || 'local');
      const ventana = intentos.get(origen) ?? { hasta: ahora + VENTANA, cantidad: 0 };
      if (ventana.cantidad >= MAX_INTENTOS || solicitudes.size >= MAX_REGISTROS ||
          (intentos.size >= MAX_REGISTROS && !intentos.has(origen))) return responder(429);
      ventana.cantidad++;
      intentos.set(origen, ventana);

      // Compartir el resultado incluso cuando llega el segundo clic antes de aceptar el primero.
      const resultado = prepararFichaCandidato(validacion.data).then(async (ficha) => {
        await entregar(ficha);
        return ficha.folio;
      });
      solicitud = { hasta: ahora + VENTANA, resultado };
      solicitudes.set(key, solicitud);
    }
    try {
      return responder(200, await solicitud.resultado);
    } catch {
      if (solicitudes.get(key) === solicitud) solicitudes.delete(key);
      return responder(503);
    }
  };
}
