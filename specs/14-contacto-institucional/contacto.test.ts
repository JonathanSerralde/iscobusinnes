import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ENLACE_TELEFONO, TELEFONO_E164, TELEFONO_INSTITUCIONAL, whatsappInstitucional,
} from '../../src/frontend/lib/contacto';

test('el número visible, el JSON-LD y las llamadas usan la línea de Ciudad de México', () => {
  assert.equal(TELEFONO_INSTITUCIONAL, '+52 55 9768 2758');
  assert.equal(TELEFONO_E164, '+525597682758');
  assert.equal(ENLACE_TELEFONO, 'tel:+525597682758');
});

test('WhatsApp conserva el destino con y sin mensaje y codifica el texto una sola vez', () => {
  const destino = 'https://wa.me/525597682758';
  assert.equal(whatsappInstitucional(), destino);
  const mensaje = 'Hola, ¿me dan orientación sobre Prepa Abierta?';
  const url = new URL(whatsappInstitucional(mensaje));
  assert.equal(url.origin + url.pathname, destino);
  assert.equal(url.searchParams.get('text'), mensaje);
});
