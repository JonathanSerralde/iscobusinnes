export const TELEFONO_INSTITUCIONAL = '+52 55 9768 2758';
export const TELEFONO_E164 = TELEFONO_INSTITUCIONAL.replaceAll(' ', '');
export const ENLACE_TELEFONO = `tel:${TELEFONO_E164}`;

export function whatsappInstitucional(mensaje?: string) {
  const destino = `https://wa.me/${TELEFONO_E164.slice(1)}`;
  return mensaje ? `${destino}?text=${encodeURIComponent(mensaje)}` : destino;
}
