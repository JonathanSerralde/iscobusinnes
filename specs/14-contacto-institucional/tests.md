# Verificación

- Revisar las rutas públicas y el JSON-LD. Los enlaces de llamada apuntan a `tel:+525597682758` y los institucionales de WhatsApp a `https://wa.me/525597682758` con su mensaje cuando corresponda.
- Comprobar la tarjeta en móvil y escritorio, las preguntas frecuentes y la alternativa ante un error simulado del registro sin hacer llamadas ni enviar mensajes.
- Comprobar que la ficha sigue usando el teléfono del candidato. Ejecutar pruebas, TypeScript, ESLint y compilación de producción.

El 17 de diciembre de 2026 se comprobaron las nueve rutas públicas en local. Todos los enlaces institucionales y los datos estructurados apuntan a la misma línea. En Chrome se verificó Contacto a 320, 390, 768, 1024 y 1440 px, incluida la pregunta frecuente. Al simular un error 503 del registro, la página conservó el teléfono personal y ofreció el WhatsApp institucional.

Pasaron las 15 pruebas de las especificaciones 11, 12 y 14, TypeScript, ESLint y la compilación de producción. La comprobación de destinos se hizo sin realizar llamadas ni enviar mensajes.
