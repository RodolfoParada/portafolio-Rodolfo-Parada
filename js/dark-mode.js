class ModoOscuro extends HTMLElement {
  constructor() {
    super();
    this.isDarkMode = false;
    this.tooltipInstance = null;
  }

  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="assets/vendor/bootstrap/css/bootstrap.min.css">
    
      <button class="toggle-button"
        type="button"
        aria-label="Cambiar a modo oscuro"
        data-bs-toggle="tooltip"
        title="Modo Oscuro">🌙</button>
    `;

    const toggleButton = this.querySelector('.toggle-button');

    // Leer estado guardado en localStorage
    const savedMode = localStorage.getItem('modo-oscuro');
    if (savedMode === 'true') {
      this.isDarkMode = true;
      this.toggleDarkMode();
    }

    this.tooltipInstance = new bootstrap.Tooltip(toggleButton);

    toggleButton.addEventListener('click', () => {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem('modo-oscuro', this.isDarkMode);
      this.toggleDarkMode();
    });
  }

  toggleDarkMode() {
    const toggleButton = this.querySelector('.toggle-button');

    // Eliminar tooltip anterior (necesario para que actualice el title)
    if (this.tooltipInstance) {
      this.tooltipInstance.dispose();
    }

    // Los colores de cada modo los define css/dark-mode.css; no se fijan por estilo en línea
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
      toggleButton.textContent = '☀️';
      toggleButton.setAttribute('title', 'Modo Claro');
      toggleButton.setAttribute('aria-label', 'Cambiar a modo claro');
    } else {
      document.body.classList.remove('dark-mode');
      toggleButton.textContent = '🌙';
      toggleButton.setAttribute('title', 'Modo Oscuro');
      toggleButton.setAttribute('aria-label', 'Cambiar a modo oscuro');
    }

    // Volver a crear el tooltip con el nuevo título
    this.tooltipInstance = new bootstrap.Tooltip(toggleButton);
  }
}

customElements.define("mi-modo-oscuro", ModoOscuro);
