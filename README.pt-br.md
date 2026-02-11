# Coffee Delivery ☕ (Versão PT-BR)

[Click here for the English version (EN)](./README.md)

Bem-vindo ao projeto **Coffee Delivery**! Esta é uma aplicação Next.js full-stack migrada de um projeto legado em Vite. Oferece uma experiência premium de entrega de café com internacionalização (i18n), catálogo dinâmico e um painel administrativo completo.

## 🚀 Tecnologias

Este projeto foi construído com as tecnologias mais modernas de desenvolvimento web:

- **Next.js 15 (App Router)** - Framework React para produção.
- **TypeScript** - Para tipagem estática e melhor experiência do desenvolvedor.
- **Prisma 7** - ORM moderno para interação com o banco de dados.
- **PostgreSQL** - Banco de dados relacional para armazenamento persistente.
- **Tailwind CSS & shadcn/ui** - Para estilização e componentes de UI premium.
- **next-intl** - Suporte robusto a internacionalização (EN/PT-BR).
- **TanStack Query** - Gerenciamento de estado e busca de dados eficiente.
- **Lucide React** - Ícones consistentes e elegantes.

## ✨ Funcionalidades

- **Catálogo Dinâmico**: Os produtos de café são buscados diretamente do banco de dados PostgreSQL.
- **Suporte a i18n**: Localização completa para Inglês e Português.
- **Carrinho de Compras**: Gerenciamento de carrinho em tempo real com preços localizados.
- **Checkout Avançado**: Fluxo de checkout com validação de formulário (Zod + React Hook Form).
- **Suporte a Pagamento Fake**: Simulação de Stripe e PIX documentada. Veja o [Guia de Pagamento](./docs/pagamento-fake.md).
- **Dashboard Administrativo (CMS)**:
  - **Métricas**: Visão geral de faturamento, pedidos e produtos.
  - **Gestão de Catálogo**: Operações completas de CRUD para produtos e categorias.
  - **Controle de Pedidos**: Monitoramento e atualização do status de entrega.
- **Design Responsivo**: Experiência premium em todos os tamanhos de tela.

## 🛠️ Começando

### Pré-requisitos

- Node.js (v18 ou superior)
- Docker (para o banco de dados local)
- pnpm (recomendado)

### Instalação

1. Clone o repositório:
   ```bash
   git clone [repository-url]
   cd coffee-delivery-app
   ```

2. Instale as dependências:
   ```bash
   pnpm install
   ```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env` na raiz:
   ```env
   DATABASE_URL="postgresql://johndoe:randompassword@localhost:6004/coffee_delivery?schema=public"
   ```

4. Inicie o banco de dados local:
   ```bash
   docker compose up -d
   ```

5. Execute as migrações do Prisma e popule o banco:
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

6. Inicie o servidor de desenvolvimento:
   ```bash
   pnpm dev
   ```

Acesse [http://localhost:3000](http://localhost:3000) para ver a aplicação.

## 📂 Estrutura do Projeto

- `src/app/[locale]`: Páginas do Next.js com roteamento por prefixo de idioma.
- `src/components`: Componentes de UI incluindo shadcn/ui e componentes customizados.
- `src/contexts`: Provedores de contexto (Carrinho, etc.).
- `src/hooks`: Hooks customizados para lógica de negócio.
- `src/lib`: Funções utilitárias e configurações de bibliotecas (Prisma, etc.).
- `messages/`: Arquivos JSON de tradução para i18n.
- `prisma/`: Schema do banco de dados e scripts de seed.

## 📝 Licença

Este projeto está sob a licença MIT.
