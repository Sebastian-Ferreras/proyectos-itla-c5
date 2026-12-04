require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")

const PORT = process.env.PORT || 3000

const app = express()

app.use(express.json())

app.use("/productos", require("./routes/productoRoutes"))
app.use("/auth", require("./routes/authRoutes"))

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
