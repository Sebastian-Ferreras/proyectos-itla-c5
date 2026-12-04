# Práctica 8 - Arquitectura MVC y autenticación con JWT

API de productos (Express + Mongoose) organizada con MVC y protegida con usuarios y tokens JWT.

## Cómo ejecutar

1. Copia `.env.example` a `.env` y completa `MONGODB_URI` y una `JWT_SECRET` larga
2. Ejecuta:

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Estructura

```text
app.js            configura Express, conecta a MongoDB y monta las rutas
models/           Producto y Usuario
controllers/      lógica de productos y de autenticación
routes/           rutas de /productos y /auth
middlewares/      verificación del token JWT
```

## Endpoints

| Método | Ruta             | Acceso       | Respuesta                                      |
|--------|------------------|--------------|------------------------------------------------|
| POST   | /auth/registro   | Público      | 201, 400 si faltan campos, 409 si el email existe |
| POST   | /auth/login      | Público      | 200 con token, 400 si faltan campos, 401 si las credenciales son inválidas |
| GET    | /productos       | Público      | 200 con la lista                               |
| GET    | /productos/:id   | Público      | 200, 404 si no existe, 400 si el id es inválido |
| POST   | /productos       | Requiere token | 201, 400 si faltan campos, 401 sin token     |
| PUT    | /productos/:id   | Requiere token | 200, 404, 400, 401                           |
| DELETE | /productos/:id   | Requiere token | 200, 404, 401                                |

El token se envía en el encabezado `Authorization: Bearer TU_TOKEN` y dura 1 hora.
