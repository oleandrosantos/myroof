# MyRoof - ERP para sua Casa 🏠

O **MyRoof** é uma plataforma pessoal projetada para gerenciar todo o ciclo de vida de um imóvel, desde a compra na planta até a gestão do dia a dia. Este repositório contém o MVP funcional focado no Dashboard Financeiro e Cadastro de Imóveis.

## 🚀 Tecnologias Utilizadas

- **Frontend/Backend:** [Nuxt 4](https://nuxt.com/) (Vue 3 + Nitro)
- **Linguagem:** TypeScript
- **Banco de Dados:** PostgreSQL
- **ORM:** [Prisma v7](https://www.prisma.io/)
- **Estilização:** TailwindCSS + Shadcn Vue
- **Estado Global:** Pinia
- **Matemática Financeira:** Decimal.js (Alta precisão)

## 🛠️ Pré-requisitos

Antes de começar, você precisará ter instalado:
- [Node.js 20+](https://nodejs.org/)
- [Docker](https://www.docker.com/) (para rodar o PostgreSQL localmente)
- Gerenciador de pacotes `npm` ou `bun`

## 📦 Configuração e Instalação

1. **Clonar o Repositório:**
   ```bash
   git clone https://github.com/seu-usuario/myroof.git
   cd myroof
   ```

2. **Instalar Dependências:**
   ```bash
   npm install
   ```

3. **Configurar Ambiente:**
   Crie um arquivo `.env` na raiz do projeto seguindo o modelo:
   ```env
   DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/myroof?schema=public"
   ```

4. **Subir o Banco de Dados (Docker):**
   Caso não tenha um PostgreSQL rodando, você pode usar um container:
   ```bash
   docker run --name myroof-db -e POSTGRES_PASSWORD=randompassword -e POSTGRES_USER=johndoe -e POSTGRES_DB=myroof -p 5432:5432 -d postgres
   ```

5. **Executar Migrations do Prisma:**
   ```bash
   npx prisma migrate dev --name init
   ```

6. **Rodar o Projeto em Desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse: [http://localhost:3000](http://localhost:3000)

## 🏗️ Estrutura do Projeto

- `server/api/`: Rotas de backend (Auth, Imóveis, Financeiro, Dashboard).
- `server/tasks/`: Tarefas agendadas (ex: Busca automática do INCC).
- `pages/`: Páginas do sistema (Dashboard, Cadastro).
- `components/`: Componentes reutilizáveis (Shadcn UI).
- `stores/`: Gerenciamento de estado global com Pinia.
- `prisma/`: Definição do schema do banco de dados.

## ✅ Funcionalidades Implementadas (MVP)

- [x] **Autenticação:** Fluxo básico de Registro e Login.
- [x] **Cadastro de Imóvel:** Registro de valores de compra, entrada, FGTS e subsídio.
- [x] **Controle Financeiro:** Lançamento de parcelas da construtora e dados de financiamento bancário.
- [x] **Dashboard:** Painel com indicadores de Total Investido, Saldo Devedor e Próximos Vencimentos.
- [x] **Integração INCC:** Cache local e projeção de valores corrigidos pelo índice.

## 🧪 Testes

- **Unitários/Integração:** `npm run test` (Vitest)
- **End-to-End:** `npx playwright test`

## 📄 Licença

Este projeto é de uso pessoal e educacional.
