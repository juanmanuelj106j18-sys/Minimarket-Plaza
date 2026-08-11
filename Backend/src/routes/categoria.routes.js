//categorias.routers.js

import { Router } from "express";

const router = Router();

import {

    listarCategorias,

    listarCategoriaPorId,

    registrarCategoria,

    editarCategoria,

    borrarCategoria

} from "../controllers/categoria.controller.js";


// ============================================
// RUTA PARA LISTAR TODAS LAS CATEGORÍAS
// ============================================

router.get("/", listarCategorias);


// ============================================
// RUTA PARA OBTENER UNA CATEGORÍA POR ID
// ============================================

router.get("/:id", listarCategoriaPorId);


// ============================================
// RUTA PARA REGISTRAR UNA CATEGORÍA
// ============================================

router.post("/", registrarCategoria);


// ============================================
// RUTA PARA ACTUALIZAR UNA CATEGORÍA
// ============================================

router.put("/:id", editarCategoria);


// ============================================
// RUTA PARA ELIMINAR UNA CATEGORÍA
// ============================================

router.delete("/:id", borrarCategoria);


// ============================================
// EXPORTAR ROUTER
// ============================================

export default router;