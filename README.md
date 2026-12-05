# Posts

App para crear, listar, filtrar y eliminar posts.

- Front: React + Redux Toolkit (Vite)
- API: Node.js + Express
- Base de datos: PostgreSQL

## Cómo correrlo

Necesitas Node 20 o superior y Docker.

```bash
# 1. Base de datos
docker compose up -d

# 2. API (puerto 3001; la tabla se crea sola al arrancar)
cd api
npm install
DATABASE_URL=postgres://posts:posts@localhost:5432/posts npm start

# 3. Front (en otra terminal)
cd web
npm install
npm run dev
```

Abre http://localhost:5173.

## API

| Método | Ruta             | Respuesta               |
|--------|------------------|-------------------------|
| GET    | /api/posts       | Todos los posts         |
| POST   | /api/posts       | El post creado (201)    |
| DELETE | /api/posts/:id   | El post eliminado       |

Ejemplo de post: `{ "id": 1, "name": "Hola", "description": "Mundo", "createdAt": "..." }`

La base guarda las columnas en snake_case (`created_at`) y la API responde en camelCase (`createdAt`).

## Notas

- La lista completa se pide una sola vez al cargar la vista. Al crear o eliminar, Redux actualiza la lista con lo que responde la API.
- El filtro por nombre es local, no llama a la API.

## Pruebas

```bash
cd api && DATABASE_URL=postgres://posts:posts@localhost:5432/posts npm test
cd web && npm test
```
