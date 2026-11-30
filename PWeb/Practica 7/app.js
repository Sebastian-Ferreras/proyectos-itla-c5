require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const Producto = require("./models/Producto")

const PORT = process.env.PORT || 3000
const MENSAJE_NO_ENCONTRADO = "Producto no encontrado"
const MENSAJE_CAMPOS = "Los campos nombre, descripcion y precio son obligatorios"

const app = express()

app.use(express.json())

const estaVacio = valor => valor === undefined || valor === null || valor === ""

const faltanCampos = ({ nombre, descripcion, precio } = {}) =>
    [nombre, descripcion, precio].some(estaVacio)

// Id con formato invalido y datos que rompen el schema son error del cliente (400)
const responderError = (res, error) => {
    if (error.name === "CastError") {
        return res.status(400).json({ mensaje: "Id no valido" })
    }

    if (error.name === "ValidationError") {
        return res.status(400).json({ mensaje: error.message })
    }

    console.error(error)
    res.status(500).json({ mensaje: "Error del servidor" })
}

app.get("/productos", async (req, res) => {
    try {
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.json(productos)
    } catch (error) {
        responderError(res, error)
    }
})

app.get("/productos/:id", async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: MENSAJE_NO_ENCONTRADO })
        }

        res.json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

app.post("/productos", async (req, res) => {
    try {
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: MENSAJE_CAMPOS })
        }

        const { nombre, descripcion, precio } = req.body
        const producto = await Producto.create({ nombre, descripcion, precio })

        res.status(201).json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

app.put("/productos/:id", async (req, res) => {
    try {
        // runValidators solo revisa los campos enviados, por eso se validan antes
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: MENSAJE_CAMPOS })
        }

        const { nombre, descripcion, precio } = req.body
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!producto) {
            return res.status(404).json({ mensaje: MENSAJE_NO_ENCONTRADO })
        }

        res.status(200).json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

app.delete("/productos/:id", async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: MENSAJE_NO_ENCONTRADO })
        }

        res.status(200).json({ mensaje: "Producto eliminado", producto })
    } catch (error) {
        responderError(res, error)
    }
})

// El servidor solo arranca si hay base de datos, para no aceptar peticiones que van a fallar
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Conectado a MongoDB")
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch(error => {
        console.error("Error al conectar con MongoDB:", error.message)
        process.exit(1)
    })
