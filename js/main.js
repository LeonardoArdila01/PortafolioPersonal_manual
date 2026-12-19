// 1. Mensaje de prueba en la consola del navegador
console.log("JavaScript conectado correctamente");

// 2. Obtener el año actual de la computadora/navegador
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();

// 3. Buscar el elemento <span id="anio"> en el html
const elementoAnio = document.getElementById("anio");

// 4. Cambiar el texto de ese elemento por el año actual
elementoAnio.textContent = anioActual;

// 5. Manejo del formulario de contacto (envío real con FormSubmit y fetch)
const formulario = document.getElementById("formulario-contacto");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const inputAsunto = document.getElementById("asunto");
const inputMensaje = document.getElementById("mensaje");
const botonEnviar = formulario.querySelector("button[type='submit']");
const estadoFormulario = document.getElementById("estado-formulario");

function mostrarEstado(mensaje, tipo) {
    estadoFormulario.textContent = mensaje;
    estadoFormulario.classList.remove("exito", "error");
    if (tipo) {
        estadoFormulario.classList.add(tipo);
    }
}

formulario.addEventListener("submit", async function (evento) {
    // Evita que la página se recargue al enviar
    evento.preventDefault();

    // Leer lo que escribió el usuario y quitar espacios al inicio/final
    const nombre = inputNombre.value.trim();
    const email = inputEmail.value.trim();
    const asunto = inputAsunto.value.trim();
    const mensaje = inputMensaje.value.trim();

    if (nombre === "") {
        mostrarEstado("Por favor, escribe tu nombre.", "error");
        return;
    }

    if (/\d/.test(nombre)) {
        mostrarEstado("El nombre no puede contener números.", "error");
        return;
    }

    botonEnviar.disabled = true;
    botonEnviar.textContent = "Enviando...";
    mostrarEstado("Enviando mensaje...", "");

    try {
        const respuesta = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                access_key: "c4691b12-41a1-4337-b387-244de34866c8",
                name: nombre,
                email: email,
                subject: asunto || "Contacto desde el portafolio",
                message: mensaje
            })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.success) {
            throw new Error("No se pudo enviar el mensaje.");
        }

        mostrarEstado(`¡Gracias, ${nombre}! Tu mensaje fue enviado correctamente.`, "exito");
        formulario.reset();
    } catch (error) {
        mostrarEstado("Hubo un problema al enviar. Intenta de nuevo o escríbeme por correo.", "error");
    } finally {
        botonEnviar.disabled = false;
        botonEnviar.textContent = "Enviar mensaje";
    }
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

// 7. Menú hamburguesa responsive para móvil

const botonMenu = document.getElementById("boton-menu");
const menuNavegacion = document.getElementById("menu-navegacion");
const enlacesMenu = menuNavegacion.querySelectorAll("a");

function cerrarMenu() {
    menuNavegacion.classList.remove("abierto");
    botonMenu.textContent = "☰";
    botonMenu.setAttribute("aria-expanded", "false");
}

botonMenu.addEventListener("click", function(){
    menuNavegacion.classList.toggle("abierto");
    const estaAbierto = menuNavegacion.classList.contains("abierto");

    if (estaAbierto) {
        botonMenu.textContent = "X";
        botonMenu.setAttribute("aria-expanded", "true");
    } else {
        cerrarMenu();
    }
});

enlacesMenu.forEach(function (enlace){
    enlace.addEventListener("click", cerrarMenu);
});

// 8. Botón flotante "Volver arriba"

const botonSubir = document.getElementById("boton-subir");
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        botonSubir.classList.add("visible")
    } else {
        botonSubir.classList.remove("visible");
    }
});

botonSubir.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
});