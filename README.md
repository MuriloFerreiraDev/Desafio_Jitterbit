# 📦 API de Pedidos — Node.js + PostgreSQL + JWT + Swagger

API REST para gerenciamento de pedidos desenvolvida com Node.js, PostgreSQL, autenticação JWT e documentação via Swagger.

---

## 🗂 Estrutura do Projeto

```
api-pedidos/
├── index.js                          # Ponto de entrada da aplicação
├── .env                              # Variáveis de ambiente
├── package.json                      # Dependências do projeto
└── src/
    ├── config/
    │   └── swagger.js                # Configuração do Swagger
    ├── controllers/
    │   ├── authController.js         # Lógica de autenticação
    │   └── orderController.js        # Lógica dos pedidos
    ├── services/
    │   └── orderService.js           # Regras de negócio e mapping
    ├── models/
    │   └── orderModel.js             # Queries no banco de dados
    ├── middlewares/
    │   └── authMiddleware.js         # Validação do token JWT
    ├── routes/
    │   ├── authRoutes.js             # Rotas de autenticação
    │   └── orderRoutes.js            # Rotas dos pedidos
    └── database/
        ├── db.js                     # Conexão com o PostgreSQL
        └── migrations.sql            # Criação das tabelas
```

---

## 🏗 Arquitetura

O projeto segue o padrão **MVC com camada Service**:

| Camada | Responsabilidade |
|--------|-----------------|
| **Routes** | Definição dos endpoints e aplicação do middleware |
| **Controller** | Recebe a requisição e retorna a resposta |
| **Service** | Regras de negócio e mapping dos dados |
| **Model** | Comunicação com o banco de dados |
| **Middleware** | Validação do token JWT |

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org) v18+
- [PostgreSQL](https://www.postgresql.org) v14+

---

## 🚀 Instalação e Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Edite o arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=pedidos_db
PORT=3000

JWT_SECRET=sua_chave_secreta_jwt
JWT_EXPIRES_IN=1h
```

### 3. Criar o banco de dados

No PostgreSQL, crie o banco:

```sql
CREATE DATABASE pedidos_db;
```

### 4. Executar as migrations

```bash
psql -U postgres -d pedidos_db -f src/database/migrations.sql
```

As tabelas criadas serão:

**Tabela Order**
| Coluna | Tipo |
|--------|------|
| orderId | VARCHAR(100) PK |
| value | NUMERIC(10,2) |
| creationDate | TIMESTAMP |

**Tabela Items**
| Coluna | Tipo |
|--------|------|
| id | SERIAL PK |
| orderId | VARCHAR(100) FK |
| productId | INTEGER |
| quantity | INTEGER |
| price | NUMERIC(10,2) |

### 5. Rodar o servidor

```bash
node index.js
```

Saída esperada:
```
Conectado ao PostgreSQL com sucesso!
Swagger disponível em http://localhost:3000/api-docs
Servidor rodando em http://localhost:3000
```

---

## 🔐 Autenticação JWT

Todos os endpoints de pedidos são protegidos. É necessário obter um token antes de usá-los.

### Login

**POST** `http://localhost:3000/auth/login`

```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Resposta:**
```json
{
  "message": "Login realizado com sucesso!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Usar o token

Adicione o token no header de todas as requisições:

```
Authorization: Bearer <token>
```

---

## 📡 Endpoints

### Auth

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/auth/login` | Realizar login e obter token JWT |

### Orders

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | `/order` | Criar um novo pedido | ✅ |
| GET | `/order/list` | Listar todos os pedidos | ✅ |
| GET | `/order/:orderId` | Buscar pedido por ID | ✅ |
| PUT | `/order/:orderId` | Atualizar pedido por ID | ✅ |
| DELETE | `/order/:orderId` | Deletar pedido por ID | ✅ |

---

## 📥 Exemplos de Requisição

### Criar pedido

```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}'
```

### Buscar pedido por ID

```bash
curl --location 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Authorization: Bearer <token>'
```

### Listar todos os pedidos

```bash
curl --location 'http://localhost:3000/order/list' \
--header 'Authorization: Bearer <token>'
```

### Atualizar pedido

```bash
curl --location --request PUT 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer <token>' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 15000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 2,
      "valorItem": 7500
    }
  ]
}'
```

### Deletar pedido

```bash
curl --location --request DELETE 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Authorization: Bearer <token>'
```

---

## 🔄 Mapping dos Campos

A API realiza a transformação automática dos campos recebidos no body para o formato salvo no banco:

| Body recebido | Banco de dados |
|---------------|----------------|
| numeroPedido | orderId |
| valorTotal | value |
| dataCriacao | creationDate |
| idItem | productId |
| quantidadeItem | quantity |
| valorItem | price |

---

## 📄 Documentação Swagger

Com o servidor rodando, acesse a documentação interativa:

```
http://localhost:3000/api-docs
```

No Swagger é possível:
- Visualizar todos os endpoints
- Testar as requisições diretamente pelo navegador
- Autenticar com o token JWT clicando em **Authorize**

---

## 📦 Dependências

| Pacote | Versão | Uso |
|--------|--------|-----|
| express | ^4.18.0 | Framework web |
| pg | ^8.11.0 | Conexão com PostgreSQL |
| jsonwebtoken | ^9.0.0 | Autenticação JWT |
| swagger-jsdoc | ^6.2.8 | Geração da documentação |
| swagger-ui-express | ^5.0.0 | Interface do Swagger |
| dotenv | ^16.0.0 | Variáveis de ambiente |
