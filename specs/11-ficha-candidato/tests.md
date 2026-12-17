# Verificación de la ficha

- Comparar el canal alfa de cada píxel y las dimensiones del original con el WebP. Revisar los bordes sobre marfil y azul tinta. Verificar que se mantenga la proporción del escudo en el correo.

- Caso presencial con estudios previos y correo. Verificar destinatario fijo, folio, sede, documentos, pregunta, respuesta por correo y escudo.
- Caso en línea con WhatsApp. Verificar que no aparezcan la sede ni las respuestas que dejaron de aplicar. La respuesta sobre el tutor solo comunica si está enterado.
- Probar entradas inválidas, falta de aceptación, caracteres HTML y saltos de línea. Verificar que los datos de la persona no se usen en el asunto.
- Revisar la ficha en 375, 768 y 1440 px, probar texto largo y confirmar que la ruta pública mantiene el registro en tres pasos.
- Ejecutar las pruebas locales de la plantilla, TypeScript, ESLint y compilación sin envíos externos.

## Resultados del 17 de diciembre de 2026

- El PNG original pesaba 1 234 134 bytes. El WebP de calidad 95 ocupa 130 078 bytes y conserva los 853 × 1111 píxeles. El canal alfa coincide en todos ellos. Se verificó el contorno en marfil y azul tinta. El escudo adjunto al correo mide 106 × 138 px y se muestra a 53 × 69 px.
- Las cuatro pruebas de `node --require tsx/cjs --test specs/11-ficha-candidato/ficha-candidato.test.ts` pasaron. Se verificaron ambas variantes y texto largo en Chrome desde 320 hasta 1440 px. Se ajustó el botón para que la flecha permanezca en el mismo renglón.
- La demostración local alterna entre dos casos ficticios sin red. Se recorrieron los tres pasos del formulario público sin activar WhatsApp. Se mantiene el hallazgo previo P1-09 sobre los carruseles móviles, ajeno a la ficha.
- TypeScript, ESLint y compilación correctos. Las 17 páginas estáticas se generaron. El Centro y el WebP respondieron HTTP 200 en local.
- Queda para la integración el envío real con remitente autorizado y la revisión en la bandeja de entrada.
