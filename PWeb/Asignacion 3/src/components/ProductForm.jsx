import { useState } from "react"

// Formulario controlado que avisa al padre con onAdd
function ProductForm({ onAdd }) {
    const [name, setName] = useState("")

    function handleSubmit(event) {
        event.preventDefault()
        const trimmed = name.trim()
        // No agrega vacios pero limpia el campo
        if (trimmed !== "") {
            onAdd(trimmed)
        }
        setName("")
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Escribe un producto"
                autoComplete="off"
            />
            <button type="submit">Agregar</button>
        </form>
    )
}

export default ProductForm
