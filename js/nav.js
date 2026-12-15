class Navegacion extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="assets/vendor/bootstrap/css/bootstrap.min.css">
      <link rel="stylesheet" href="./css/nav.css?v=20261215c"/>
      <link rel="stylesheet" href="./css/dark-mode.css?v=20261008c"/>

      <nav class="site-navbar" aria-label="Navegación principal">
        <div class="nav-inner">
          <a class="site-brand" href="#/" data-link aria-label="Rodolfo Parada, inicio">
            <span class="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <path d="m11 9-7 7 7 7M21 9l7 7-7 7M19 5l-6 22"/>
              </svg>
            </span>
            <span class="brand-copy">
              <strong>Rodolfo Parada</strong>
              <small>DESARROLLADOR FULL STACK</small>
            </span>
          </a>

          <div class="nav-menu" id="menu">
            <button class="menu-close" id="btn-cerrar" type="button" aria-label="Cerrar menú">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
            </button>
            <ul class="nav-links">
              <li><a class="nav-link" href="#/" data-link>Sobre mí</a></li>
              <li><a class="nav-link" href="#/experiencia" data-link>Experiencia</a></li>
              <li><a class="nav-link" href="#/formacion" data-link>Formación</a></li>
              <li><a class="nav-link" href="#/proyectos" data-link>Proyectos</a></li>
            </ul>
            <a class="contact-link contact-link--mobile" href="https://www.linkedin.com/in/rodolfoparada/"
              target="_blank" rel="noopener noreferrer">
              Hablemos
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </a>
          </div>

          <div class="nav-actions">
            <mi-modo-oscuro></mi-modo-oscuro>
            <a class="contact-link contact-link--desktop" href="https://www.linkedin.com/in/rodolfoparada/"
              target="_blank" rel="noopener noreferrer">
              Hablemos
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9"/>
              </svg>
            </a>
            <button class="menu-toggle" id="btn-toggle" type="button"
              aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <div class="menu-backdrop" id="fondo"></div>
      </nav>
    `;
    revelarCuandoEstilo(this, this.shadowRoot);

    const toggleBtn = this.shadowRoot.getElementById("btn-toggle");
    const menu = this.shadowRoot.getElementById("menu");

    this.routeChangeHandler = () => this.updateActiveLink();
    window.addEventListener("hashchange", this.routeChangeHandler);
    this.updateActiveLink();

    const fondo = this.shadowRoot.getElementById("fondo");
    const abrir = () => {
      menu.classList.add("is-open");
      fondo.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Cerrar menú");
    };
    const cerrar = () => {
      menu.classList.remove("is-open");
      fondo.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Abrir menú");
    };
    toggleBtn.addEventListener("click", () => (menu.classList.contains("is-open") ? cerrar() : abrir()));
    this.shadowRoot.getElementById("btn-cerrar").addEventListener("click", cerrar);
    fondo.addEventListener("click", cerrar);

    this.shadowRoot.querySelectorAll("[data-link]").forEach((link) => {
      link.addEventListener("click", async (event) => {
        event.preventDefault();
        this.marcarActivo(link.getAttribute("href"));
        const { router } = await import("./router.js");
        router.navigate(link.getAttribute("href"));
        cerrar();
      });
    });
  }

  disconnectedCallback() {
    if (this.routeChangeHandler) {
      window.removeEventListener("hashchange", this.routeChangeHandler);
    }
  }

  updateActiveLink() {
    const links = this.shadowRoot.querySelectorAll(".nav-link");
    const currentRoute = window.location.hash || "#/";
    const hasMatchingRoute = [...links].some((link) => link.getAttribute("href") === currentRoute);
    this.marcarActivo(hasMatchingRoute ? currentRoute : "#/");
  }

  // Marca la pestaña de la ruta indicada; se llama también al hacer clic, antes de cambiar el hash
  marcarActivo(activeRoute) {
    const links = this.shadowRoot.querySelectorAll(".nav-link");
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === activeRoute;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }
}

customElements.define("mi-navegacion", Navegacion);
