const mongoose = require("mongoose")

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    // unique crea un indice en MongoDB que impide emails repetidos
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // aqui se guarda el hash de bcrypt, nunca la clave real
    password: { type: String, required: true }
})

module.exports = mongoose.model("Usuario", usuarioSchema)
