/* js para el boton de la página index */
let botonLeerMas = document.querySelector("#botonLeerMas");
let textoExtra = document.querySelector("#textoExtra");

// Si el botón existe en esta página, se activa
if (botonLeerMas != null) {
    botonLeerMas.onclick = function () {
        if (textoExtra.hidden == true) {
            // está oculto: lo muestra
            textoExtra.hidden = false;
            botonLeerMas.textContent = "Leer menos";
        } else {
            // está visible: lo oculta
            textoExtra.hidden = true;
            botonLeerMas.textContent = "Leer más";
        }
    };
}


/* js para el formulario de la pagina reserevas */
let formularioReserva = document.querySelector(".formulario form");
let mensaje = document.querySelector("#mensajeReserva");
let formulario = document.querySelector(".formulario");
let noel = document.querySelector("#noel");

// Si el formulario existe en esta página, se activa
if (formularioReserva != null) {
    // Se ejecuta solo si el formulario pasa las validaciones de HTML5
    formularioReserva.onsubmit = function () {
        // oculta el formulario
        formulario.style.display = "none";
        // muestra la imagen con transición (la clase show pone opacity: 1)
        mensaje.classList.add("mostrar");
        // Añade la clase mover noel a la imagen de noel
        noel.classList.add("moverNoel");
        // evita que la página se recargue y que se envíe al servidor
        return false;
    };
}


// validacion para el dia let inputFecha = document.querySelector("#fecha");
let inputFecha = document.querySelector("#fecha");
if (inputFecha) {
    inputFecha.onchange = function () {
        let dia = new Date(this.value + "T00:00:00").getDay();
        if (dia === 1) {
            alert("Los lunes el restaurante está cerrado.");
            this.value = "";
        }
    };
}