let botonEnviar = document.querySelector('.botones[type="submit"]');
let mensaje = document.querySelector("#mensajeReserva");
let formulario = document.querySelector(".formulario");

botonEnviar.onclick = function () {
    
    formulario.style.display = "none";
    mensaje.style.display = "block"; 
    return false;
};

