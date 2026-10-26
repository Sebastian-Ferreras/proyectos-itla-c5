const cuerpo = document.body
const botonModo = document.getElementById("btn-modo")
const botonLike = document.getElementById("btn-like")
const contadorLike = document.getElementById("contador-like")
const botonLeerMas = document.getElementById("btn-leer-mas")
const textoSobreMi = document.getElementById("texto-sobre-mi")

let totalLikes = 0

function actualizarTextoModo() {
    if (cuerpo.classList.contains("modo-oscuro")) {
        botonModo.textContent = "Modo claro"
    } else {
        botonModo.textContent = "Modo oscuro"
    }
}

function alternarModo() {
    cuerpo.classList.toggle("modo-oscuro")
    actualizarTextoModo()
}

function sumarLike() {
    totalLikes++
    contadorLike.textContent = totalLikes + " me gusta"
}

function alternarTexto() {
    textoSobreMi.classList.toggle("recortado")
    if (textoSobreMi.classList.contains("recortado")) {
        botonLeerMas.textContent = "Leer mas"
    } else {
        botonLeerMas.textContent = "Leer menos"
    }
}

botonModo.addEventListener("click", alternarModo)
botonLike.addEventListener("click", sumarLike)
botonLeerMas.addEventListener("click", alternarTexto)

actualizarTextoModo()
