# Pruebas

1. Abrir el menú Educación en escritorio, tableta y móvil. Verificar que se lee el nombre completo y que el enlace conduce a `/centro-de-asesoria`.
2. Comprobar que la cinta de Inicio, Contacto y el pie mantienen sus rótulos originales.
3. Verificar la identidad sobre el único H1 y la fotografía. Comprobar que al entrar se ve el banner, que la acción lleva a `#registro` y que el foco sigue los cambios de paso del formulario.
4. Ejecutar `npm run typecheck`, `npm run lint` y `git diff --check`.
5. Comprobar en el HTML para rastreadores el título, la descripción, la canónica, Open Graph y X. Descargar la tarjeta local y verificar que coincide con la imagen de JSON-LD, su texto alternativo, formato y dimensiones. Comparar las fechas de la página y del mapa del sitio.

## Resultado local del 17 de diciembre de 2026

El nombre se leyó completo a 320, 375, 390, 768, 1024, 1280 y 1440 px. El acceso desde el menú dejó visible el banner en móvil y escritorio. El botón llevó al registro y el foco siguió el cambio al segundo paso. Las tres verificaciones de código terminaron con código 0.

Se comprobó la respuesta local con identificadores de Facebook, WhatsApp, X y Google. La tarjeta JPEG respondió con HTTP 200 y mide 1200 × 630. Se validaron los metadatos, los cinco tipos del grafo JSON-LD del Centro y su entrada en el mapa del sitio. La prueba no incluyó un despliegue ni consultas a las cachés de las redes sociales.
