# Práctica 7 - API de productos con MongoDB

API REST de productos (Express + Mongoose). Los datos viven en MongoDB y se conservan al reiniciar el servidor.

## Cómo ejecutar

1. Crea un cluster gratuito en MongoDB Atlas, un usuario de base de datos y copia la cadena de conexión con `/tienda` al final
2. Copia `.env.example` a `.env` y pon tu cadena de conexión
3. Ejecuta:

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Endpoints

| Método | Ruta              | Respuesta                                  |
|--------|-------------------|--------------------------------------------|
| GET    | /productos        | 200 con la lista (más recientes primero)   |
| GET    | /productos/:id    | 200, 404 si no existe, 400 si el id es inválido |
| POST   | /productos        | 201 con el producto creado, 400 si faltan campos |
| PUT    | /productos/:id    | 200, 404 si no existe, 400 si faltan campos |
| DELETE | /productos/:id    | 200 con mensaje y producto eliminado, 404 si no existe |

