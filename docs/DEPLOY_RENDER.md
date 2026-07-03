# Deploy no Render

Este projeto esta preparado para deploy via Blueprint do Render usando o arquivo `render.yaml`.

## 1. Publicar no GitHub

Crie um repositorio no GitHub com o nome:

```text
stockmaster-pro
```

Depois, na pasta do projeto:

```bash
git init
git branch -M main
git add .
git commit -m "Initial StockMaster Pro structure"
git remote add origin https://github.com/joaovictor12-lab/stockmaster-pro.git
git push -u origin main
```

## 2. Criar Blueprint no Render

No Render, escolha **New > Blueprint** e selecione:

```text
https://github.com/joaovictor12-lab/stockmaster-pro
```

O Render vai ler `render.yaml` e criar:

- Web Service `stockmaster-pro`
- Banco PostgreSQL `stockmaster-postgres`
- Disco persistente para `/uploads`
- Health check em `/api/v1/health`

## 3. Variaveis que o Render vai pedir

Durante a criacao, preencha:

```env
ADMIN_EMAIL=seu-email@dominio.com
ADMIN_PASSWORD=sua-senha-forte
```

O `JWT_SECRET` sera gerado automaticamente pelo Render.

## 4. Banco e usuario inicial

O Blueprint executa:

```bash
npm run db:migrate
```

antes de iniciar cada deploy, e executa uma unica vez:

```bash
npm run db:seed && npm run create:admin
```

apos o primeiro deploy bem-sucedido.

## 5. URL final

Se mantiver o nome do servico, o app ficara em:

```text
https://stockmaster-pro.onrender.com
```

Caso o Render altere o subdominio, atualize `CORS_ORIGIN` no painel para a URL final.
