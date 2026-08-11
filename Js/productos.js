//productos.js

// ======================================================
// MÓDULO: PRODUCTOS
// ======================================================



// ======================================================
// REFERENCIAS
// ======================================================
// Botones del módulo Productos
const botonAgregarProducto = document.querySelector(".azul-btn");
const botonEditarProducto = document.querySelector(".naranja-btn");
const botonEliminarProducto = document.querySelector(".rojo-btn");

//Buscar productos 
const inputBuscarProducto = document.querySelector(".input-buscar");
// Filtro de categorías
const selectorFiltroCategoria = document.querySelector(".filtro-categoria");

// Modal Agregar Producto
const modalAgregarProducto = document.getElementById("modalAgregar");
const botonCerrarModalAgregar = document.getElementById("cerrarModal");
const botonCancelarModalAgregar = document.getElementById("cancelarModal");
// Campos del formulario
const inputCodigoProducto = document.getElementById("codigoProducto");
const inputNombreProducto = document.getElementById("nombreProducto");
const selectorCategoriaProducto = document.getElementById("categoriaProducto");
const selectorProveedorProducto = document.getElementById("selectProveedor");

const inputPrecioCompraProducto = document.getElementById("precioCompra");
const inputPrecioVentaProducto = document.getElementById("precioVenta");

const selectorUnidadProducto = document.getElementById("unidadProducto");


const inputEditarPrecioCompra = document.getElementById("editarPrecioCompra");
const inputEditarPrecioVenta = document.getElementById("editarPrecioVenta");
const botonGuardarProducto = document.getElementById("guardarProducto");

// Modal Editar Producto
const modalEditarProducto = document.getElementById("modalEditar");

const botonCerrarModalEditar = document.getElementById("cerrarEditar");
const botonCancelarModalEditar = document.getElementById("cancelarEditar");

const inputEditarCodigo = document.getElementById("editarCodigo");
const inputEditarNombre = document.getElementById("editarNombre");
const selectorEditarCategoria = document.getElementById("editarCategoria");
const selectorEditarUnidad = document.getElementById("editarUnidad");


const botonGuardarCambios = document.getElementById("guardarCambios");

// Modal Eliminar Producto
const modalEliminarProducto = document.getElementById("modalEliminar");

const botonCerrarModalEliminar = document.getElementById("cerrarEliminar");
const botonCancelarModalEliminar = document.getElementById("cancelarEliminar");

const botonConfirmarEliminar = document.getElementById("confirmarEliminar");

const textoNombreEliminar = document.getElementById("nombreEliminar");

// ======================================================
// VARIABLES
// ======================================================
let productos = [];
let categorias = [];


// ======================================================
// CARGAR PRODUCTOS
// ======================================================
async function cargarProductos() {

    try {

        const respuesta = await fetch("http://localhost:3000/productos");

        const resultado = await respuesta.json();

        productos = resultado.data;

        renderTablaPaginada(productos);

    } catch (error) {

        console.error("Error al cargar productos:", error);

    }

}

let productoSeleccionado = null;

let paginaActual = 1;

const productosPorPagina = 8;


// ======================================================
// CARGAR CATEGORIAS
// ======================================================
async function cargarCategorias() {

    try {

        const respuesta = await fetch(
            "http://localhost:3000/categorias"
        );

        const resultado = await respuesta.json();

        categorias = resultado.data;

        actualizarCategorias();

        renderTablaPaginada(productos);

    } catch (error) {

        console.error(
            "Error al cargar categorías:",
            error
        );

    }

}

// ======================================================
// FUNCIONES
// ======================================================

///MODAL AGREGAR PRODUCTOS 
function abrirModalAgregarProducto() {

    modalAgregarProducto.style.display = "flex";

    document.body.classList.add("modal-open");

    inputCodigoProducto.value = "Se generará automáticamente";
    inputCodigoProducto.readOnly = true;

}

function cerrarModalAgregarProducto() {

    modalAgregarProducto.style.display = "none";

    document.body.classList.remove("modal-open");

}


//Fomrato moneda 

function aplicarFormatoMoneda(input) {

    input.addEventListener("input", () => {

        let valor = input.value.replace(/\D/g, "");

        if (valor === "") {

            input.value = "";
            return;

        }

        input.value = valor.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    });

}

async function guardarProducto() {

    const nombre = inputNombreProducto.value.trim();
    const categoria = selectorCategoriaProducto.value;
    const proveedor = selectorProveedorProducto.value;
    const precioCompra = inputPrecioCompraProducto.value.trim();
    const precioVenta = inputPrecioVentaProducto.value.trim();
    const unidad = selectorUnidadProducto.value;

    if (
        nombre === "" ||
        categoria === "" ||
        proveedor === "" ||
        precioCompra === "" ||
        precioVenta === "" ||
        unidad === ""
    ) {

        alert("Debes completar todos los campos");
        return;

    }

    const producto = {

        TblCategoria_CateidCategoria: Number(categoria),

        TblProveedor_ProveidProveedor: Number(proveedor),

        ProNombre: nombre,

        ProDescripcion: "",

        ProUnidadMedida: unidad,

        ProPrecioCompra: Number(
            precioCompra.replace(/,/g, "")
        ),

        ProPrecioVenta: Number(
            precioVenta.replace(/,/g, "")
        ),

        ProEstado: "Activo"

    };

    try {

        const respuesta = await fetch(
            "http://localhost:3000/productos",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(producto)
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {

            throw new Error(
                resultado.mensaje || "Error al registrar el producto"
            );

        }

        alert("Producto registrado correctamente");

        cerrarModalAgregarProducto();

        await cargarProductos();

    } catch (error) {

        console.error(
            "Error al registrar producto:",
            error
        );

        alert("No se pudo registrar el producto");

    }

}

function obtenerNombreCategoria(idCategoria) {

    const categoria = categorias.find(
        categoria =>
            categoria.CateidCategoria === Number(idCategoria)
    );

    return categoria
        ? categoria.CateNombre
        : "Sin categoría";

}

function agregarProductoTabla(producto) {

    const cuerpoTabla = document.querySelector(".tabla-productos tbody");

    const fila = document.createElement("tr");

    fila.innerHTML = `
   <td>${producto.ProCodigo}</td>
    <td>${producto.ProNombre}</td>
   <td>${obtenerNombreCategoria(producto.TblCategoria_CateidCategoria)}</td>
    <td>$ ${Number(producto.ProPrecioCompra).toLocaleString()}</td>
    <td>$ ${Number(producto.ProPrecioVenta).toLocaleString()}</td>
`;
    fila.addEventListener("click", () => {

        document.querySelectorAll(".tabla-productos tbody tr").forEach(filaTabla => {

            filaTabla.classList.remove("seleccionado");

        });

        fila.classList.add("seleccionado");

        productoSeleccionado = producto;

    });

    cuerpoTabla.appendChild(fila);

}

function renderTablaPaginada(lista) {

    const cuerpoTabla = document.querySelector(".tabla-productos tbody");

    cuerpoTabla.innerHTML = "";

    const totalPaginas = Math.ceil(lista.length / productosPorPagina);

    if (paginaActual > totalPaginas) {

        paginaActual = totalPaginas || 1;

    }

    const inicio = (paginaActual - 1) * productosPorPagina;

    const fin = inicio + productosPorPagina;

    const pagina = lista.slice(inicio, fin);

    pagina.forEach(producto => {

        agregarProductoTabla(producto);

    });

    actualizarPaginacion(lista);

}

function actualizarPaginacion(lista) {

    const totalProductos = lista.length;

    const totalPaginas = Math.ceil(totalProductos / productosPorPagina);

    const contenedor = document.getElementById("numerosPaginas");

    contenedor.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {

        const boton = document.createElement("button");

        boton.textContent = i;

        if (i === paginaActual) {

            boton.classList.add("active");

        }

        boton.addEventListener("click", () => {

            paginaActual = i;

            renderTablaPaginada(lista);

        });

        contenedor.appendChild(boton);

    }

    document.getElementById("infoProductos").textContent =
        `Mostrando ${Math.min(paginaActual * productosPorPagina, totalProductos)} de ${totalProductos} productos`;

}

//////////////////////////////////////
// FUNCIONES MODAL EDITAR PRODUCTO 
//////////////////////////////////////

///Abiri modal etidar productos
function abrirModalEditarProducto() {

    if (!productoSeleccionado) return;

    modalEditarProducto.style.display = "flex";

    document.body.classList.add("modal-open");

    inputEditarCodigo.value = productoSeleccionado.ProCodigo;

    inputEditarNombre.value = productoSeleccionado.ProNombre;

    selectorEditarCategoria.value =
        productoSeleccionado.TblCategoria_CateidCategoria;

    inputEditarPrecioCompra.value =
        productoSeleccionado.ProPrecioCompra;

    inputEditarPrecioVenta.value =
        productoSeleccionado.ProPrecioVenta;

    selectorEditarUnidad.value =
        productoSeleccionado.ProUnidadMedida;

}

///cerra modal etidatar productosb
function cerrarModalEditarProducto() {

    modalEditarProducto.style.display = "none";

    document.body.classList.remove("modal-open");

}

////Guardar cambios de productos 

async function guardarCambiosProducto() {

    if (!productoSeleccionado) return;

    const nombre = inputEditarNombre.value.trim();
    const categoria = selectorEditarCategoria.value;
    const precioCompra = inputEditarPrecioCompra.value.trim();
    const precioVenta = inputEditarPrecioVenta.value.trim();
    const unidad = selectorEditarUnidad.value;

    if (
        nombre === "" ||
        categoria === "" ||
        precioCompra === "" ||
        precioVenta === "" ||
        unidad === ""
    ) {

        alert("Debes completar todos los campos");

        return;

    }

    const datosActualizados = {

        ProNombre: nombre,

        TblCategoria_CateidCategoria: Number(categoria),

        ProPrecioCompra: Number(
            precioCompra.replace(/,/g, "")
        ),

        ProPrecioVenta: Number(
            precioVenta.replace(/,/g, "")
        ),
        
        ProUnidadMedida: unidad

    };

    try {

        const respuesta = await fetch(
            `http://localhost:3000/productos/${productoSeleccionado.ProdidProducto}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datosActualizados)

            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {

            throw new Error(
                resultado.mensaje ||
                "Error al actualizar el producto"
            );

        }

        alert("Producto actualizado correctamente");

        cerrarModalEditarProducto();

        await cargarProductos();

    } catch (error) {

        console.error(
            "Error al actualizar producto:",
            error
        );

        alert("No se pudo actualizar el producto");

    }

}
//////////////////////////////////////
//FUNCIONES MODAL ELIMINAR PRODCUTOS
/////////////////////////////////////

function abrirModalEliminarProducto() {

    if (!productoSeleccionado) return;

    modalEliminarProducto.style.display = "flex";

    document.body.classList.add("modal-open");

    textoNombreEliminar.textContent =
        `${productoSeleccionado.ProCodigo} - ${productoSeleccionado.ProNombre}`;
}

function cerrarModalEliminarProducto() {

    modalEliminarProducto.style.display = "none";

    document.body.classList.remove("modal-open");

}

async function confirmarEliminarProducto() {

    if (!productoSeleccionado) return;

    try {

        const respuesta = await fetch(
            `http://localhost:3000/productos/${productoSeleccionado.ProdidProducto}`,
            {
                method: "DELETE"
            }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok) {

            throw new Error(
                resultado.mensaje ||
                "Error al eliminar el producto"
            );

        }

        alert("Producto eliminado correctamente");

        productoSeleccionado = null;

        cerrarModalEliminarProducto();

        paginaActual = 1;

        await cargarProductos();

    } catch (error) {

        console.error(
            "Error al eliminar producto:",
            error
        );

        alert("No se pudo eliminar el producto");

    }

}

// ======================================================
// FUNCIONES BÚSQUEDA DE PRODUCTOS
// ======================================================
function buscarProductos() {

    const texto = inputBuscarProducto.value.toLowerCase();

    const productosFiltrados = productos.filter(producto => {

        return (
            producto.ProNombre.toLowerCase().includes(texto) ||
            producto.ProCodigo.toLowerCase().includes(texto)
        );

    });

    paginaActual = 1;

    renderTablaPaginada(productosFiltrados);

}

// ======================================================
// FILTRO DE CATEGORÍAS
// ======================================================

function actualizarCategorias() {

    // FILTRO DE CATEGORÍAS

    selectorFiltroCategoria.innerHTML =
        `<option value="">Todas las categorías</option>`;

    categorias.forEach(categoria => {

        const opcionFiltro = document.createElement("option");

        opcionFiltro.value = categoria.CateidCategoria;

        opcionFiltro.textContent = categoria.CateNombre;

        selectorFiltroCategoria.appendChild(opcionFiltro);

    });


    // CATEGORÍA DEL MODAL AGREGAR PRODUCTO

    selectorCategoriaProducto.innerHTML =
        `<option value="">Selecciona una categoría</option>`;

    categorias.forEach(categoria => {

        const opcionProducto = document.createElement("option");

        opcionProducto.value = categoria.CateidCategoria;

        opcionProducto.textContent = categoria.CateNombre;

        selectorCategoriaProducto.appendChild(opcionProducto);

    });


    // CATEGORÍA DEL MODAL EDITAR PRODUCTO

    selectorEditarCategoria.innerHTML =
        `<option value="">Selecciona una categoría</option>`;

    categorias.forEach(categoria => {

        const opcionEditar = document.createElement("option");

        opcionEditar.value = categoria.CateidCategoria;

        opcionEditar.textContent = categoria.CateNombre;

        selectorEditarCategoria.appendChild(opcionEditar);

    });


}

// ======================================================
// FILTRO DE CATEGORÍAS
// ======================================================
function filtrarPorCategoria() {

    const categoriaSeleccionada =
        selectorFiltroCategoria.value;

    const productosFiltrados = productos.filter(producto => {

        if (categoriaSeleccionada === "") {

            return true;

        }

        return (
            Number(producto.TblCategoria_CateidCategoria) ===
            Number(categoriaSeleccionada)
        );

    });

    paginaActual = 1;

    renderTablaPaginada(productosFiltrados);

}

// ======================================================
// EVENTOS
// ======================================================

///////////////////////////////////
//// EVENTOS MODAL AGREGAR PRODCUTOS 
///////////////////////////////////

botonAgregarProducto.addEventListener(
    "click",
    abrirModalAgregarProducto
);

botonCerrarModalAgregar.addEventListener(
    "click",
    cerrarModalAgregarProducto
);

botonCancelarModalAgregar.addEventListener(
    "click",
    cerrarModalAgregarProducto
);

botonGuardarProducto.addEventListener(
    "click",
    guardarProducto
);

aplicarFormatoMoneda(inputPrecioCompraProducto);
aplicarFormatoMoneda(inputPrecioVentaProducto);

aplicarFormatoMoneda(inputEditarPrecioCompra);
aplicarFormatoMoneda(inputEditarPrecioVenta);

document.getElementById("btnAnterior").addEventListener("click", () => {

    if (paginaActual > 1) {

        paginaActual--;

        renderTablaPaginada(productos);

    }

});

document.getElementById("btnSiguiente").addEventListener("click", () => {

    const totalPaginas = Math.ceil(productos.length / productosPorPagina);

    if (paginaActual < totalPaginas) {

        paginaActual++;

        renderTablaPaginada(productos);

    }

});

// ======================================================
//  EVENTOS MODAL EDITAR PRODUCTO
// ======================================================

botonEditarProducto.addEventListener(
    "click",
    abrirModalEditarProducto
);

botonCerrarModalEditar.addEventListener(
    "click",
    cerrarModalEditarProducto
);

botonCancelarModalEditar.addEventListener(
    "click",
    cerrarModalEditarProducto
);

botonGuardarCambios.addEventListener(
    "click",
    guardarCambiosProducto
);

// ======================================================
//  EVENTOS MODAL ELIMINAR PRODUCTO
// ======================================================

botonEliminarProducto.addEventListener(
    "click",
    abrirModalEliminarProducto
);

botonCerrarModalEliminar.addEventListener(
    "click",
    cerrarModalEliminarProducto
);

botonCancelarModalEliminar.addEventListener(
    "click",
    cerrarModalEliminarProducto
);

botonConfirmarEliminar.addEventListener(
    "click",
    confirmarEliminarProducto
);

// ======================================================
// BÚSQUEDA DE PRODUCTOS
// ======================================================

inputBuscarProducto.addEventListener(
    "input",
    buscarProductos
);

// ======================================================
// FILTRO DE CATEGORÍAS
// ======================================================

cargarCategorias();

selectorFiltroCategoria.addEventListener(
    "change",
    filtrarPorCategoria
);

cargarProductos();