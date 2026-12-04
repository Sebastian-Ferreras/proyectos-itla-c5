const jwt = require("jsonwebtoken")

const PREFIJO_BEARER = "Bearer "

// Deja pasar la peticion solo si trae un token valido
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    if (!encabezado || !encabezado.startsWith(PREFIJO_BEARER)) {
        return res.status(401).json({ mensaje: "Falta el token de autenticacion" })
    }

    const token = encabezado.slice(PREFIJO_BEARER.length)

    try {
        // verify lanza error si el token fue alterado o ya expiro
        req.usuario = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (error) {
        res.status(401).json({ mensaje: "Token invalido o expirado" })
    }
}

module.exports = verificarToken
