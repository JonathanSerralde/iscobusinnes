# Pruebas previstas

- Recorrer el formulario en 375, 768 y 1440 px. Verificar también 320 y 1024 px, comparación con la vista aprobada, retroceso y restablecimiento.
- Cubrir WhatsApp y llamada, correo presente y ausente, teléfono inválido, campos condicionales, consentimiento y confirmación con folio.
- Probar la ruta con datos ficticios sin envíos externos. Comprobar rechazo de datos manipulados, tamaño excesivo, origen incorrecto, reintentos, duplicados, ausencia de configuración y error del proveedor.
- Ejecutar las pruebas de ficha y servidor, TypeScript, ESLint y compilación. Verificar de nuevo la ruta local.

## Verificación local del 17 de diciembre de 2026

Se ejecutó la suite con `node --import tsx --test specs/11-ficha-candidato/ficha-candidato.test.ts specs/12-registro-asesoria/ruta.test.ts specs/12-registro-asesoria/smtp.test.ts`. Pasaron las 13 pruebas, incluida la creación de un mensaje completo en memoria con Nodemailer, cuerpo HTML, texto y escudo PNG. TypeScript, ESLint y la compilación de producción finalizaron correctamente.

En Chrome se probaron los tres pasos, la validación, el regreso al paso previo, el cambio de canal, la conservación de respuestas, el doble envío y el restablecimiento tras mostrar un folio simulado. Se revisaron el formulario y la cinta de navegación en 320, 375, 390, 768, 1024, 1280 y 1440 px. La tarjeta en escritorio a 1440 px mide 723 × 554 px y en móvil a 375 px mide 347 × 640 px.

Se comprobó que la API rechaza entradas inválidas y que, al iniciar la compilación de producción local sin una contraseña válida, devuelve 503 y deja reintentar sin mostrar un folio. La verificación en el VPS con credenciales y un mensaje autorizado sigue pendiente.
