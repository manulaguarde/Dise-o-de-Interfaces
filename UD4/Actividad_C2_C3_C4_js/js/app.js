
console.log("app.js conectado");

const header = document.querySelector("#encabezado");
const tarjetas = document.querySelectorAll(".tarjeta");
console.log(`${tarjetas.length}`);

let h1 = document.querySelector(".titulo");
h1.addEventListener("click", cambiaTitulo);

function cambiaTitulo() {
    h1.textContent = "Has cambiado el título";
}


let botonTarjeta = document.querySelectorAll(".btn-cambiar");

botonTarjeta.forEach(boton => {
    boton.addEventListener("click", () => {
        boton.parentElement.classList.toggle("destacado");
    });
});


const btnAccion = document.querySelector("#btn-accion");
const textoHover = document.querySelector("#texto-hover");


function alternarColorHeader() {
    header.classList.toggle("destacado");
}

btnAccion.addEventListener("click", alternarColorHeader);

textoHover.addEventListener("mouseover", () => {
    textoHover.textContent = "¡Has pasado el ratón por encima!";
    textoHover.style.color = "blue";
});


const btnHamburguesa = document.querySelector(".btn-hamburguesa");
const menu = document.querySelector(".menu");

btnHamburguesa.addEventListener("click", () => {
    menu.classList.toggle("abierto");
});


const detalles = document.querySelectorAll(".faq details");

detalles.forEach(detalleActual => {
    detalleActual.addEventListener("toggle", () => {
        if (detalleActual.open) {
            detalles.forEach(otroDetalle => {
                if (otroDetalle !== detalleActual) {
                    otroDetalle.open = false;
                }
            });
        }
    });
});