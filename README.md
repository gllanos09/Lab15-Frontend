# Frontend Marketplace — Laboratorio 15 (DAWA)

Aplicación Next.js (App Router, TypeScript, Tailwind CSS) que consume la API del
mini marketplace.

## Requisitos

- Node 18.18 o superior
- El backend corriendo (por defecto en `http://localhost:3001`)

## Instalación

```bash
npm install
cp .env.example .env.local   # ajustar la URL de la API
npm run dev
```

La aplicación queda en `http://localhost:3000`.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL base de la API, por ejemplo `http://localhost:3001/api` |
| `JWT_SECRET` | Misma clave del backend; el middleware la usa para validar el token |

## Páginas

| Ruta | Descripción | Acceso |
|---|---|---|
| `/login` | Inicio de sesión | Público |
| `/register` | Registro (crea CUSTOMER) | Público |
| `/` | Catálogo con filtro por categorías | CUSTOMER y ADMIN |
| `/products/[id]` | Detalle del producto | CUSTOMER y ADMIN |
| `/admin` | CRUD de productos | Solo ADMIN |
| `/no-autorizado` | Aviso 403 | — |

## Protección de rutas

`src/middleware.ts` lee el token desde la cookie, lo verifica con `jose` y aplica
la matriz de permisos:

| Rol | Páginas permitidas |
|---|---|
| CUSTOMER | `/`, `/products/[id]` |
| ADMIN | `/`, `/products/[id]`, `/admin` |

Si no hay sesión redirige a `/login`; si el rol no alcanza, a `/no-autorizado`.

## Estructura

```
src/
  app/            páginas del App Router
  components/     Navbar, Footer, CategoryFilter
  context/        AuthContext (sesión en localStorage + cookie)
  types/          interfaces compartidas
  middleware.ts   protección de rutas por rol
```

## Despliegue en Vercel

1. Importar el repositorio en Vercel.
2. Definir `NEXT_PUBLIC_API_URL` con la URL del backend en Render y `JWT_SECRET`.
3. Agregar el dominio resultante a la configuración CORS del backend.
