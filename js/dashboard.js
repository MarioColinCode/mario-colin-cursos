/**
 * Dashboard de clientes — DATOS DE EJEMPLO (DEMO).
 * No representan clientes reales. Sustituye por API/backend en producción.
 */
(function () {
  /** Marcados explícitamente como demostración */
  const DEMO_CLIENTS = [
    {
      id: "DEMO-001",
      name: "[DEMO] Ana Ruiz",
      email: "ana.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "Power BI",
      status: "activo",
      enrolledAt: "2026-06-12",
      notes: "Ejemplo — interesado en DAX intermedio",
    },
    {
      id: "DEMO-002",
      name: "[DEMO] Luis Ortega",
      email: "luis.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "Tableau",
      status: "prospecto",
      enrolledAt: "2026-07-01",
      notes: "Ejemplo — solicitó información vía web",
    },
    {
      id: "DEMO-003",
      name: "[DEMO] María Chen",
      email: "maria.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "Excel",
      status: "activo",
      enrolledAt: "2026-05-20",
      notes: "Ejemplo — corporativo (3 plazas)",
    },
    {
      id: "DEMO-004",
      name: "[DEMO] Jorge Vidal",
      email: "jorge.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "IA",
      status: "inactivo",
      enrolledAt: "2026-03-08",
      notes: "Ejemplo — completó módulo 2",
    },
    {
      id: "DEMO-005",
      name: "[DEMO] Sofía Méndez",
      email: "sofia.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "Power BI",
      status: "prospecto",
      enrolledAt: "2026-08-02",
      notes: "Ejemplo — CTA Inscribirme",
    },
    {
      id: "DEMO-006",
      name: "[DEMO] Equipo Norte SA",
      email: "capacitacion.demo@ejemplo.com",
      phone: "NUMERO_CELULAR",
      course: "Tableau",
      status: "activo",
      enrolledAt: "2026-04-15",
      notes: "Ejemplo — cuenta empresarial demo",
    },
  ];

  function applyBrand() {
    document.querySelectorAll("[data-company-name]").forEach((el) => {
      el.textContent = SITE_CONFIG.companyName;
    });
    document.querySelectorAll("[data-logo]").forEach((img) => {
      img.src = SITE_CONFIG.logo.path;
      img.alt = SITE_CONFIG.logo.alt;
    });
    document.querySelectorAll("[data-logo-mark]").forEach((img) => {
      img.src = SITE_CONFIG.logo.markPath || SITE_CONFIG.logo.faviconPath;
      img.alt = "";
    });
  }

  function computeKpis(rows) {
    const total = rows.length;
    const activos = rows.filter((r) => r.status === "activo").length;
    const prospectos = rows.filter((r) => r.status === "prospecto").length;
    const cursos = new Set(rows.map((r) => r.course)).size;
    return { total, activos, prospectos, cursos };
  }

  function renderKpis(rows) {
    const k = computeKpis(rows);
    const map = {
      "kpi-total": k.total,
      "kpi-activos": k.activos,
      "kpi-prospectos": k.prospectos,
      "kpi-cursos": k.cursos,
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    });
  }

  function renderTable(rows) {
    const tbody = document.getElementById("clients-tbody");
    if (!tbody) return;

    if (!rows.length) {
      tbody.innerHTML =
        '<tr><td colspan="7">No hay resultados con los filtros actuales.</td></tr>';
      return;
    }

    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.email}</td>
        <td>${r.course}</td>
        <td><span class="status ${r.status}">${r.status}</span></td>
        <td>${r.enrolledAt}</td>
        <td>${r.notes}</td>
      </tr>`
      )
      .join("");
  }

  function getFilters() {
    const q = (document.getElementById("filter-q")?.value || "")
      .trim()
      .toLowerCase();
    const status = document.getElementById("filter-status")?.value || "all";
    const course = document.getElementById("filter-course")?.value || "all";
    return { q, status, course };
  }

  function filterRows() {
    const { q, status, course } = getFilters();
    return DEMO_CLIENTS.filter((r) => {
      const matchQ =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      const matchStatus = status === "all" || r.status === status;
      const matchCourse = course === "all" || r.course === course;
      return matchQ && matchStatus && matchCourse;
    });
  }

  function refresh() {
    const rows = filterRows();
    renderKpis(DEMO_CLIENTS);
    renderTable(rows);
  }

  function gateAccess() {
    const note = document.getElementById("auth-gate-note");
    const session = typeof Auth !== "undefined" ? Auth.getSession() : null;
    if (note) {
      if (session) {
        note.textContent = `Sesión demo: ${session.name} (${session.email}). El acceso real al dashboard debe protegerse en el backend.`;
      } else {
        note.textContent =
          "No hay sesión. Puedes explorar el dashboard en modo demo. Para producción, exige Google Sign-In verificado en servidor.";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrand();
    gateAccess();
    refresh();

    ["filter-q", "filter-status", "filter-course"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", refresh);
      document.getElementById(id)?.addEventListener("change", refresh);
    });

    document.getElementById("btn-export-demo")?.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(DEMO_CLIENTS, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "clientes-DEMO.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    if (typeof Auth !== "undefined") Auth.init();
  });
})();
