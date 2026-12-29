# Vida+ — Gestão de medicamentos

Aplicação web para gerenciamento de medicamentos, organização de alarmes e armazenamento de receitas médicas. O projeto utiliza arquitetura cliente-servidor, autenticação de usuários e persistência de dados em PostgreSQL.

## Demonstração do sistema

### Login
![Tela de login](docs/screenshots/LogIn.png)

### Dashboard
![Dashboard do Vida+](docs/screenshots/Dashboard.png)

### Medicamentos
![Tela de medicamentos](docs/screenshots/Medicamentos.png)

### Alarmes
![Tela de alarmes](docs/screenshots/Alarmes.png)

### Receitas
![Tela de receitas](docs/screenshots/Receitas.png)

## Funcionalidades

- **Autenticação:** cadastro, login e controle de acesso com JWT.
- **Medicamentos:** cadastro, listagem, edição e exclusão.
- **Alarmes:** criação, edição, exclusão e configuração de repetição diária.
- **Receitas médicas:** cadastro de informações e upload de arquivos PDF, JPG e PNG.
- **Segurança:** senhas protegidas com bcrypt e rotas privadas com autenticação.
- **Persistência:** armazenamento relacional com PostgreSQL e Prisma ORM.
- **Docker:** banco de dados configurado para execução em container.

## Tecnologias utilizadas

### Frontend

- Vue 3
- Vue Router
- Vite
- JavaScript
- Axios
- CSS

### Backend

- Node.js
- Express
- JavaScript
- Prisma ORM
- JWT (JSON Web Token)
- bcrypt
- Multer

### Banco de dados e infraestrutura

- PostgreSQL 17
- Docker e Docker Compose

## Arquitetura

```text
Vida+/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       └── server.js
├── docs/
│   └── screenshots/
├── src/
│   ├── assets/
│   ├── router/
│   ├── services/
│   ├── views/
│   ├── App.vue
│   └── main.js
├── docker-compose.yml
└── package.json
```

## Requisitos

- Node.js 20.19 ou superior
- npm
- Docker Desktop
- Git

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/vmchdoev/certificadora1.git
cd certificadora1
```

### 2. Configurar as variáveis de ambiente

Na raiz do projeto, crie um arquivo `.env`:

```env
DB_PASSWORD=sua_senha_local
```

Dentro da pasta `backend`, crie outro arquivo `.env`:

```env
DATABASE_URL="postgresql://vida_admin:sua_senha_local@localhost:5433/vida_mais?schema=public"
JWT_SECRET="substitua_por_uma_chave_secreta_forte"
```

Use a mesma senha nos dois arquivos e não compartilhe esses arquivos nem publique seus valores reais.

### 3. Iniciar o PostgreSQL

Na raiz do projeto:

```bash
docker compose up -d
```

### 4. Configurar o backend

```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

Para verificar a conexão com a API e o banco de dados, acesse `http://localhost:3000/api/health`.

### 5. Iniciar o frontend

Em outro terminal, volte à raiz do projeto:

```bash
cd ..
npm install
npm run dev
```

Acesse o endereço apresentado pelo Vite, normalmente `http://localhost:5173`.

## Endpoints principais da API

| Método | Endpoint                      | Descrição                  |
| ------ | ----------------------------- | -------------------------- |
| POST   | `/api/auth/register`          | Cadastro de usuário        |
| POST   | `/api/auth/login`             | Autenticação               |
| GET    | `/api/health`                 | Verificação da API e banco |
| GET    | `/api/medications`            | Listar medicamentos        |
| POST   | `/api/medications`            | Cadastrar medicamento      |
| PUT    | `/api/medications/:id`        | Atualizar medicamento      |
| DELETE | `/api/medications/:id`        | Excluir medicamento        |
| GET    | `/api/alarms`                 | Listar alarmes             |
| POST   | `/api/alarms`                 | Criar alarme               |
| PUT    | `/api/alarms/:id`             | Atualizar alarme           |
| DELETE | `/api/alarms/:id`             | Excluir alarme             |
| GET    | `/api/prescriptions`          | Listar receitas            |
| POST   | `/api/prescriptions`          | Cadastrar receita          |
| GET    | `/api/prescriptions/:id/file` | Acessar arquivo            |
| DELETE | `/api/prescriptions/:id`      | Excluir receita            |

As rotas de medicamentos, alarmes e receitas exigem autenticação.

## Banco de dados

O banco PostgreSQL é gerenciado pelo Prisma ORM. O modelo contempla:

- Usuários
- Medicamentos
- Alarmes
- Receitas
- Registros de medicamentos

As migrations estão versionadas no repositório.

## Segurança

- Senhas armazenadas com hash bcrypt.
- Autenticação baseada em JWT.
- Proteção de rotas privadas.
- Verificação de propriedade dos registros para impedir acesso a dados de outros usuários.
- Validação de formatos e limite de tamanho para arquivos enviados.

## Objetivo acadêmico

O Vida+ foi desenvolvido como projeto acadêmico, com o objetivo de aplicar conceitos de desenvolvimento web, arquitetura cliente-servidor, criação de APIs REST, autenticação, persistência de dados e integração entre frontend e backend.

## Autor

Desenvolvido como projeto acadêmico de Engenharia de Computação.

**Repositório:** https://github.com/vmchdoev/certificadora1
