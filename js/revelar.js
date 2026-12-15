// Muestra un componente solo cuando sus hojas de estilo ya cargaron.
// Así, al recargar, no se ve un instante el texto sin estilos (enlaces sin formato).
// esperarCarga: además de los estilos, espera a que la página termine de cargar (para el pie).
function revelarCuandoEstilo(host, root, esperarCarga = false) {
    const hojas = [...root.querySelectorAll('link[rel="stylesheet"]')];
    let pendientes = hojas.length;
    const mostrar = () => host.classList.add('is-ready');
    const listo = () => {
        if (esperarCarga && document.readyState !== 'complete') {
            window.addEventListener('load', mostrar, { once: true });
        } else {
            mostrar();
        }
    };
    if (pendientes === 0) return listo();
    const uno = () => { if (--pendientes === 0) listo(); };
    hojas.forEach((hoja) => {
        if (hoja.sheet) uno();
        else {
            hoja.addEventListener('load', uno, { once: true });
            hoja.addEventListener('error', uno, { once: true });
        }
    });
    // Respaldo: si una hoja tarda demasiado, se muestra igualmente
    setTimeout(listo, 1500);
}
