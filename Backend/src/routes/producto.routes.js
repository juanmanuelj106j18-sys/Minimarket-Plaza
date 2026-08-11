//productos.routers.js

import { Router } from "express";

const router = Router();

import {

    listarProductos,

    listarProductoPorId,

    registrarProducto,

    editarProducto,

    borrarProducto

} from "../controllers/producto.controller.js";

// ============================================
// RUTA PARA LISTAR TODOS LOS PRODUCTOS
// ============================================

router.get("/", listarProductos);

// ============================================
// RUTA PARA OBTENER UN PRODUCTO POR ID
// ============================================

router.get("/:id", listarProductoPorId);

// ============================================
// RUTA PARA REGISTRAR UN PRODUCTO
// ============================================

router.post("/", registrarProducto);

// ============================================
// RUTA PARA ACTUALIZAR UN PRODUCTO
// ============================================

router.put("/:id", editarProducto);

// ============================================
// RUTA PARA ELIMINAR UN PRODUCTO
// ============================================

router.delete("/:id", borrarProducto);

// ============================================
// EXPORTAR ROUTER
// ============================================

export default router;