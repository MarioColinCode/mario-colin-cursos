# Academia de datos e IA — sitio web

Página web responsive (HTML, CSS y JavaScript) para promocionar cursos en línea de **Power BI**, **Tableau**, **Excel** e **Inteligencia Artificial**, con estilo académico-tecnológico e identidad propia (no afiliada a Coursera ni otras plataformas).

## Estructura

```
├── index.html              # Landing: portada, cursos, temarios, contacto, auth UI
├── dashboard.html          # Dashboard de clientes (datos DEMO)
├── css/
│   ├── styles.css          # Estilos globales y landing
│   └── dashboard.css       # Estilos del panel admin
├── js/
│   ├── config.js           # Variables editables (empresa, contacto, Google, logo)
│   ├── courses-data.js     # Temarios con ejemplos y ejercicios
│   ├── auth.js             # Estructura Google Identity Services
│   ├── main.js             # Lógica de la landing
│   └── dashboard.js        # Tabla, filtros y KPIs demo
└── assets/
    ├── logo.svg            # Respaldo hasta LOGOTIPO_ADJUNTO
    ├── favicon.svg
    ├── images/             # Dashboards profesionales optimizados en WebP
    ├── icons/              # Visuales abstractos por curso
    └── README-ASSETS.md
```

## Cómo ver el sitio

Abre `index.html` en el navegador o sirve la carpeta con un servidor local, por ejemplo:

```bash
npx --yes serve .
```

El dashboard está en `dashboard.html` (enlace en la navegación).

## Variables editables (`js/config.js`)

| Variable | Campo en config | Notas |
|----------|-----------------|--------|
| `NOMBRE_EMPRESA` | `companyName` | Nombre de marca en hero, nav y footer |
| `NUMERO_CELULAR` | `contact.phone` / `phoneHref` | Formato internacional recomendado |
| `REDES_SOCIALES` | `social.*` | URLs reales; deja `#` si aún no aplica |
| `LOGOTIPO_ADJUNTO` | `logo.path` | Ver `assets/README-ASSETS.md` |
| `GOOGLE_CLIENT_ID` | `google.clientId` + `google.enabled` | Ver sección Auth |

También puedes ajustar textos CTA en `cta` y el correo en `contact.email`.

## Autenticación con Google (no operativa sin configuración)

El front incluye el flujo de **Google Identity Services** (`js/auth.js` + script GIS).

**No afirma ni ofrece inicio de sesión real** hasta que completes:

1. Proyecto en [Google Cloud Console](https://console.cloud.google.com/).
2. Pantalla de consentimiento OAuth.
3. Credencial OAuth 2.0 tipo *Aplicación web* → Client ID.
4. Orígenes JavaScript autorizados (p. ej. `http://localhost:3000` y tu dominio).
5. En `js/config.js`:
   - `google.clientId = "tu-client-id.apps.googleusercontent.com"`
   - `google.enabled = true`
6. **Backend** que reciba el ID token, lo verifique con Google y cree la sesión de servidor. El `localStorage` actual es solo demostración de UI.

## Dashboard de clientes

- Datos claramente etiquetados como **[DEMO]**.
- Filtros por texto, estado y curso; export JSON demo.
- En producción: sustituir `DEMO_CLIENTS` en `js/dashboard.js` por una API protegida.

## Supuestos de esta entrega

- Logotipo oficial integrado: `assets/logo.png` (Mario Colín).
- Celular y redes siguen como marcadores editables en `js/config.js`.
- Imágenes originales de Power BI, Tableau y Excel integradas en portada y tarjetas.
- Iconos de herramientas son ilustraciones abstractas propias (sin logos oficiales).
- El formulario de contacto simula el envío en el cliente; hay que conectar CRM/API/correo.

## Criterios cubiertos

- Interfaz responsive con identidad académica-tecnológica
- Portada con CTA de conversión
- Portada visual con ejemplos profesionales de Power BI, Tableau y Excel
- Tarjetas amplias y responsive para los cuatro cursos
- Temarios Básico→Intermedio (IA básico) con ejemplos y ejercicios
- Contacto editable (celular y redes)
- Logo/favicon preparados
- Estructura documentada de Google Sign-In
- Dashboard de clientes con datos de ejemplo identificados como tales
