# Análise Técnica: Evolução da Aplicação

Este documento apresenta a análise técnica para a migração e expansão do Coffee Delivery App.

## 1. Banco de Dados: SQL vs NoSQL

Para esta aplicação, a recomendação é utilizar **SQL (PostgreSQL)**.

### Por que SQL?
- **Estrutura Relacional**: Temos entidades bem definidas que se relacionam entre si (Usuários, Produtos/Cafés, Pedidos, Itens do Pedido).
- **Integridade de Dados**: Em um sistema de vendas e pagamentos, a consistência e integridade dos dados (ACID) são fundamentais.
- **Consultas Complexas**: Relatórios de vendas e histórico de pedidos são mais fáceis de implementar com SQL.
- **Escalabilidade**: Para o escopo de um e-commerce de estudos, o PostgreSQL oferece excelente performance e ferramentas de ORM (como Prisma) que facilitam o desenvolvimento.

**NoSQL (MongoDB)** seria uma opção se os produtos tivessem atributos extremamente variados ou se precisássemos de uma leitura massiva de dados não estruturados, o que não é o caso aqui.

---

## 2. Arquitetura: Next.js vs API à Parte

A recomendação é realizar **tudo dentro do Next.js (App Router)**.

### Vantagens:
- **Full-stack by default**: O Next.js permite criar rotas de backend (API Routes) e processar dados no servidor (Server Actions) sem a necessidade de um servidor Node.js/Express separado.
- **Simplicidade**: Menos repositórios para gerenciar e deploy unificado.
- **SEO e Performance**: O uso de Server Components melhora o carregamento inicial e a indexação.
- **Fake Payment System**: Podemos simular a lógica de pagamento em Server Actions de forma segura e eficiente.

Não há necessidade de uma API à parte, a menos que você pretenda ter outros clientes (mobile nativo ou outros frontends) consumindo a mesma base no futuro próximo.

## 3. Stack Tecnológica

- **Framework**: Next.js (App Router)
- **Estilização**: Tailwind CSS + shadcn/ui (para componentes consistentes e acessíveis)
- **Ícones**: Lucide React (substituindo Phosphor Icons)
- **Gerenciamento de Estado/Cache**: TanStack Query (React Query)
- **Banco de Dados**: PostgreSQL (SQL) com **Prisma ORM**.
- **Internacionalização**: next-intl ou suporte nativo para i18n.

---

## 4. Sistema CMS e Administrativo

Para garantir que não haja custos e para fins de aprendizado completo, criaremos um **CMS Local (Dashboard Administrativo)** integrado diretamente no Next.js.
- **Vantagem**: Você terá controle total sobre os dados, aprenderá a criar rotas protegidas (Auth) e formulários complexos de gerenciamento.
- **Tecnologias**: Prisma para gerenciar as tabelas de `Coffee`, `Category`, etc.

---

## 5. Sistema de Pagamento Fake

É perfeitamente possível testar sem custos:

1. **Cartão de Crédito (Stripe Sandbox)**: O Stripe oferece um "Test Mode" gratuito onde você pode usar números de cartões de teste para simular pagamentos reais, inclusive com validações de erro, sem gastar nada.
2. **PIX (Mock/Simulação)**: Para o PIX, simularemos a geração de um QR Code (URL estática ou dinâmica fake) e um botão de "Confirmar Pagamento" que altera o status do pedido no banco de dados. Isso simula o fluxo real de webhook que uma API de verdade teria.

---

## 6. Infraestrutura e Deploy

- **Hospedagem**: Vercel (produção).
- **Banco de Dados (Produção)**: Neon (PostgreSQL Serverless).
- **Banco de Dados (Local)**: Docker com PostgreSQL na porta `6004`.
- **Internacionalização**: next-intl ou suporte nativo para i18n.

Utilizaremos o suporte nativo do Next.js ou a biblioteca `next-intl` para gerenciar as traduções.
- **Default**: `en`
- **Suportado**: `pt-br`
A detecção será baseada na rota (ex: `/pt-br/checkout` ou `/en/checkout`).

---

## 4. Sistema CMS

Sugerimos a integração com um **Headless CMS** ou a criação de um **Admin Dashboard simplificado** no próprio Next.js.
- **Headless CMS (ex: Sanity)**: Permite que você edite os cafés, preços e descrições através de uma interface visual externa sem mexer no código ou no banco manualmente.
- **Custom Admin**: Criar uma rota `/admin` protegida para gerenciar o banco de dados diretamente.
