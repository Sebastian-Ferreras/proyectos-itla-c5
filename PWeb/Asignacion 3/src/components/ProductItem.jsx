// Un producto de la lista
function ProductItem({ product, onToggle, onDelete }) {
    return (
        <li className={product.done ? "item done" : "item"}>
            <input
                type="checkbox"
                checked={product.done}
                onChange={() => onToggle(product.id)}
                aria-label={`Marcar ${product.name} como comprado`}
            />
            <span className="name" onClick={() => onToggle(product.id)}>
                {product.name}
            </span>
            <button type="button" className="delete" onClick={() => onDelete(product.id)}>
                Eliminar
            </button>
        </li>
    )
}

export default ProductItem
