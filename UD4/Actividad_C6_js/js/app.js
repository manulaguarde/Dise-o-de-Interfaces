
const header = document.querySelector("#encabezado");
const tarjetas = document.querySelectorAll(".tarjeta");
console.log(`Número de tarjetas: ${tarjetas.length}`);


const h1 = document.querySelector(".titulo");
h1.addEventListener("click", cambiaTitulo);
function cambiaTitulo() {
    h1.textContent = "Has cambiado el título";
}


const botonTarjeta = document.querySelectorAll(".btn-cambiar");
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


const botonesTab = document.querySelectorAll(".tab");
const panelesTab = document.querySelectorAll(".panel-tab");
botonesTab.forEach(boton => {
    boton.addEventListener("click", () => {
        // Quitamos la clase activa de todos los botones y ocultamos todos los paneles.
        botonesTab.forEach(tab => {
            tab.classList.remove("activa");
            tab.setAttribute("aria-selected", "false");
        });
        panelesTab.forEach(panel => panel.classList.remove("visible"));

        // Activamos el botón pulsado y mostramos el panel cuyo id coincide con data-tab.
        boton.classList.add("activa");
        boton.setAttribute("aria-selected", "true");
        document.getElementById(boton.dataset.tab).classList.add("visible");
    });
});


const imagenes = [
    { ruta: "img/producto1.svg", nombre: "Auriculares" },
    { ruta: "img/producto2.svg", nombre: "Mochila" },
    { ruta: "img/producto3.svg", nombre: "Cámara" }
];
let indiceActual = 0; 
const visor = document.getElementById("visor");
const textoImagen = document.getElementById("texto-imagen");


function mostrarImagen(indice) {
    visor.src = imagenes[indice].ruta;
    visor.alt = imagenes[indice].nombre;
    textoImagen.textContent = imagenes[indice].nombre;
}


document.querySelector(".btn-siguiente").addEventListener("click", () => {
    indiceActual = (indiceActual + 1) % imagenes.length;
    mostrarImagen(indiceActual);
});


document.querySelector(".btn-anterior").addEventListener("click", () => {
    indiceActual = (indiceActual - 1 + imagenes.length) % imagenes.length;
    mostrarImagen(indiceActual);
});


const formulario = document.querySelector("#formulario-contacto");
const inputEmail = document.querySelector("#email");
const errorEmail = document.querySelector("#error-email");

formulario.addEventListener("submit", (e) => {
    e.preventDefault(); 

   
    if (!inputEmail.value.includes("@")) {
        errorEmail.textContent = "El correo electrónico debe contener un @";
    } else {
        errorEmail.textContent = "";

        
        if (formulario.checkValidity()) {
            alert("Formulario enviado correctamente");
            formulario.reset();
        } else {
            formulario.reportValidity(); 
        }
    }
});