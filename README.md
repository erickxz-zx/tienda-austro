# Tienda Austro

Tienda web de artesanías del Austro ecuatoriano creada con Astro.

## Requisitos

- Node.js 22.23.4 o superior (según la versión de Astro definida en el proyecto).
- npm 9.6.5 o superior.

## Ejecutar en desarrollo

1. Abre esta carpeta en Visual Studio Code.
2. Abre la terminal en la carpeta del proyecto.
3. Instala las dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor:

   ```bash
   npm run dev
   ```

5. Abre la dirección local que muestra Astro, normalmente `http://localhost:4321`.

## Generar la versión de producción

```bash
npm run build
npm run preview
```

## Funciones incluidas

- Página de inicio con productos destacados.
- Catálogo en `/productos`.
- Búsqueda por nombre, descripción o categoría.
- Filtro por categoría.
- Carrito con cantidades, eliminación y persistencia en `localStorage`.
- Copia del resumen del pedido para compartirlo.

El proyecto no está conectado a una pasarela de pago ni a un número de WhatsApp. Para recibir pedidos por WhatsApp, configura el número comercial antes de publicar esa integración.
