// =========================
// MENÚ HAMBURGUESA
// =========================

const menuToggle = document.getElementById("menu-toggle");

const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

});

// =========================
// BOTÓN HERO
// =========================

const btnHero = document.getElementById("btnHero");

btnHero.addEventListener("click", () => {

    alert("¡Bienvenido a la gastronomía salvadoreña!");

});

// =========================
// VALIDACIÓN FORMULARIO
// =========================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const correo = document.getElementById("correo").value;

    const personas = document.getElementById("personas").value;

    const mensaje = document.getElementById("mensaje").value;

    if(nombre === "" || correo === "" || personas === "" || mensaje === ""){

        alert("Por favor complete todos los campos");

        return;
    }

    if(!correo.includes("@")){

        alert("Ingrese un correo válido");

        return;
    }

    alert("Reserva enviada correctamente");

    formulario.reset();

});