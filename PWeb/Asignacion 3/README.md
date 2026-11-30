# Asignación 3 - Lista de la compra (React)

Parte 2 de la Asignación 3 de Programación Web: la lista de la compra de la Práctica 4, reconstruida con React y Vite. Permite agregar, marcar, eliminar y ordenar productos, muestra los pendientes y guarda la lista en `localStorage`.

## Requisitos

- Node.js 20 o superior

## Instalar y ejecutar

```bash
npm install
npm run dev
```

La aplicación queda en http://localhost:5173

## Otros comandos

```bash
npm run build     # build de producción en dist/
npm run lint      # revisa el código con oxlint
```

## Estructura

```text
src/
├── App.jsx                     Estado, localStorage y lógica de la lista
├── components/
│   ├── ProductForm.jsx         Formulario para agregar productos
│   └── ProductItem.jsx         Un producto de la lista
├── index.css                   Estilos
└── main.jsx                    Punto de entrada
```
