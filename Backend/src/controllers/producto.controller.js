//prodcutos.crontroller.js  

import {

    obtenerProductos,

    obtenerProductoPorId,

    crearProducto,

    actualizarProducto,

    eliminarProducto

} from "../models/producto.model.js";


// ============================================
// LISTAR PRODUCTOS
// ============================================

async function listarProductos(req, res) {

    try {

        const productos = await obtenerProductos();

        res.status(200).json({

            mensaje: "Productos obtenidos correctamente",

            data: productos

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al obtener los productos",

            error: error.message

        });

    }

}


// ============================================
// OBTENER PRODUCTO POR ID
// ============================================

async function listarProductoPorId(req, res) {

    try {

        const { id } = req.params;

        const producto = await obtenerProductoPorId(id);

        if (!producto) {

            return res.status(404).json({

                mensaje: "Producto no encontrado"

            });

        }

        res.status(200).json({

            mensaje: "Producto encontrado",

            data: producto

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al buscar el producto",

            error: error.message

        });

    }

}


// ============================================
// CREAR PRODUCTO
// ============================================

async function registrarProducto(req, res) {

    try {

        const nuevoProducto = await crearProducto(req.body);

        res.status(201).json({

            mensaje: "Producto registrado correctamente",

            data: nuevoProducto

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al registrar el producto",

            error: error.message

        });

    }

}


// ============================================
// ACTUALIZAR PRODUCTO
// ============================================

async function editarProducto(req, res) {

    try {

        const { id } = req.params;

        const producto = await actualizarProducto(id, req.body);

        if (!producto) {

            return res.status(404).json({

                mensaje: "Producto no encontrado"

            });

        }

        res.status(200).json({

            mensaje: "Producto actualizado correctamente",

            data: producto

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al actualizar el producto",

            error: error.message

        });

    }

}


// ============================================
// ELIMINAR PRODUCTO
// ============================================

async function borrarProducto(req, res) {

    try {

        const { id } = req.params;

        const eliminado = await eliminarProducto(id);

        if (!eliminado) {

            return res.status(404).json({

                mensaje: "Producto no encontrado"

            });

        }

        res.status(200).json({

            mensaje: "Producto eliminado correctamente"

        });

    } catch (error) {

        res.status(500).json({

            mensaje: "Error al eliminar el producto",

            error: error.message

        });

    }

}


export {

    listarProductos,

    listarProductoPorId,

    registrarProducto,

    editarProducto,

    borrarProducto

};
