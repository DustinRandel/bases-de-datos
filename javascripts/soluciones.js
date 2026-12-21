/* Soluciones ocultas por defecto: un botón las muestra u oculta (la preferencia no se guarda). */
document.addEventListener("DOMContentLoaded", function () {
  var bloque = document.querySelector(".soluciones");
  if (!bloque) return;
  var boton = document.createElement("button");
  boton.type = "button";
  boton.className = "md-button boton-soluciones";
  boton.setAttribute("aria-expanded", "false");
  boton.textContent = "Mostrar soluciones";
  boton.addEventListener("click", function () {
    var visible = document.body.classList.toggle("ver-soluciones");
    boton.setAttribute("aria-expanded", visible ? "true" : "false");
    boton.textContent = visible ? "Ocultar soluciones" : "Mostrar soluciones";
  });
  bloque.parentNode.insertBefore(boton, bloque);
});
