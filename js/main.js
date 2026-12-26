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

// 9. Carrusel de capturas de MesaOps (automático + pausa al usar las felchas)
const vistasMesaOps = [
    {
        src: "img/mesaops-inicio.png",
        alt: "MesaOps - Portada",
        titulo: "1 / 6 · Portada de MesaOps"
    },
    {
        src: "img/mesaops-login.png",
        alt: "MesaOps - Inicio de sesión",
        titulo: "2 / 6 · Inicio de sesión"
    },
    {
        src: "img/mesaops-dashboard.png",
        alt: "MesaOps - Mesa de Tickets",
        titulo: "3 / 6 · Mesa de Tickets"
    },
    {
        src: "img/mesaops-equipo.png",
        alt: "MesaOps - Empresa y Roles del Equipo",
        titulo: "4 / 6 · Empresa y Roles del Equipo"
    },
    {
        src: "img/mesaops-admin.png",
        alt: "MesaOps - Panel de Administración",
        titulo: "5 / 6 · Panel de Administración"
    },
    {
        src: "img/mesaops-perfil.png",
        alt: "MesaOps - Mi Perfil y Seguridad",
        titulo: "6 / 6 · Mi Perfil y Seguridad"
    }
];

let indiceActual = 0;
let intervaloCarrusel = null;
let estaPausado = false;

const carruselMesaOps = document.getElementById("carrusel-mesaops");
const carruselImagen = document.getElementById("carrusel-imagen");
const carruselTitulo = document.getElementById("carrusel-titulo");
const botonAnterior = document.getElementById("carrusel-anterior");
const botonSiguiente = document.getElementById("carrusel-siguiente");

function actualizarCarrusel() {
    const vista = vistasMesaOps [indiceActual];
    carruselImagen.src = vista.src;
    carruselImagen.alt = vista.alt;
    carruselTitulo.textContent = vista.titulo;
}

function siguienteImagen() {
    indiceActual = indiceActual + 1;
    if (indiceActual >= vistasMesaOps.length) {
        indiceActual = 0;
    }
    actualizarCarrusel();
}

function anteriorImagen () {
    indiceActual = indiceActual - 1;
    if (indiceActual < 0) {
        indiceActual = vistasMesaOps.length -1;
    }
    actualizarCarrusel();
}

function iniciarCarruselAutomatico() {
    if (intervaloCarrusel !== null) {
        return;
    }
    intervaloCarrusel = setInterval(siguienteImagen, 4000);
    estaPausado = false;
}

function pausarCarruselAutomatico() {
    clearInterval(intervaloCarrusel);
    intervaloCarrusel = null;
    estaPausado = true;
}

botonSiguiente.addEventListener("click", function () {
    pausarCarruselAutomatico();
    siguienteImagen();
});

botonAnterior.addEventListener("click", function(){
    pausarCarruselAutomatico();
    anteriorImagen();
});

// Reanuda el carrusel automático al hacer clic fuera de él
document.addEventListener("click", function (evento){
    if (estaPausado && !carruselMesaOps.contains(evento.target)){
        iniciarCarruselAutomatico();
    }
});

//Arranca el carrusel automático al cargar la página
iniciarCarruselAutomatico();

// 10. Consumir la API pública de GitHub para mostrar repositorios reales
const contenedorRepos = document.getElementById("lista-repos");

async function cargarRepositorios() {
    try {
        const respuesta = await fetch("https://api.github.com/users/LeonardoArdila01/repos?sort=updated&per_page=6");

        if (!respuesta.ok) {
            throw new Error ("No se pudo conectar con GitHub.");
        }

        const repositorios = await respuesta.json();
        const propios = repositorios.filter(function (repo) {
            return !repo.fork;
        }).slice(0, 4);

        contenedorRepos.innerHTML = "";
        
        if (propios.length === 0) {
            contenedorRepos.innerHTML = "<p class='estado-repos'>Aún no hay repositorios públicos para mostrar.</p>";
            return;
        }

        propios.forEach(function (repo) {
            const tarjeta = document.createElement("article");

            const titulo = document.createElement("h4");
            titulo.textContent = repo.name;

            const descripcion = document.createElement("p");
            descripcion.textContent = repo.description || "Proyecto publicado en GitHub";

            const info = document.createElement("p");
            const lenguaje = document.createElement("span");
            lenguaje.classList.add("repo-lenguaje");
            lenguaje.textContent = repo.language ? `Lenguaje: ${repo.language}` : "Repositorio";

            const enlace = document.createElement("a");
            enlace.href = repo.html_url;
            enlace.target = "_blank";
            enlace.rel = "noopener noreferrer";
            enlace.textContent = "Ver código ->";

            info.appendChild(lenguaje);
            info.appendChild(enlace);

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);
            tarjeta.appendChild(info);

            contenedorRepos.appendChild(tarjeta);
        });
    } catch (error) {
        contenedorRepos.innerHTML = "<p class='estado-repos'>No se pudieron cargar los repostorios en este momento.</p>";
    }
}

cargarRepositorios();
