// Inicializar valores en 0
document.getElementById("totalProductos").textContent = 0;
document.getElementById("stockTotal").textContent = 0;
document.getElementById("productosBajos").textContent = 0;

// Mensaje inicial
document.getElementById("mensajeAlerta").textContent = 
    "No hay alertas de inventario";

// ===== REFERENCIAS =====
const btnInicio = document.getElementById("btnInicio");
const btnProductos = document.getElementById("btnProductos");
const inputBuscar = document.querySelector(".input-buscar");
const filtroCategoria = document.querySelector(".filtro-categoria");

const modInicio = document.getElementById("modInicio");
const modProductos = document.getElementById("modProductos");
const btnInventario = document.getElementById("btnInventario");
const modInventario = document.getElementById("modInventario");
const btnProveedores = document.getElementById("btnProveedores");
const modProveedores = document.getElementById("modProveedores");
const btnReportes = document.getElementById("btnReportes");
const modReportes = document.getElementById("modReportes");
const btnUsuarios = document.getElementById("btnUsuarios");
const modUsuarios = document.getElementById("modUsuarios");

// Estado inicial
modProductos.style.display = "none";

// Evento Inicio
btnInicio.addEventListener("click", () => {
    document.querySelector(".header h1").textContent = "Inicio";

    modInicio.style.display = "block";
    modProductos.style.display = "none";
    modInventario.style.display = "none";
    modProveedores.style.display = "none";
    modReportes.style.display = "none";
    modUsuarios.style.display = "none";

    btnInicio.classList.add("active");
    btnProductos.classList.remove("active");
    btnInventario.classList.remove("active");
    btnProveedores.classList.remove("active");
    btnReportes.classList.remove("active");
    btnUsuarios.classList.remove("active");
});

// Evento Productos
btnProductos.addEventListener("click", () => {
    document.querySelector(".header h1").textContent = "Productos";

    modInicio.style.display = "none";
    modProductos.style.display = "block";
    modInventario.style.display = "none";
    modProveedores.style.display = "none";
    modReportes.style.display = "none";
    modUsuarios.style.display = "none";

    btnProductos.classList.add("active");
    btnInicio.classList.remove("active");
    btnInventario.classList.remove("active");
    btnProveedores.classList.remove("active");
    btnReportes.classList.remove("active");
    btnUsuarios.classList.remove("active");
});

// Evento inventario
btnInventario.addEventListener("click", () => {

    document.querySelector(".header h1").textContent = "Inventario";

    modInicio.style.display = "none";
    modProductos.style.display = "none";
    modInventario.style.display = "block";
    modProveedores.style.display = "none"; 
    modReportes.style.display = "none"; 
    modUsuarios.style.display = "none";

    btnInventario.classList.add("active");
    btnInicio.classList.remove("active");
    btnProductos.classList.remove("active");
    btnProveedores.classList.remove("active");
    btnReportes.classList.remove("active");
    btnUsuarios.classList.remove("active");
});
// Evento proveedores
btnProveedores.addEventListener("click", () => {

    document.querySelector(".header h1").textContent = "Proveedores";

    modInicio.style.display = "none";
    modProductos.style.display = "none";
    modInventario.style.display = "none";
    modProveedores.style.display = "block";
    modReportes.style.display = "none";
    modUsuarios.style.display = "none";

    btnInicio.classList.remove("active");
    btnProductos.classList.remove("active");
    btnInventario.classList.remove("active");
    btnProveedores.classList.add("active");
    btnReportes.classList.remove("active");
    btnUsuarios.classList.remove("active");
});
// Evento reportes
btnReportes.addEventListener("click", () => {

    document.querySelector(".header h1").textContent = "Reportes";

    modInicio.style.display = "none";
    modProductos.style.display = "none";
    modInventario.style.display = "none";
    modProveedores.style.display = "none";
    modReportes.style.display = "block";
    modUsuarios.style.display = "none";

    btnInicio.classList.remove("active");
    btnProductos.classList.remove("active");
    btnInventario.classList.remove("active");
    btnProveedores.classList.remove("active");
    btnReportes.classList.add("active");
    btnUsuarios.classList.remove("active");
});
// Evento Usuario
btnUsuarios.addEventListener("click", () => {

    document.querySelector(".header h1").textContent = "Usuarios";

    modInicio.style.display = "none";
    modProductos.style.display = "none";
    modInventario.style.display = "none";
    modProveedores.style.display = "none";
    modReportes.style.display = "none";
    modUsuarios.style.display = "block";

    btnInicio.classList.remove("active");
    btnProductos.classList.remove("active");
    btnInventario.classList.remove("active");
    btnProveedores.classList.remove("active");
    btnReportes.classList.remove("active");
    btnUsuarios.classList.add("active");
});


// ===== MODAL AGREGAR PRODUCTO =====

// Referencias
const btnAgregar = document.querySelector(".azul-btn");
const modal = document.getElementById("modalAgregar");
const cerrarModal = document.getElementById("cerrarModal");
const cancelarModal = document.getElementById("cancelarModal");

// Abrir modal
btnAgregar.addEventListener("click", () => {
    modal.style.display = "flex";
    document.body.classList.add("modal-open");

    const inputCodigo = document.getElementById("codigoProducto");
    inputCodigo.value = generarCodigoUnico();
});

// Cerrar con X
cerrarModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Cerrar con botón cancelar
cancelarModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// ===== PROVEEDORES =====



// Referencias
const modalProveedor = document.getElementById("modalProveedor");
const cerrarProveedor = document.getElementById("cerrarProveedor");
const cancelarProveedor = document.getElementById("cancelarProveedor");
const guardarProveedor = document.getElementById("guardarProveedor");
const inputProveedor = document.getElementById("inputProveedor");
const selectProveedor = document.getElementById("selectProveedor");


// ===== FORMATO MONEDA =====

const precioCompra = document.getElementById("precioCompra");
const precioVenta = document.getElementById("precioVenta");
const stock = document.getElementById("stockMinimo");

function formatearNumero(input) {
    input.addEventListener("input", () => {

        let valor = input.value.replace(/\D/g, "");

        if (valor === "") {
            input.value = "";
            return;
        }

        input.value = valor.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    });
}

formatearNumero(precioCompra);
formatearNumero(precioVenta);

const editarPrecioCompra = document.getElementById("editarPrecioCompra");
const editarPrecioVenta = document.getElementById("editarPrecioVenta");

formatearNumero(editarPrecioCompra);
formatearNumero(editarPrecioVenta);

// ===== GENERAR CÓDIGO =====

let productos = [];
let productoSeleccionado = null;

const categoriasSistema = [
    "Granos y cereales",
    "Abarrotes",
    "Bebidas",
    "Lácteos",
    "Snacks",
    "Aseo personal",
    "Aseo hogar",
    "Panadería",
    "Otros"
];

function generarCodigoUnico() {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numeros = "0123456789";

    let codigo = "";
    let existe = true;

    while (existe) {
        codigo = "";

        for (let i = 0; i < 3; i++) {
            codigo += letras.charAt(Math.floor(Math.random() * letras.length));
            codigo += numeros.charAt(Math.floor(Math.random() * numeros.length));
        }

        existe = productos.some(p => p.codigo === codigo);
    }

    return codigo;
}
// ===== GUARDAR PRODUCTO =====

const btnGuardarProducto = document.getElementById("guardarProducto");

btnGuardarProducto.addEventListener("click", () => {

    const codigo = document.getElementById("codigoProducto").value.trim();
    const nombre = document.getElementById("nombreProducto").value.trim();
    const categoria = document.getElementById("categoriaProducto").value;
    const proveedor = document.getElementById("selectProveedor").value;
    const precioCompra = document.getElementById("precioCompra").value.trim();
    const precioVenta = document.getElementById("precioVenta").value.trim();
    const stock = document.getElementById("stockMinimo").value.trim();
    const unidad = document.getElementById("unidadProducto").value;

    // VALIDACIÓN
    if (
        codigo === "" ||
        nombre === "" ||
        categoria === "Selecciona una categoría" ||
        proveedor === "Selecciona un proveedor" ||
        precioCompra === "" ||
        precioVenta === "" ||
        stock === "" ||
        unidad === "Selecciona una unidad"
    ) {
        alert("Debes completar todos los campos");
        return;
    }

    const producto = {
        codigo,
        nombre,
        categoria,
        proveedor,
        precioCompra,
        precioVenta,
        stock,
        unidad
    };

productos.push(producto);

paginaActual = 1;

renderTablaPaginada(productos);

modal.style.display = "none";
document.body.classList.remove("modal-open");

});

//Agregar productos tabla
function agregarProductoTabla(producto) {
    const tbody = document.querySelector(".tabla-productos tbody");

    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${producto.codigo}</td>
        <td>${producto.nombre}</td>
        <td>${producto.categoria}</td>
        <td>${producto.precioCompra}</td>
        <td>${producto.precioVenta}</td>
    `;

    // Selección visual
    fila.addEventListener("click", () => {
        document.querySelectorAll(".tabla-productos tr").forEach(f => {
            f.classList.remove("seleccionado");
        });

        fila.classList.add("seleccionado");

        productoSeleccionado = producto;
    });

    tbody.appendChild(fila);
}

const btnEditar = document.querySelector(".naranja-btn");
const modalEditar = document.getElementById("modalEditar");

const cerrarEditar = document.getElementById("cerrarEditar");
const cancelarEditar = document.getElementById("cancelarEditar");

// Abrir modal editar
btnEditar.addEventListener("click", () => {

    if (!productoSeleccionado) return;

    modalEditar.style.display = "flex";
    document.body.classList.add("modal-open");

    // Cargar datos
    document.getElementById("editarCodigo").value = productoSeleccionado.codigo;
    document.getElementById("editarNombre").value = productoSeleccionado.nombre;
    document.getElementById("editarCategoria").value = productoSeleccionado.categoria;
    editarPrecioCompra.value = productoSeleccionado.precioCompra;
    editarPrecioVenta.value = productoSeleccionado.precioVenta;
    document.getElementById("editarStock").value = productoSeleccionado.stock;

});

// Cerrar
cerrarEditar.addEventListener("click", () => {
    modalEditar.style.display = "none";
});

cancelarEditar.addEventListener("click", () => {
    modalEditar.style.display = "none";

});

document.getElementById("guardarCambios").addEventListener("click", () => {

    if (!productoSeleccionado) return;
    
    productoSeleccionado.codigo = document.getElementById("editarCodigo").value;
    productoSeleccionado.nombre = document.getElementById("editarNombre").value;
    productoSeleccionado.categoria = document.getElementById("editarCategoria").value;
    productoSeleccionado.precioCompra = document.getElementById("editarPrecioCompra").value;
    productoSeleccionado.precioVenta = document.getElementById("editarPrecioVenta").value;
    productoSeleccionado.stock = document.getElementById("editarStock").value;

    renderTablaPaginada(productos);

modalEditar.style.display = "none";
document.body.classList.remove("modal-open");

});

//Modal eliminar productos
const btnEliminar = document.querySelector(".rojo-btn");
const modalEliminar = document.getElementById("modalEliminar");

const cerrarEliminar = document.getElementById("cerrarEliminar");
const cancelarEliminar = document.getElementById("cancelarEliminar");
const confirmarEliminar = document.getElementById("confirmarEliminar");

// Abrir modal
btnEliminar.addEventListener("click", () => {

    if (!productoSeleccionado) return;

    modalEliminar.style.display = "flex";
    document.body.classList.add("modal-open");

    document.getElementById("nombreEliminar").textContent = productoSeleccionado.nombre;
});

// Cerrar
cerrarEliminar.addEventListener("click", () => {
    modalEliminar.style.display = "none";
});

cancelarEliminar.addEventListener("click", () => {
    modalEliminar.style.display = "none";
});

confirmarEliminar.addEventListener("click", () => {

    if (!productoSeleccionado) return;

    productos = productos.filter(p => p.codigo !== productoSeleccionado.codigo);

    // refrescar tabla
 paginaActual = 1;
renderTablaPaginada(productos);

modalEliminar.style.display = "none";
document.body.classList.remove("modal-open");

productoSeleccionado = null;
});

inputBuscar.addEventListener("input", () => {

    const texto = inputBuscar.value.toLowerCase();

    const tbody = document.querySelector(".tabla-productos tbody");
    tbody.innerHTML = "";

    const filtrados = productos.filter(p => 
        p.nombre.toLowerCase().includes(texto) ||
        p.codigo.toLowerCase().includes(texto)
    );

paginaActual = 1;
renderTablaPaginada(filtrados);

});

function actualizarCategorias() {

    filtroCategoria.innerHTML = `<option>Todas las categorías</option>`;

    categoriasSistema.forEach(cat => {
        const option = document.createElement("option");
        option.textContent = cat;
        filtroCategoria.appendChild(option);
    });
}

// ejecutar al cargar
actualizarCategorias();

// evento filtro
filtroCategoria.addEventListener("change", () => {

    const categoriaSeleccionada = filtroCategoria.value.toLowerCase();

    const tbody = document.querySelector(".tabla-productos tbody");
    tbody.innerHTML = "";

    const filtrados = productos.filter(p => {

        if (categoriaSeleccionada === "todas las categorías") return true;

        return p.categoria.toLowerCase() === categoriaSeleccionada;
    });

   paginaActual = 1;
renderTablaPaginada(filtrados);

});


// ===== PAGINACIÓN =====
let paginaActual = 1;
const productosPorPagina = 8;

function renderTablaPaginada(lista) {

    const tbody = document.querySelector(".tabla-productos tbody");
    tbody.innerHTML = "";

    const totalPaginas = Math.ceil(lista.length / productosPorPagina);

    if (paginaActual > totalPaginas) {
        paginaActual = totalPaginas || 1;
    }

    const inicio = (paginaActual - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;

    const pagina = lista.slice(inicio, fin);

    pagina.forEach(p => agregarProductoTabla(p));

    actualizarPaginacion(lista);
}

function actualizarPaginacion(lista) {

    const totalProductos = lista.length;
    const totalPaginas = Math.ceil(totalProductos / productosPorPagina);

    const contenedor = document.getElementById("numerosPaginas");
    contenedor.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {

        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === paginaActual) {
            btn.classList.add("active");
        }

        btn.addEventListener("click", () => {
            paginaActual = i;
            renderTablaPaginada(lista);
        });

        contenedor.appendChild(btn);
    }

    document.getElementById("infoProductos").textContent =
        `Mostrando ${Math.min(paginaActual * productosPorPagina, totalProductos)} de ${totalProductos} productos`;
}

// botones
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