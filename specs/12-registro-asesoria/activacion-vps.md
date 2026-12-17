# Activar el formulario de Prepa Abierta en el VPS

La aplicación de Node.js envía las fichas directamente al servidor SMTP del buzón del Centro. Webmail permite consultar los mensajes recibidos. Esta integración no requiere Firebase.

## Publicación del 17 de diciembre de 2026

El sitio educativo usa el servicio independiente `iscobusiness-edu-mx.service` con la aplicación en `portal-edu` dentro del directorio del dominio. Hestia usa la plantilla exclusiva `iscobusinessedu`. La instalación anterior en `public_html` y el servicio `iscobusiness.service` siguen atendiendo a `iscobusiness.org`. Para futuras actualizaciones de `.edu.mx`, preparar la compilación aparte y conservar intacta la instalación de `.org`.

En caso de reversión, comprobar que la instalación anterior siga siendo la versión deseada. Restablecer la plantilla previa `iscobusiness` únicamente en el dominio educativo, conservando sus extensiones. Validar con `nginx -t` antes de recargar la configuración y comprobar ambos dominios por HTTPS. La versión anterior carece del nuevo envío del formulario.

En esta publicación, npm 10.9.8 detectó entradas faltantes de `@emnapi` al ejecutar `npm ci`. Se usó `npm install --no-save --include=dev --include=optional` en la copia aislada. La comparación con el archivo de bloqueo confirmó que se conservaron las versiones fijadas. Queda pendiente regularizar el archivo de bloqueo para las futuras instalaciones limpias.

## Entrega local en el VPS de ISCOBusiness

Cuando el portal y el buzón de Asesoría están en el mismo servidor, definir `ASESORIA_SMTP_MODE=local` únicamente para este portal. En esta instalación Exim recibe en `127.0.0.1:25` por STARTTLS y entrega al buzón local. La aplicación exige el certificado de `mail.iscobusiness.edu.mx` y fija el remitente y el destino en `asesoria@iscobusiness.edu.mx`. La contraseña del buzón no interviene. Mantener la validación TLS y los controles de Exim.

## Alternativa con autenticación

Cuando se hospeda el portal en otra máquina, omitir `ASESORIA_SMTP_MODE` o establecerlo en `auth` y configurar las credenciales del buzón. Un fallo no activa el otro modo.

| Dato | Valor predeterminado |
| --- | --- |
| Servidor SMTP | `mail.iscobusiness.edu.mx` |
| Puerto | `465` con TLS desde el inicio |
| Usuario y remitente | `asesoria@iscobusiness.edu.mx` |
| Destinatario fijo | `asesoria@iscobusiness.edu.mx` |
| Secreto pendiente | `ASESORIA_SMTP_PASS` |

Los valores proceden de los ajustes de cuenta que compartió el responsable del portal. Solo hace falta cargar la contraseña SMTP del buzón en el proceso que ejecuta Next.js. No se utiliza la contraseña de administración de HestiaCP.

## Pasos de publicación

1. Comprobar `node --version` en el proceso de la aplicación. La versión de Nodemailer instalada requiere Node.js 20 o superior. Usar una versión de Node.js con soporte vigente.
2. Publicar el proyecto Next.js con las dependencias de `package-lock.json`, la compilación de producción y `public/img/escudo-iberica.webp`. El directorio de trabajo debe ser la raíz de la aplicación. La ruta `POST /api/centro-de-asesoria` necesita el servidor Node.js.
3. Activar el modo local si corresponde. Únicamente para el modo autenticado, definir el secreto `ASESORIA_SMTP_PASS` fuera del repositorio y de la carpeta pública. No anteponer `NEXT_PUBLIC_` ni escribir la contraseña en comandos, capturas o bitácoras.
4. Reiniciar el proceso de Next.js con su entorno actualizado. La contraseña se lee al enviar. Cambiar solo ese secreto no exige recompilar.
5. Confirmar que el sitio utiliza HTTPS y el proxy conserva el encabezado `Host` público, permite los POST a la API y sobrescribe `X-Real-IP` con la dirección del visitante. Evitar registrar cuerpos de solicitudes y mantener el puerto privado de Node accesible únicamente desde el proxy.

## Verificación en el servidor

Con autorización para hacer una prueba, enviar una solicitud con datos ficticios desde la página publicada. Confirmar que aparece el folio y buscar ese mismo folio en Webmail, incluida la carpeta de spam. Revisar el remitente, el escudo, la pregunta y el botón de WhatsApp o de llamada. Repetir con el correo opcional vacío. La aceptación SMTP permite mostrar el folio, pero la llegada a la bandeja se verifica por separado.

Si falta el secreto, falla la autenticación o el servidor rechaza el mensaje, el formulario conserva las respuestas en la pestaña y ofrece reintentar o escribir al Centro. Revisar que el certificado TLS cubra el nombre del servidor y que el VPS pueda conectarse al puerto elegido. Mantener activa la validación del certificado.

Por defecto se usa el puerto 465. Si el administrador configura el puerto 587, `ASESORIA_SMTP_PORT=587` exige STARTTLS. Las variables opcionales `ASESORIA_SMTP_HOST`, `ASESORIA_SMTP_USER` y `ASESORIA_SMTP_FROM` permiten ajustar el servidor y la identidad autorizada. El destinatario permanece fijo en el código.

La protección frente al doble envío y el límite de cinco intentos por dirección en diez minutos se aplican por proceso y se reinician con él. Para varias instancias conviene compartir ese control. La aplicación no guarda una copia de la ficha en una base de datos.

Referencias de implementación en la [guía de Next.js para servidores propios](https://nextjs.org/docs/app/guides/self-hosting) y en la [configuración SMTP de Nodemailer](https://nodemailer.com/smtp).
