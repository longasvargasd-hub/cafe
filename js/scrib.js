// Seleccionamos el contador y todos los botones "Comprar"
const contador = document.getElementById("contador");
const botonesComprar = document.querySelectorAll(".btn:not(.btn-outline)");

// Inicializamos el contador en 0
let totalProductos = 0;

// Recorremos todos los botones "Comprar" y les agregamos evento de clic
botonesComprar.forEach(boton => {
  boton.addEventListener("click", (e) => {
    e.preventDefault(); // Evita que se recargue la página por el <a href="#">
    totalProductos++;
    contador.textContent = totalProductos;
  });
});

// Menú hamburguesa
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navegacion');

toggle.addEventListener('click', () => {
  nav.classList.toggle('activa');
});