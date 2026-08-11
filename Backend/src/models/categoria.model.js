//categoria.model.js

import fs from "fs/promises";
import path from "path";

const rutaCategorias = path.join(
    process.cwd(),
    "src",
    "data",
    "categorias.json"
);


// ============================================
// LEER CATEGORÍAS
// ============================================

async function leerCategorias() {

    try {

        const datos = await fs.readFile(
            rutaCategorias,
            "utf-8"
        );

        return JSON.parse(datos);

    } catch (error) {

        console.error("Error al leer las categorías:", error);

        return [];

    }

}


// ============================================
// GUARDAR CATEGORÍAS
// ============================================

async function guardarCategorias(categorias) {

    try {

        const datos = JSON.stringify(
            categorias,
            null,
            4
        );

        await fs.writeFile(
            rutaCategorias,
            datos
        );

    } catch (error) {

        console.error("Error al guardar las categorías:", error);

    }

}


// ============================================
// OBTENER TODAS LAS CATEGORÍAS
// ============================================

async function obtenerCategorias() {

    return await leerCategorias();

}


// ============================================
// OBTENER CATEGORÍA POR ID
// ============================================

async function obtenerCategoriaPorId(id) {

    const categorias = await leerCategorias();

    return categorias.find(
        categoria =>
            categoria.CateidCategoria === Number(id)
    );

}


// ============================================
// CREAR CATEGORÍA
// ============================================

async function crearCategoria(categoria) {

    const categorias = await leerCategorias();

    const nuevoId = categorias.length > 0
        ? Math.max(
            ...categorias.map(
                categoria => categoria.CateidCategoria
            )
        ) + 1
        : 1;

    const nuevaCategoria = {

        ...categoria,

        CateidCategoria: nuevoId

    };

    categorias.push(nuevaCategoria);

    await guardarCategorias(categorias);

    return nuevaCategoria;

}


// ============================================
// ACTUALIZAR CATEGORÍA
// ============================================

async function actualizarCategoria(
    id,
    datosActualizados
) {

    const categorias = await leerCategorias();

    const indice = categorias.findIndex(
        categoria =>
            categoria.CateidCategoria === Number(id)
    );

    if (indice === -1) {

        return null;

    }

    const categoriaActualizada = {

        ...categorias[indice],

        ...datosActualizados,

        CateidCategoria: Number(id)

    };

    categorias[indice] = categoriaActualizada;

    await guardarCategorias(categorias);

    return categoriaActualizada;

}


// ============================================
// ELIMINAR CATEGORÍA
// ============================================

async function eliminarCategoria(id) {

    const categorias = await leerCategorias();

    const indice = categorias.findIndex(
        categoria =>
            categoria.CateidCategoria === Number(id)
    );

    if (indice === -1) {

        return null;

    }

    categorias.splice(indice, 1);

    await guardarCategorias(categorias);

    return true;

}


// ============================================
// EXPORTAR FUNCIONES
// ============================================

export {

    obtenerCategorias,

    obtenerCategoriaPorId,

    crearCategoria,

    actualizarCategoria,

    eliminarCategoria

};