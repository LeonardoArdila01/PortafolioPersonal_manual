// 1. Mensaje de prueba en la consola del navegador
console.log("JavaScript conectado correctamente");

// 2. Obtener el año actual de la computadora/navegador
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();

// 3. Buscar el elemento <span id="anio"> en el html
const elementoAnio = document.getElementById("anio");

// 4. Cambiar el texto de ese elemento por el año actual
elementoAnio.textContent = anioActual;

// 5. Manejo del formulario de contacto

const formulario = document.getElementById("formulario-contacto");
const inputNombre = document.getElementById("nombre");
const estadoFormulario = document.getElementById("estado-formulario");

formulario.addEventListener("submit", function (evento) {
    // Evita que la páina se recargue al enviar
    evento.preventDefault();

    // Leer lo que escribió el usuario y quitar espacios al inicio/final
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        estadoFormulario.textContent = "Por favor, escribe tu nombre.";
        estadoFormulario.classList.remove("exito");
        estadoFormulario.classList.add("error");
        return;
    }
    if (/\d/.test(nombre)) {
        estadoFormulario.textContent = "El nombre no puede contener números.";
        estadoFormulario.classList.remove("exito");
        estadoFormulario.classList.add("error");
        return;
    }

    estadoFormulario.textContent = `¡Gracias, ${nombre}! Tu mensaje fue recibido (simulación local).`;
    estadoFormulario.classList.remove("error");
    estadoFormulario.classList.add("exito");

    // Limpiar los campos del formulario
    formulario.reset();
});

// 6. Botón de Modo Claro / Modo Oscuro con memoria (localStorage)
const botonTema = document.getElementById("boton-tema");
const temaGuardado = localStorage.getItem("tema");

if (temaGuardado === "claro") {
    document.body.classList.add("tema-claro");
    botonTema.textContent = "🌙 Modo oscuro";
}

botonTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-claro");

    const esTemaClaro = document.body.classList.contains("tema-claro");

    if (esTemaClaro) {
        botonTema.textContent = "🌙 Modo oscuro";
        localStorage.setItem("tema", "claro");
    } else {
        botonTema.textContent = "☀️ Modo claro";
        localStorage.setItem("tema", "oscuro");
        }
});