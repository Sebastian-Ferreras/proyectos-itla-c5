const formulario = document.getElementById("formulario")
const entrada = document.getElementById("entrada")
const lista = document.getElementById("lista")
const vacio = document.getElementById("vacio")
const contador = document.getElementById("contador")
const btnOrdenar = document.getElementById("btnOrdenar")

let productos = []
let siguienteId = 1
let ascendente = true

function agregarProducto(nombre) {
  productos.push({ id: siguienteId, nombre: nombre, completado: false })
  siguienteId++
  renderLista()
}

function alternarCompletado(id) {
  productos.forEach(function (producto) {
    if (producto.id === id) {
      producto.completado = !producto.completado
    }
  })
  renderLista()
}

function eliminarProducto(id) {
  productos = productos.filter(function (producto) {
    return producto.id !== id
  })
  renderLista()
}

function ordenarProductos() {
  productos.sort(function (a, b) {
    const resultado = a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
    return ascendente ? resultado : -resultado
  })
  ascendente = !ascendente
  btnOrdenar.textContent = ascendente ? "Ordenar A-Z" : "Ordenar Z-A"
  renderLista()
}

function crearItem(producto) {
  const item = document.createElement("li")
  item.className = "item"
  if (producto.completado) {
    item.classList.add("completado")
  }

  const casilla = document.createElement("input")
  casilla.type = "checkbox"
  casilla.checked = producto.completado
  casilla.addEventListener("change", function () {
    alternarCompletado(producto.id)
  })

  const nombre = document.createElement("span")
  nombre.className = "nombre"
  nombre.textContent = producto.nombre
  nombre.addEventListener("click", function () {
    alternarCompletado(producto.id)
  })

  const boton = document.createElement("button")
  boton.type = "button"
  boton.className = "eliminar"
  boton.textContent = "Eliminar"
  boton.addEventListener("click", function () {
    eliminarProducto(producto.id)
  })

  item.append(casilla, nombre, boton)
  return item
}

function renderLista() {
  lista.innerHTML = ""
  productos.forEach(function (producto) {
    lista.appendChild(crearItem(producto))
  })

  if (productos.length === 0) {
    vacio.classList.remove("oculto")
  } else {
    vacio.classList.add("oculto")
  }

  const total = productos.length
  contador.textContent = total + (total === 1 ? " producto" : " productos")
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault()
  const texto = entrada.value.trim()
  if (texto === "") {
    entrada.value = ""
    entrada.focus()
    return
  }
  agregarProducto(texto)
  entrada.value = ""
  entrada.focus()
})

btnOrdenar.addEventListener("click", ordenarProductos)

renderLista()
