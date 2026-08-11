//app.js

// ============================================
// REFERENCIAS GENERALES DE LA APLICACIÓN
// ============================================

// Botones del menú
const btnInicio = document.getElementById("btnInicio");
const btnProductos = document.getElementById("btnProductos");
const btnInventario = document.getElementById("btnInventario");
const btnProveedores = document.getElementById("btnProveedores");
const btnReportes = document.getElementById("btnReportes");
const btnUsuarios = document.getElementById("btnUsuarios");

// Módulos
const modInicio = document.getElementById("modInicio");
const modProductos = document.getElementById("modProductos");
const modInventario = document.getElementById("modInventario");
const modProveedores = document.getElementById("modProveedores");
const modReportes = document.getElementById("modReportes");
const modUsuarios = document.getElementById("modUsuarios");

// Título del encabezado
const tituloPagina = document.querySelector(".header h1");


// =========================================
// CONFIGURACIÓN DEL MENÚ
// =========================================

const menu = [
    {
        boton: btnInicio,
        modulo: modInicio,
        titulo: "Inicio"
    },
    {
        boton: btnProductos,
        modulo: modProductos,
        titulo: "Productos"
    },
    {
        boton: btnInventario,
        modulo: modInventario,
        titulo: "Inventario"
    },
    {
        boton: btnProveedores,
        modulo: modProveedores,
        titulo: "Proveedores"
    },
    {
        boton: btnReportes,
        modulo: modReportes,
        titulo: "Reportes"
    },
    {
        boton: btnUsuarios,
        modulo: modUsuarios,
        titulo: "Usuarios"
    }
];

// =========================================
// OCULTAR TODOS LOS MÓDULOS
// =========================================
function ocultarTodosLosModulos() {

    menu.forEach(opcion => {

        opcion.modulo.style.display = "none";

    });

}

// ============================================
// MOSTRAR MÓDULO
// ============================================

function mostrarModulo(modulo) {

    // Mostrar únicamente el módulo solicitado
    modulo.style.display = "block";

}

// =========================================
// ACTUALIZAR TÍTULO
// =========================================

function actualizarTitulo(titulo) {

    tituloPagina.textContent = titulo;

}

// =========================================
// ACTIVAR BOTÓN
// =========================================

function activarBoton(botonSeleccionado) {

    menu.forEach(opcion => {

        opcion.boton.classList.remove("active");

    });

    botonSeleccionado.classList.add("active");

}

// =========================================
// CAMBIAR MÓDULO
// =========================================

function cambiarModulo(opcion) {
    // Ocultar todos los módulos
    ocultarTodosLosModulos();

    // Mostrar el módulo seleccionado
    mostrarModulo(opcion.modulo);

    // Actualizar el título de la página
    actualizarTitulo(opcion.titulo);

    // Marcar el botón seleccionado como activo
    activarBoton(opcion.boton);

}

// =========================================
// INICIAR APLICACIÓN
// =========================================

function iniciarAplicacion() {

    // Registrar los eventos del menú
    menu.forEach(opcion => {

        opcion.boton.addEventListener("click", () => {

            cambiarModulo(opcion);

        });

    });

    // Mostrar el módulo de inicio
    cambiarModulo(menu[0]);

}

// =========================================
// INICIAR LA APLICACIÓN
// =========================================

iniciarAplicacion();

