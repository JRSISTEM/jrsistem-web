
const secciones = document.querySelectorAll(".seccion");
const enlacesMenu = document.querySelectorAll(".menu-link");
const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const seccionActual = document.getElementById("seccion-actual");

const nombres = {
    inicio: "Inicio",
    nosotros: "Nosotros",
    servicios: "Servicios",
    portafolio: "Portafolio",
    contacto: "Contacto"
};

function cerrarMenu() {
    sidebar.classList.remove("abierta");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
}

function mostrarSeccion(id) {

    if (!Object.hasOwn(nombres, id)) {
        id = "inicio";
    }

    secciones.forEach(seccion => {
        seccion.classList.toggle("activa", seccion.id === id);
    });

    enlacesMenu.forEach(enlace => {
        const activo = enlace.getAttribute("href") === "#" + id;

        enlace.classList.toggle("active", activo);

        if (activo) {
            enlace.setAttribute("aria-current", "page");
        } else {
            enlace.removeAttribute("aria-current");
        }
    });

    seccionActual.textContent = nombres[id];

    cerrarMenu();

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}

document.querySelectorAll('a[href^="#"]').forEach(enlace => {

    enlace.addEventListener("click", function(evento) {

        const id = this.getAttribute("href").substring(1);

        if (!Object.hasOwn(nombres, id)) {
            return;
        }

        evento.preventDefault();

        if (window.location.hash !== "#" + id) {
            history.pushState(null, "", "#" + id);
        }

        mostrarSeccion(id);
    });
});

menuToggle.addEventListener("click", () => {

    const abierto = sidebar.classList.toggle("abierta");

    menuToggle.setAttribute("aria-expanded", String(abierto));

    menuToggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );
});

document.addEventListener("click", evento => {

    if (
        !sidebar.contains(evento.target) &&
        !menuToggle.contains(evento.target)
    ) {
        cerrarMenu();
    }
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        cerrarMenu();
    }
});

window.addEventListener("hashchange", () => {
    mostrarSeccion(window.location.hash.substring(1));
});

mostrarSeccion(window.location.hash.substring(1) || "inicio");
