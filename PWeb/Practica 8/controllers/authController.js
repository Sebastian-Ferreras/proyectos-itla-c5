const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Usuario = require("../models/Usuario")

const RONDAS_BCRYPT = 10
const DURACION_TOKEN = "1h"
const CODIGO_DUPLICADO = 11000

const esTextoVacio = valor => typeof valor !== "string" || valor.trim() === ""

// Datos publicos del usuario, sin la clave
const datosPublicos = usuario => ({
    _id: usuario._id,
    nombre: usuario.nombre,
    email: usuario.email
})

const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body || {}

        if ([nombre, email, password].some(esTextoVacio)) {
            return res.status(400).json({ mensaje: "Los campos nombre, email y password son obligatorios" })
        }

        const existente = await Usuario.findOne({ email: email.trim().toLowerCase() })

        if (existente) {
            return res.status(409).json({ mensaje: "Ya existe un usuario con ese email" })
        }

        const passwordHash = await bcrypt.hash(password, RONDAS_BCRYPT)
        const usuario = await Usuario.create({ nombre, email, password: passwordHash })

        res.status(201).json({ mensaje: "Usuario registrado", usuario: datosPublicos(usuario) })
    } catch (error) {
        // Dos registros simultaneos pueden pasar la busqueda, el indice unico los frena
        if (error.code === CODIGO_DUPLICADO) {
            return res.status(409).json({ mensaje: "Ya existe un usuario con ese email" })
        }

        console.error(error)
        res.status(500).json({ mensaje: "Error del servidor" })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body || {}

        if ([email, password].some(esTextoVacio)) {
            return res.status(400).json({ mensaje: "Los campos email y password son obligatorios" })
        }

        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() })
        const passwordValido = usuario && await bcrypt.compare(password, usuario.password)

        // Mismo mensaje en ambos casos para no revelar si el email existe
        if (!passwordValido) {
            return res.status(401).json({ mensaje: "Credenciales invalidas" })
        }

        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: DURACION_TOKEN })

        res.status(200).json({ mensaje: "Login exitoso", token, usuario: datosPublicos(usuario) })
    } catch (error) {
        console.error(error)
        res.status(500).json({ mensaje: "Error del servidor" })
    }
}

module.exports = { registro, login }
