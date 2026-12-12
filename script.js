























// Seleccionar el formulario
const formulario = document.getElementById("formulario-contacto");

// Seleccionar el espacio para mostrar la respuesta
const respuesta = document.getElementById("respuesta");

//Detectar cuando alguien envia el formulario
formulario.addEventListener("submit", function(event){  

// Evitar que la pagina se recargue
event.preventDefault();

// Obtener los datos del cliente
const nombreCliente = document.getElementById("nombre").value.trim();
const correo = document.getElementById("email").value;
const telefono = document.getElementById("telefono").value;
const servicio = document.getElementById("servicio").value;
const mensaje = document.getElementById("mensaje").value.trim();

if (nombreCliente === "" || mensaje === "")
{respuesta.textContent = "Por favor, completa todos los campos.";
    return;
}


// Mostrar una respuesta personalizada

respuesta.textContent = "Gracias, " + nombreCliente + 
". Hemos recibido tu solicitud para: " + servicio + 
". Nos comunicaremos contigo al telefono: " + telefono;

// Mostrar informacion en la consola para practicar
console.log("Nombre: " + nombreCliente);
console.log("Correo: " + correo);
console.log("Telefono: " + telefono);
console.log("Servicio: " + servicio);
console.log("Mensaje: " + mensaje);


// Limpiar el formulario
formulario.reset();
});


/* ===== FUNCIONAMIENTO DEL SLIDER ==== */

// Seleccionar todas las diapositivas
const slides = document.querySelectorAll(".slide")

// Seleccionar los botones
const botonAnterior = document.querySelector(".slider-anterior");
const botonSiguiente = document.querySelector(".slider-siguiente");

// Comenzar en la primera imagen
let indiceActual = 0;

// Funcion para mostrar una diapositiva
function mostrarSlide(indice) {

    // Ocultartodas las diapositivas
    slides.forEach(function(slide){
        slide.classList.remove("activo");
});


// Mostrar la diapositiva seleccionada
slides[indice].classList.add("activo");
}
// Boton siguiente
botonSiguiente.addEventListener("click", function(){

    indiceActual++;

    // Volver a la primera pagina si llegamos al final
    if (indiceActual >= slides.length) {
        indiceActual = 0;
    }

    mostrarSlide(indiceActual);


// Boton anterior
botonAnterior.addEventListener("click", function(){

    indiceActual--
});

    // Ir a la ultima imagen si estamos en la primera
    if (indiceActual < 0){
        indiceActual = slides.length - 1;

    }

    mostrarSlide(indiceActual);
});

