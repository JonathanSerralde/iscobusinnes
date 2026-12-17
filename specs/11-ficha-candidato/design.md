# Diseño de la notificación y propuesta de integración

## Recorrido propuesto para quien solicita orientación

1. **Situación escolar.** Conservar las opciones y preguntar por las boletas únicamente si la persona dejó la prepa a medias.
2. **Preferencias.** Conservar modalidad, sede cuando corresponda, rango de edad y pregunta opcional sobre si su familia o tutor está al tanto.
3. **¿Cómo te contactamos?** Mantener nombre, duda opcional y aceptación del aviso. Proponer una elección entre correo electrónico y WhatsApp. Pedir solamente el dato elegido. El botón final diría «Enviar mi solicitud».

## Plantilla incluida

El servidor prepara un mensaje con destinatario fijo, asunto con folio sin datos personales, fecha del centro de México, texto sencillo y HTML. El contrato usa las opciones del formulario y valida también el contacto y la aceptación. Se descartan respuestas que dejaron de aplicar. El escudo entregado por el usuario se conserva en `public/img/escudo-iberica.webp` con sus 853 × 1111 píxeles y su canal alfa original. Para correo se genera un PNG transparente pequeño en línea mediante un identificador de contenido. El nombre del Centro sigue siendo texto independiente del escudo.

Se utilizan azul tinta, marfil, acentos ocre y amarillo, y Nunito con Arial de reserva. La ficha prioriza el nombre y el medio de respuesta. Se muestran la pregunta y el contexto escolar para que el equipo pueda orientar a la persona. El enlace de WhatsApp solo contiene el número. Si se elige correo, se incluye `Reply-To` con la dirección validada.

## Conexión posterior

Al activar el envío, el formulario enviaría el estado completo por POST al servidor de Next.js. Los campos de pasos anteriores ya no están montados en pantalla. El servidor validaría la solicitud, limitaría intentos y entregaría la ficha a un servicio de correo con un remitente institucional autenticado. El navegador no elegiría destinatario ni tendría acceso a credenciales. Evitar registrar los datos de contacto y el mensaje en las bitácoras.

El formulario deshabilitaría el botón durante el envío. Solo tras la aceptación del servicio se mostraría la confirmación con folio. Ante un error, se conservarían las respuestas para reintentar. Al hacer el cambio se actualizarían las instrucciones del banner y del registro. Los accesos directos a WhatsApp seguirían disponibles por separado.
