const express = require("express")
const verificarToken = require("../middlewares/auth")
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require("../controllers/productoController")

const router = express.Router()

// Lectura publica
router.get("/", listarProductos)
router.get("/:id", obtenerProducto)

// Escritura solo con token
router.post("/", verificarToken, crearProducto)
router.put("/:id", verificarToken, actualizarProducto)
router.delete("/:id", verificarToken, eliminarProducto)

module.exports = router
