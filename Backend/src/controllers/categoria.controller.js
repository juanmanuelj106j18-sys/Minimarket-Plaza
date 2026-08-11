//categoria.controller.js

import {

    obtenerCategorias,

    obtenerCategoriaPorId,

    crearCategoria,

    actualizarCategoria,

    eliminarCategoria

} from "../models/categoria.model.js";


// ============================================
// LISTAR CATEGORÍAS
// ============================================

async function listarCategorias(req, res) {

    try {

        const categorias = await obtenerCategorias();

        res.status(200).json({

            mensaje: "Categorías obtenidas correctamente",

            data: categorias

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al obtener las categorías",

            error: error.message

        });

    }

}


// ============================================
// OBTENER CATEGORÍA POR ID
// ============================================

async function listarCategoriaPorId(req, res) {

    try {

        const { id } = req.params;

        const categoria = await obtenerCategoriaPorId(id);

        if (!categoria) {

            return res.status(404).json({

                mensaje: "Categoría no encontrada"

            });

        }

        res.status(200).json({

            mensaje: "Categoría encontrada",

            data: categoria

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al buscar la categoría",

            error: error.message

        });

    }

}


// ============================================
// CREAR CATEGORÍA
// ============================================

async function registrarCategoria(req, res) {

    try {

        const nuevaCategoria = await crearCategoria(req.body);

        res.status(201).json({

            mensaje: "Categoría registrada correctamente",

            data: nuevaCategoria

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al registrar la categoría",

            error: error.message

        });

    }

}


// ============================================
// ACTUALIZAR CATEGORÍA
// ============================================

async function editarCategoria(req, res) {

    try {

        const { id } = req.params;

        const categoria = await actualizarCategoria(
            id,
            req.body
        );

        if (!categoria) {

            return res.status(404).json({

                mensaje: "Categoría no encontrada"

            });

        }

        res.status(200).json({

            mensaje: "Categoría actualizada correctamente",

            data: categoria

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al actualizar la categoría",

            error: error.message

        });

    }

}


// ============================================
// ELIMINAR CATEGORÍA
// ============================================

async function borrarCategoria(req, res) {

    try {

        const { id } = req.params;

        const eliminada = await eliminarCategoria(id);

        if (!eliminada) {

            return res.status(404).json({

                mensaje: "Categoría no encontrada"

            });

        }

        res.status(200).json({

            mensaje: "Categoría eliminada correctamente"

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al eliminar la categoría",

            error: error.message

        });

    }

}


// ============================================
// EXPORTAR CONTROLLER
// ============================================

export {

    listarCategorias,

    listarCategoriaPorId,

    registrarCategoria,

    editarCategoria,

    borrarCategoria

};