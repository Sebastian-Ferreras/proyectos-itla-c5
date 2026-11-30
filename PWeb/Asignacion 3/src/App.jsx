import { useEffect, useState } from "react"
import ProductForm from "./components/ProductForm.jsx"
import ProductItem from "./components/ProductItem.jsx"

// Clave de la lista en localStorage
const STORAGE_KEY = "lista-compra"

// Lee la lista guardada o empieza vacia
function loadProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
        return Array.isArray(saved) ? saved : []
    } catch {
        return []
    }
}

// Componente principal con el estado de la lista
function App() {
    // Se pasa la funcion sin llamar para leer solo en el primer render
    const [products, setProducts] = useState(loadProducts)
    // true ordena A-Z y false ordena Z-A
    const [ascending, setAscending] = useState(true)

    // Guarda la lista en cada cambio
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    }, [products])

    // Se calcula en cada render
    const pending = products.filter((product) => !product.done).length

    function addProduct(name) {
        setProducts([...products, { id: crypto.randomUUID(), name, done: false }])
    }

    function toggleProduct(id) {
        setProducts(
            products.map((product) =>
                product.id === id ? { ...product, done: !product.done } : product,
            ),
        )
    }

    function deleteProduct(id) {
        setProducts(products.filter((product) => product.id !== id))
    }

    // Alterna el orden; localeCompare respeta tildes
    function sortProducts() {
        const direction = ascending ? 1 : -1
        const sorted = [...products].sort(
            (a, b) => direction * a.name.localeCompare(b.name, "es", { sensitivity: "base" }),
        )
        setProducts(sorted)
        setAscending(!ascending)
    }

    return (
        <main className="container">
            <h1>Lista de la compra</h1>

            <ProductForm onAdd={addProduct} />

            <div className="bar">
                <span>{pending} {pending === 1 ? "pendiente" : "pendientes"}</span>
                <button type="button" className="secondary" onClick={sortProducts}>
                    {ascending ? "Ordenar A-Z" : "Ordenar Z-A"}
                </button>
            </div>

            <ul className="list">
                {products.map((product) => (
                    <ProductItem
                        key={product.id}
                        product={product}
                        onToggle={toggleProduct}
                        onDelete={deleteProduct}
                    />
                ))}
            </ul>

            {products.length === 0 && <p className="empty">Tu lista esta vacia</p>}
        </main>
    )
}

export default App
