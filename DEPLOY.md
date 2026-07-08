# 🚀 Guia de Deployment - StockMaster Pro no Render

## Pré-requisitos

- Conta no [Render.com](https://render.com)
- Repositório GitHub conectado
- Node.js >= 20

## Passo 1: Preparação do Repositório

✅ Verificar se os seguintes arquivos estão presentes:
- `package.json` - Dependências do projeto
- `server.js` - Arquivo principal
- `Procfile` - Instrução de inicialização
- `.env.example` - Template de variáveis de ambiente
- `.gitignore` - Arquivos a ignorar

## Passo 2: Criar Banco de Dados PostgreSQL no Render

1. Acesse [Render Dashboard](https://dashboard.render.com)
2. Clique em `New +` → `PostgreSQL`
3. Configure:
   - **Name**: `stockmaster-db`
   - **Database**: `stockmaster`
   - **User**: `stockmaster` (ou seu usuário preferido)
   - **Region**: Escolha a região mais próxima
   - **PostgreSQL Version**: 15+

4. Após criar, copie a **External Database URL** (algo como `postgresql://user:pass@host:port/db`)

## Passo 3: Criar Web Service no Render

1. Clique em `New +` → `Web Service`
2. Conecte seu repositório GitHub
3. Configure:
   - **Name**: `stockmaster-api`
   - **Environment**: `Node`
   - **Region**: Mesma da database
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

## Passo 4: Adicionar Variáveis de Ambiente

No dashboard do Web Service, vá para `Environment` e adicione:

```
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:password@host:port/stockmaster
JWT_SECRET=seu-secreto-aleatorio-super-seguro-aqui
JWT_EXPIRES_IN=8h
CORS_ORIGIN=https://seu-dominio.com
```

**⚠️ Importante:**
- `JWT_SECRET`: Use uma chave aleatória e segura. Gere com: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `CORS_ORIGIN`: Defina como seu domínio de frontend ou `*` para permitir todos

## Passo 5: Executar Migrations no Banco

Após o deploy inicial, execute as migrations:

```bash
# Via Render Shell
npm run db:migrate
npm run db:seed
npm run create:admin
```

Ou execute manualmente:

1. Acesse o banco em Render
2. Use psql ou DBeaver para conectar
3. Execute os scripts SQL em:
   - `database/migrations/001_create_stockmaster_schema.sql`
   - `database/seed/001_seed_initial_data.sql`

## Passo 6: Criar Admin (Opcional)

```bash
npm run create:admin
```

Seguindo os prompts no terminal.

## 🔍 Verificar o Deploy

Após o deploy, tente acessar:
```
https://seu-app.onrender.com/api/v1/saude
```

## Troubleshooting

### Build falha com erro de dependências
- Limpe o cache: Settings → Clear Build Cache
- Reinstale: `npm install`

### Erro de conexão ao banco
- Verifique a `DATABASE_URL`
- Confirme que a database está ativa
- Teste a conexão com `psql`

### JWT_SECRET não funciona
- Gere uma nova chave com: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Atualize em Environment Variables

### Problema com CORS
- Se frontend está em outro domínio, defina `CORS_ORIGIN` com o URL correto
- Exemplo: `https://meu-frontend.vercel.app`

## Escalabilidade (Próximos Passos)

- Monitor de performance em Render Dashboard
- Auto-scaling configurável
- Backups automáticos do PostgreSQL
- SSL/TLS habilitado por padrão

---

✅ Deploy concluído com sucesso!
