# Pruebas de aceptación

1. Buscar el nombre, el fragmento `#universidad` y el título de la ficha en el código público y el HTML de las nueve páginas.
2. Comprobar en Nosotros a 375, 768 y 1440 px que hay cuatro tarjetas en orden, un solo H1, cinta únicamente en escritorio y acceso a Principios tras Vinculación.
3. Abrir Educación en las tres vistas y verificar que se conservan las tres opciones restantes y el enlace a Instituto Ibérica en el pie.
4. Comprobar la redirección de `/ecosistema` a `/nosotros#ecosistema` y ejecutar `npm run typecheck`, `npm run lint` y `git diff --check`.

## Resultado local del 17 de diciembre de 2026

Tras reiniciar el servidor de desarrollo, las nueve páginas respondieron con HTTP 200 sin la unidad retirada. Las tres vistas mostraron los destinos previstos y las cuatro fichas en orden. La redirección conservó el estado 307. TypeScript, ESLint y la revisión del diff pasaron sin errores.
