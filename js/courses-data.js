/**
 * Temarios prácticos (básico → intermedio / IA básico).
 * Basados en funcionalidades comúnmente usadas en cada herramienta.
 * No se atribuyen a una fuente propietaria ni se presentan como ranking.
 */
const COURSES = [
  {
    id: "power-bi",
    name: "Power BI",
    level: "Básico → Intermedio",
    duration: "8 semanas · ~6 h/semana",
    summary:
      "Modelado, DAX esencial y paneles interactivos para convertir datos tabulares en decisiones.",
    icon: "assets/icons/powerbi.svg",
    image: "assets/images/power-bi-dashboard.webp",
    imageAlt:
      "Dashboard ejecutivo de Power BI con indicadores, tendencias y mapas",
    accent: "powerbi",
    modules: [
      {
        title: "Módulo 1 — Fundamentos y conexión de datos",
        level: "Básico",
        topics: [
          "Interfaz de Power BI Desktop y flujo Import / DirectQuery",
          "Conexión a Excel, CSV y bases SQL",
          "Power Query: limpieza, tipos, columnas personalizadas",
        ],
        example:
          "Importar ventas mensuales desde CSV y tipificar fechas, montos y categorías.",
        exercise:
          "Carga un archivo de pedidos, elimina filas vacías, unifica nombres de columnas y publica un informe simple con 2 visuales.",
      },
      {
        title: "Módulo 2 — Modelo de datos y relaciones",
        level: "Básico",
        topics: [
          "Tablas de hechos y dimensiones",
          "Relaciones 1:* y cardinalidad",
          "Calendario y jerarquías de fecha",
        ],
        example:
          "Modelo estrella: HechosVentas ↔ DimProducto, DimCliente, DimCalendario.",
        exercise:
          "Relaciona tres tablas y valida filtros cruzados en una página de informe.",
      },
      {
        title: "Módulo 3 — DAX esencial",
        level: "Intermedio",
        topics: [
          "Medidas vs columnas calculadas",
          "CALCULATE, FILTER, ALL y contexto de filtro",
          "Time intelligence básico (YTD, MoM)",
        ],
        example:
          "Medida VentasYTD = TOTALYTD([Ventas], 'Calendario'[Fecha]).",
        exercise:
          "Crea medidas de ventas totales, ticket promedio y variación % vs mes anterior.",
      },
      {
        title: "Módulo 4 — Visualización y publicación",
        level: "Intermedio",
        topics: [
          "Diseño de páginas, bookmarks y tooltips",
          "Segmentadores y sincronización",
          "Publicación en servicio y roles de seguridad (RLS intro)",
        ],
        example:
          "Dashboard ejecutivo con KPI, tendencia y desglose por región.",
        exercise:
          "Publica un informe de 2 páginas con filtros sincronizados y un rol RLS de demostración.",
      },
    ],
  },
  {
    id: "tableau",
    name: "Tableau",
    level: "Básico → Intermedio",
    duration: "8 semanas · ~6 h/semana",
    summary:
      "Análisis visual, cálculos de tabla y dashboards listos para storytelling con datos.",
    icon: "assets/icons/tableau.svg",
    image: "assets/images/tableau-dashboard.webp",
    imageAlt:
      "Dashboard de Tableau con mapas, gráficos y filtros interactivos",
    accent: "tableau",
    modules: [
      {
        title: "Módulo 1 — Conexión y tipología de datos",
        level: "Básico",
        topics: [
          "Tableau Desktop / Public: hojas, dashboards e historias",
          "Dimensiones vs medidas; discreto vs continuo",
          "Uniones, relaciones y extractos",
        ],
        example:
          "Conectar Excel de marketing y clasificar campos de campaña vs métricas.",
        exercise:
          "Crea una hoja de barras y otra de líneas a partir del mismo origen.",
      },
      {
        title: "Módulo 2 — Visuales y filtros",
        level: "Básico",
        topics: [
          "Marcas: color, tamaño, detalle, tooltip",
          "Filtros de dimensión, medida y contexto",
          "Mapas básicos y geocodificación",
        ],
        example:
          "Mapa de calor de ventas por estado con filtro de año.",
        exercise:
          "Construye un dashboard de 2 hojas con filtro global de producto.",
      },
      {
        title: "Módulo 3 — Cálculos y LOD",
        level: "Intermedio",
        topics: [
          "Campos calculados y agregaciones",
          "Cálculos de tabla (Running Total, Rank)",
          "Introducción a LOD FIXED / INCLUDE / EXCLUDE",
        ],
        example:
          "{FIXED [Cliente]: SUM([Ventas])} para valor de vida del cliente.",
        exercise:
          "Calcula % del total por categoría y ranking de vendedores.",
      },
      {
        title: "Módulo 4 — Dashboards y storytelling",
        level: "Intermedio",
        topics: [
          "Acciones de filtro, resaltado y URL",
          "Diseño responsive y contenedores",
          "Publicación y buenas prácticas de performance",
        ],
        example:
          "Historia que guía desde KPI general hasta detalle por SKU.",
        exercise:
          "Publica un dashboard interactivo con 3 acciones y leyenda clara.",
      },
    ],
  },
  {
    id: "excel",
    name: "Excel",
    level: "Básico → Intermedio",
    duration: "6 semanas · ~5 h/semana",
    summary:
      "Hojas de cálculo profesionales: tablas, Power Query ligero, fórmulas modernas y paneles.",
    icon: "assets/icons/excel.svg",
    image: "assets/images/excel-dashboard.webp",
    imageAlt:
      "Reporte profesional de Excel con tabla dinámica, fórmulas y gráficos",
    accent: "excel",
    modules: [
      {
        title: "Módulo 1 — Organización y tablas",
        level: "Básico",
        topics: [
          "Buenas prácticas de estructura tabular",
          "Tablas de Excel, referencias estructuradas",
          "Validación de datos y formato condicional",
        ],
        example:
          "Convertir un listado de gastos en Tabla con totales dinámicos.",
        exercise:
          "Crea una tabla de inventario con validación de categorías y formato de stock bajo.",
      },
      {
        title: "Módulo 2 — Fórmulas de análisis",
        level: "Básico",
        topics: [
          "BUSCARX / XLOOKUP, FILTRAR, ORDENAR",
          "SUMAR.SI.CONJUNTO y conteos condicionales",
          "Errores comunes y auditoría de fórmulas",
        ],
        example:
          "BUSCARX para traer precio unitario desde catálogo de productos.",
        exercise:
          "Arma un resumen de ventas por mes con FILTRAR + SUMAR.SI.CONJUNTO.",
      },
      {
        title: "Módulo 3 — Tablas dinámicas y gráficos",
        level: "Intermedio",
        topics: [
          "Tablas dinámicas: campos, agrupación, segmentos",
          "Campos calculados y % del total",
          "Gráficos recomendados y combo",
        ],
        example:
          "Pivot de ventas por región y trimestre con segmentador de canal.",
        exercise:
          "Dashboard en una hoja: 1 pivot, 2 gráficos y 2 segmentos vinculados.",
      },
      {
        title: "Módulo 4 — Automatización ligera",
        level: "Intermedio",
        topics: [
          "Power Query: combinar y anexar archivos",
          "Introducción a macros / Office Scripts (conceptos)",
          "Plantillas reutilizables para reporting",
        ],
        example:
          "Anexar 12 CSV mensuales en una sola consulta.",
        exercise:
          "Automatiza la consolidación de 3 archivos y actualiza el pivot con un clic.",
      },
    ],
  },
  {
    id: "ia",
    name: "Inteligencia Artificial",
    level: "Básico",
    duration: "5 semanas · ~4 h/semana",
    summary:
      "Fundamentos de IA aplicada al trabajo con datos: prompts, flujos y uso responsable.",
    icon: "assets/icons/ia.svg",
    accent: "ia",
    modules: [
      {
        title: "Módulo 1 — Conceptos y panorama",
        level: "Básico",
        topics: [
          "Qué es ML vs IA generativa (visión general)",
          "Datos, etiquetas y sesgos: introducción práctica",
          "Casos de uso en analítica y operaciones",
        ],
        example:
          "Clasificar tickets de soporte vs generar un resumen ejecutivo.",
        exercise:
          "Identifica 3 procesos de tu área donde un modelo o un LLM aportaría valor (y riesgos).",
      },
      {
        title: "Módulo 2 — Prompts efectivos para análisis",
        level: "Básico",
        topics: [
          "Estructura de prompt: rol, contexto, formato, restricciones",
          "Extracción y limpieza asistida de texto tabular",
          "Verificación humana: alucinaciones y trazabilidad",
        ],
        example:
          "Prompt que convierte notas de reunión en tabla de acciones (CSV).",
        exercise:
          "Diseña un prompt reutilizable para resumir un informe de KPIs en 5 viñetas.",
      },
      {
        title: "Módulo 3 — Flujos con datos",
        level: "Básico",
        topics: [
          "Asistentes para fórmulas, DAX o SQL (como apoyo, no sustituto)",
          "Clasificación y etiquetado asistido",
          "Privacidad: qué no enviar a servicios externos",
        ],
        example:
          "Pedir revisión de una medida DAX y validar el resultado en Power BI.",
        exercise:
          "Usa un asistente para proponer una fórmula Excel; comprueba el resultado con datos de prueba.",
      },
      {
        title: "Módulo 4 — Ética y siguientes pasos",
        level: "Básico",
        topics: [
          "Uso responsable y cumplimiento básico",
          "Documentar supuestos y límites del modelo",
          "Hoja de ruta hacia ML introductorio (opcional)",
        ],
        example:
          "Checklist de revisión antes de publicar un insight asistido por IA.",
        exercise:
          "Redacta una política corta de uso de IA para tu equipo (1 página).",
      },
    ],
  },
];
