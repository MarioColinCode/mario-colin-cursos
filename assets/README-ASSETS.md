# Recursos visuales (assets)

## Logotipo (LOGOTIPO_ADJUNTO)

Archivo integrado:

- `assets/logo.png` — logotipo oficial **Mario Colín** (cerebro + gráfico, navy + ámbar)
- `assets/favicon.svg` — favicon derivado del icono de marca
- `assets/logo.png` también se usa como `apple-touch-icon` / favicon PNG de respaldo

El PNG incluye wordmark; por eso la navegación oculta el texto duplicado (`includesWordmark: true` en `js/config.js`).

## Iconos de cursos

Los iconos en `assets/icons/` son ilustraciones abstractas propias (no logotipos oficiales de terceros).

## Imágenes de dashboards

Recursos originales generados para el sitio y optimizados a WebP (1200 × 800 px):

- `assets/images/power-bi-dashboard.webp` — dashboard ejecutivo en navy y amarillo.
- `assets/images/tableau-dashboard.webp` — visualización analítica en azul y naranja.
- `assets/images/excel-dashboard.webp` — reporte de hoja de cálculo en verde ejecutivo.

Se usan en la portada y en las tarjetas de cursos. Los nombres de las herramientas se
renderizan como HTML para mantenerlos nítidos, accesibles y fáciles de editar.
