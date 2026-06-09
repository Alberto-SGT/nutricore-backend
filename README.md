# nutricore-backend

API REST para gestión de alimentos y valores nutricionales.

## Stack
- Node.js 20 + Express
- PostgreSQL 15
- Prisma ORM
- Jest + Supertest

## Arrancar en local
```bash
cp .env.example .env
npm install
npm run dev
```

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/alimentos | Lista todos los alimentos |
| GET | /api/alimentos/:id | Obtiene un alimento |
| POST | /api/alimentos | Crea un alimento |
| PUT | /api/alimentos/:id | Actualiza un alimento |
| DELETE | /api/alimentos/:id | Elimina un alimento |

## Parte del proyecto NutriCore
- [nutricore-frontend](https://github.com/Alberto-SGT/nutricore-frontend)
- [nutricore-infra](https://github.com/Alberto-SGT/nutricore-infra)
