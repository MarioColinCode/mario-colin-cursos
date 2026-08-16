/**
 * Lógica principal de la landing: marca, cursos, temarios y contacto.
 * Lee valores editables desde SITE_CONFIG (js/config.js).
 */
(function () {
  function applyBrand() {
    const name = SITE_CONFIG.companyName;
    document.querySelectorAll("[data-company-name]").forEach((el) => {
      el.textContent = name;
    });

    document.querySelectorAll("[data-company-tagline]").forEach((el) => {
      el.textContent = SITE_CONFIG.tagline;
    });

    if (SITE_CONFIG.valueProp) {
      document.querySelectorAll("[data-value-prop]").forEach((el) => {
        el.textContent = `${SITE_CONFIG.valueProp}. Capacitación práctica para analizar datos y aplicar IA con criterio.`;
      });
    }

    document.querySelectorAll("[data-logo]").forEach((img) => {
      img.src = SITE_CONFIG.logo.path;
      img.alt = SITE_CONFIG.logo.alt || `Logotipo de ${name}`;
    });

    document.querySelectorAll("[data-logo-mark]").forEach((img) => {
      img.src = SITE_CONFIG.logo.markPath || SITE_CONFIG.logo.faviconPath;
      img.alt = "";
    });

    const title = document.querySelector("title");
    if (title && !title.dataset.locked) {
      title.textContent = `${name} · Cursos en línea de datos e IA`;
    }
  }

  function applyContact() {
    const c = SITE_CONFIG.contact;

    const phoneLink = document.getElementById("contact-phone");
    if (phoneLink) {
      phoneLink.textContent = c.phone;
      phoneLink.href = c.phoneHref.includes("NUMERO_CELULAR")
        ? "#"
        : c.phoneHref;
    }

    const emailLink = document.getElementById("contact-email");
    if (emailLink) {
      emailLink.textContent = c.email;
      emailLink.href = c.email.includes("NOMBRE_EMPRESA") ? "#" : c.emailHref;
    }

    const hours = document.getElementById("contact-hours");
    if (hours) hours.textContent = c.hours;

    const location = document.getElementById("contact-location");
    if (location) location.textContent = c.location;

    const social = SITE_CONFIG.social;
    document.querySelectorAll("[data-social]").forEach((a) => {
      const key = a.getAttribute("data-social");
      const url = social[key];
      if (!url || url === "#") {
        a.hidden = true;
        a.href = "#";
        a.setAttribute("aria-disabled", "true");
      } else {
        a.hidden = false;
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.removeAttribute("aria-disabled");
      }
    });
  }

  function applyCtaLabels() {
    document.querySelectorAll("[data-cta='primary']").forEach((el) => {
      el.textContent = SITE_CONFIG.cta.primary;
    });
    document.querySelectorAll("[data-cta='secondary']").forEach((el) => {
      el.textContent = SITE_CONFIG.cta.secondary;
    });
    document.querySelectorAll("[data-cta='enroll']").forEach((el) => {
      el.textContent = SITE_CONFIG.cta.enroll;
    });
  }

  function renderCourses() {
    const grid = document.getElementById("course-grid");
    if (!grid || typeof COURSES === "undefined") return;

    grid.innerHTML = COURSES.map(
      (course) => `
      <a class="course-tile" data-accent="${course.accent}" href="#temarios" data-course-link="${course.id}">
        <span class="accent-bar" aria-hidden="true"></span>
        <div class="course-visual${course.image ? "" : " course-visual--icon"}">
          <img
            src="${course.image || course.icon}"
            alt="${course.image ? course.imageAlt : ""}"
            width="${course.image ? 1200 : 80}"
            height="${course.image ? 800 : 80}"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="course-body">
          <div class="course-meta">
            <span class="chip">${course.level}</span>
            <span class="chip">${course.duration}</span>
          </div>
          <h3>${course.name}</h3>
          <p>${course.summary}</p>
          <span class="course-link-label" aria-hidden="true">Ver temario <span>→</span></span>
        </div>
      </a>`
    ).join("");

    grid.querySelectorAll("[data-course-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const id = link.getAttribute("data-course-link");
        selectSyllabusTab(id);
      });
    });
  }

  function renderSyllabus() {
    const tabs = document.getElementById("syllabus-tabs");
    const panels = document.getElementById("syllabus-panels");
    if (!tabs || !panels || typeof COURSES === "undefined") return;

    tabs.innerHTML = COURSES.map(
      (c, i) => `
      <button type="button" class="tab-btn" role="tab"
        id="tab-${c.id}" aria-controls="panel-${c.id}"
        aria-selected="${i === 0}" data-tab="${c.id}">
        ${c.name}
      </button>`
    ).join("");

    panels.innerHTML = COURSES.map(
      (c, i) => `
      <div class="syllabus-panel" role="tabpanel" id="panel-${c.id}"
        aria-labelledby="tab-${c.id}" ${i === 0 ? "" : "hidden"}>
        <div class="module-list">
          ${c.modules
            .map(
              (m) => `
            <article class="module">
              <h4>${m.title}</h4>
              <div class="module-level">${m.level}</div>
              <ul>${m.topics.map((t) => `<li>${t}</li>`).join("")}</ul>
              <div class="module-block">
                <strong>Ejemplo</strong>
                <p>${m.example}</p>
              </div>
              <div class="module-block">
                <strong>Ejercicio</strong>
                <p>${m.exercise}</p>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </div>`
    ).join("");

    tabs.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => selectSyllabusTab(btn.getAttribute("data-tab")));
    });
  }

  function selectSyllabusTab(id) {
    document.querySelectorAll("#syllabus-tabs [data-tab]").forEach((btn) => {
      const on = btn.getAttribute("data-tab") === id;
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".syllabus-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${id}`;
    });
  }

  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.querySelectorAll('.nav-links a[href^="#"]').forEach((a) => {
      a.addEventListener("click", () => nav?.classList.remove("open"));
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const course = String(data.get("course") || "");
      const note = document.getElementById("form-feedback");

      // Front-only: aquí conectarías un endpoint o servicio de correo.
      if (note) {
        note.textContent = `Gracias${name ? `, ${name}` : ""}. Hemos registrado tu interés en «${course || "cursos"}» (demo local). Conecta este formulario a tu backend o CRM para envíos reales.`;
      }
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyBrand();
    applyContact();
    applyCtaLabels();
    renderCourses();
    renderSyllabus();
    initNav();
    initContactForm();
    if (typeof Auth !== "undefined") Auth.init();
  });
})();
