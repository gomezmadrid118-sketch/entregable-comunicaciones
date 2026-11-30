const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {
    const isCollapsed = sidebar.classList.toggle("collapsed");
    menuToggle.setAttribute("aria-expanded", String(!isCollapsed));
    menuToggle.setAttribute(
        "aria-label",
        isCollapsed ? "Mostrar navegación" : "Ocultar navegación"
    );
});