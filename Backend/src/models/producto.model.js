//producctos.model.js

import fs from "fs/promises";
import path from "path";

const rutaProductos = path.join(
    process.cwd(),
    "src",
    "data",
    "productos.json"
);

// ============================================
// LEER PRODUCTOS
// ============================================

async function leerProductos() {

    try {

        const datos = await fs.readFile(rutaProductos, "utf-8");

        return JSON.parse(datos);

    } catch (error) {

        console.error("Error al leer los productos:", error);

        return [];

    }

}

// ============================================
// GUARDAR PRODUCTOS
// ============================================

async function guardarProductos(productos) {

    try {

        const datos = JSON.stringify(productos, null, 4);

        await fs.writeFile(rutaProductos, datos);

    } catch (error) {

        console.error("Error al guardar los productos:", error);

    }

}

// ============================================
// OBTENER TODOS LOS PRODUCTOS
// ============================================

async function obtenerProductos() {

    return await leerProductos();

}

// ============================================
// OBTENER PRODUCTO POR ID
// ============================================

async function obtenerProductoPorId(id) {

    const productos = await leerProductos();

    return productos.find(
        producto => producto.ProdidProducto === Number(id)
    );

}

// ============================================
// CREAR PRODUCTO
// ============================================

async function crearProducto(producto) {

    const productos = await leerProductos();

    const nuevoId = productos.length > 0
        ? Math.max(...productos.map(producto => producto.ProdidProducto)) + 1
        : 1;

const nuevoCodigo = `P${nuevoId.toString().padStart(4, "0")}`;

    const nuevoProducto = {

    ...producto,

    ProdidProducto: nuevoId,

    ProCodigo: nuevoCodigo

};

    productos.push(nuevoProducto);

    await guardarProductos(productos);

    return nuevoProducto;

}

async function actualizarProducto(id, datosActualizados) {

    const productos = await leerProductos();

    const indice = productos.findIndex(
    producto => producto.ProdidProducto === Number(id)
);

if (indice === -1) {

    return null;

}

const productoActualizado = {

    ...productos[indice],

    ...datosActualizados,

    ProdidProducto: Number(id)

};

productos[indice] = productoActualizado;

await guardarProductos(productos);

return productoActualizado;

}



async function eliminarProducto(id) {

    const productos = await leerProductos();

    const indice = productos.findIndex(
    producto => producto.ProdidProducto === Number(id)
);

if (indice === -1) {

    return null;

}

productos.splice(indice, 1);

await guardarProductos(productos);

return true;

}


export {

    obtenerProductos,

    obtenerProductoPorId,

    crearProducto,

    actualizarProducto,

    eliminarProducto

};




