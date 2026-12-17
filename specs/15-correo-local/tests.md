# Pruebas

- Comprobar la conexión fija, STARTTLS, la validación del certificado y la ausencia de credenciales en el modo local. Comprobar el rechazo de destinatarios distintos y modos desconocidos.
- Ejecutar las pruebas de ficha, registro, correo y teléfono, TypeScript y ESLint.
- Compilar y arrancar en una interfaz local de prueba. Revisar páginas, recursos del Centro, API y servicio. Confirmar la entrega con una ficha ficticia solo con autorización para el envío. Verificar la versión activa en cada dominio autorizado.

## Resultado del 17 de diciembre de 2026

Se publicó `fca3c9c` exclusivamente en el dominio educativo y su alias www. Pasaron 16 pruebas en local y en el VPS, TypeScript, ESLint y la compilación de producción. La copia aislada entregó una ficha de prueba autorizada y se encontró una coincidencia del folio en la bandeja de entrada del destinatario. Tras la publicación se verificaron las nueve páginas por HTTPS, los 15 archivos CSS y JavaScript del Centro y sus dos imágenes de marca. La API rechazó el registro vacío con HTTP 400.

Se comparó la configuración de Nginx antes y después. La única diferencia funcional fue el destino local del dominio educativo. En `iscobusiness.org` se conservaron el proceso, ambas configuraciones y el HTML del Centro al normalizar la codificación variable de correos que aplica Cloudflare.
