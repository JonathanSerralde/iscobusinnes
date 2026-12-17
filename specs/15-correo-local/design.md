# SMTP local de HestiaCP

En el VPS se verificaron la ruta de entrega local en Exim, el certificado de `mail.iscobusiness.edu.mx` y STARTTLS en la interfaz de bucle local. El modo explícito `ASESORIA_SMTP_MODE=local` limita la conexión a `127.0.0.1:25`, exige STARTTLS y valida el certificado con ese nombre. El remitente y el destinatario son fijos. Solo la aplicación del portal debe activar esta opción. No se cambia la configuración del servidor de correo.

Sin esa opción sigue vigente el transporte SMTP autenticado de la especificación 12. Un error de autenticación o de TLS se devuelve al registro sin cambiar de transporte.
