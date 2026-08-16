/**
 * Autenticación con Google Identity Services (estructura de integración).
 *
 * Estado actual:
 * - El flujo de cliente está preparado.
 * - NO está operativo sin GOOGLE_CLIENT_ID válido en js/config.js
 *   y sin orígenes OAuth configurados en Google Cloud Console.
 * - La sesión se guarda solo en localStorage (demo). Un backend debe
 *   verificar el ID token antes de conceder acceso real.
 *
 * Pasos externos necesarios:
 * 1. Crear proyecto en Google Cloud Console.
 * 2. Habilitar Google Identity / OAuth consent screen.
 * 3. Crear credencial OAuth 2.0 (tipo Aplicación web) → Client ID.
 * 4. Añadir orígenes JavaScript autorizados (localhost y dominio de producción).
 * 5. Pegar el Client ID en SITE_CONFIG.google.clientId y poner enabled: true.
 * 6. (Recomendado) Endpoint backend que valide el token con Google tokeninfo
 *    o librerías oficiales y cree la sesión del servidor.
 */
const Auth = (() => {
  const STORAGE_KEY = "datalab_auth_demo";

  function isConfigured() {
    const id = SITE_CONFIG.google.clientId;
    return (
      SITE_CONFIG.google.enabled === true &&
      typeof id === "string" &&
      id.length > 10 &&
      id !== "GOOGLE_CLIENT_ID"
    );
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveSession(user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    document.dispatchEvent(new CustomEvent("auth:change", { detail: user }));
  }

  function clearSession() {
    localStorage.removeItem(STORAGE_KEY);
    document.dispatchEvent(new CustomEvent("auth:change", { detail: null }));
  }

  /**
   * Callback GIS cuando el usuario completa el consentimiento.
   * En producción: enviar credential (JWT) al backend para verificación.
   */
  function handleCredentialResponse(response) {
    if (!response || !response.credential) {
      setStatus("No se recibió credencial de Google.", "warn");
      return;
    }

    // Decodificación solo para UI demo — NO sustituye verificación en servidor.
    const payload = decodeJwtPayload(response.credential);
    const user = {
      name: payload.name || "Usuario Google",
      email: payload.email || "",
      picture: payload.picture || "",
      provider: "google",
      demoNote:
        "Sesión de demostración en el navegador. Verifica el ID token en tu backend.",
      idToken: response.credential,
    };

    saveSession(user);
    setStatus(
      `Sesión iniciada (demo): ${user.name}. Recuerda validar el token en el servidor.`,
      "ok"
    );
    closeModal();
  }

  function decodeJwtPayload(token) {
    try {
      const part = token.split(".")[1];
      const json = atob(part.replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(json);
    } catch {
      return {};
    }
  }

  function setStatus(message, type) {
    const el = document.getElementById("auth-status");
    if (!el) return;
    el.className = `auth-status ${type || ""}`.trim();
    el.textContent = message;
  }

  function openModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function renderGoogleButton() {
    const container = document.getElementById(SITE_CONFIG.google.buttonContainerId);
    if (!container) return;

    if (!isConfigured()) {
      container.innerHTML = "";
      setStatus(
        "Google Sign-In no está operativo: configura GOOGLE_CLIENT_ID en js/config.js, activa google.enabled y registra el origen en Google Cloud Console. Luego carga el script GIS.",
        "warn"
      );
      return;
    }

    if (typeof google === "undefined" || !google.accounts?.id) {
      setStatus(
        "Script de Google Identity Services no cargado. Incluye https://accounts.google.com/gsi/client",
        "warn"
      );
      return;
    }

    google.accounts.id.initialize({
      client_id: SITE_CONFIG.google.clientId,
      callback: handleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    google.accounts.id.renderButton(container, {
      theme: "outline",
      size: "large",
      text: "signin_with",
      shape: "pill",
      width: 320,
    });

    setStatus("Listo para iniciar sesión con Google.", "ok");
  }

  function updateChrome() {
    const session = getSession();
    const chip = document.getElementById("user-chip");
    const loginBtn = document.getElementById("btn-login");
    const logoutBtn = document.getElementById("btn-logout");

    if (chip) {
      if (session) {
        chip.classList.add("visible");
        const img = chip.querySelector("img");
        const name = chip.querySelector("[data-user-name]");
        if (img && session.picture) img.src = session.picture;
        if (name) name.textContent = session.name;
      } else {
        chip.classList.remove("visible");
      }
    }

    if (loginBtn) loginBtn.hidden = !!session;
    if (logoutBtn) logoutBtn.hidden = !session;
  }

  function init() {
    document.querySelectorAll("[data-open-auth]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal();
        renderGoogleButton();
      });
    });

    document.querySelectorAll("[data-close-auth]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    const logoutBtn = document.getElementById("btn-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        clearSession();
        setStatus("Sesión cerrada.", "ok");
      });
    }

    document.addEventListener("auth:change", updateChrome);
    updateChrome();

    // Si GIS ya está en la página y está configurado, inicializa en silencio.
    if (isConfigured() && typeof google !== "undefined") {
      try {
        google.accounts.id.initialize({
          client_id: SITE_CONFIG.google.clientId,
          callback: handleCredentialResponse,
        });
      } catch (err) {
        console.warn("GIS init:", err);
      }
    }
  }

  return {
    init,
    openModal,
    closeModal,
    getSession,
    isConfigured,
    clearSession,
  };
})();
