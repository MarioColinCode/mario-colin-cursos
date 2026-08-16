/**
 * =============================================================================
 * CONFIGURACIÓN EDITABLE DEL SITIO — Mario Colín
 * =============================================================================
 * Contacto y redes: sigue siendo editable (marcadores hasta datos reales).
 * Google: requiere GOOGLE_CLIENT_ID y enabled: true para operar.
 * =============================================================================
 */
const SITE_CONFIG = {
  /** NOMBRE_EMPRESA */
  companyName: "Mario Colín",

  /** Eslogan corto (nav / meta) */
  tagline: "Clases prácticas de Power BI, Excel y Tableau",

  /** Segunda línea de valor del logotipo */
  valueProp: "A tu ritmo desde cero, con apoyo personalizado",

  /**
   * LOGOTIPO_ADJUNTO — archivo real en assets/logo.png
   */
  logo: {
    /** Lockup completo (hero, favicon PNG de respaldo) */
    path: "assets/logo.png",
    /** Solo el símbolo cerebro+gráfico (navegación) */
    markPath: "assets/favicon.svg",
    alt: "Mario Colín — clases prácticas de Power BI, Excel y Tableau",
    faviconPath: "assets/favicon.svg",
    /** El PNG incluye wordmark; en nav usamos markPath + texto */
    includesWordmark: true,
  },

  contact: {
    phone: "55 3108 0000",
    phoneHref: "tel:+525531080000",
    email: "contacto@mariocolin.ejemplo",
    emailHref: "mailto:contacto@mariocolin.ejemplo",
    hours: "Lun–Vie · 9:00–18:00 (hora local)",
    location: "Remoto · Latinoamérica",
  },

  social: {
    instagram: "https://www.instagram.com/mariocolm",
    tiktok: "https://www.tiktok.com/@mariosincolin",
    linkedin: "#",
    youtube: "#",
    facebook: "#",
    x: "#",
  },

  google: {
    clientId: "GOOGLE_CLIENT_ID",
    enabled: false,
    buttonContainerId: "google-signin-button",
  },

  cta: {
    primary: "Solicitar información",
    secondary: "Ver temarios",
    enroll: "Inscribirme",
  },
};

Object.freeze(SITE_CONFIG);
Object.freeze(SITE_CONFIG.logo);
Object.freeze(SITE_CONFIG.contact);
Object.freeze(SITE_CONFIG.social);
Object.freeze(SITE_CONFIG.google);
Object.freeze(SITE_CONFIG.cta);
