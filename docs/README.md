# StockMaster Pro

Base criada a partir da documentacao da pasta `C:\Codex, StockerMaster`.

## Como rodar

1. Copie `.env.example` para `.env` e ajuste `DATABASE_URL`.
2. Instale dependencias com `npm install`.
3. Execute a migracao: `npm run db:migrate`.
4. Execute o seed: `npm run db:seed`.
5. Crie o primeiro administrador: `npm run create:admin`.
6. Inicie a API e a UI estatica: `npm start`.

## Deploy

Para hospedar no Render com GitHub, veja `docs/DEPLOY_RENDER.md`.

## Rotas principais

- `POST /api/v1/auth/login`
- `GET /api/v1/health`
- `POST /api/v1/auth/recover`
- `GET /api/v1/dashboard/metrics`
- `GET /api/v1/dashboard/chart`
- `GET /api/v1/products`
- `POST /api/v1/products`
- `PUT /api/v1/products/:id`
- `DELETE /api/v1/products/:id`
- `POST /api/v1/movements/in`
- `POST /api/v1/movements/out`
- `GET /api/v1/movements/history`
- `GET /api/v1/reports/pdf`
- `GET /api/v1/reports/excel`
