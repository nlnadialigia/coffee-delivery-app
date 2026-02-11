# Coffee Delivery ☕

[Clique aqui para a versão em Português (PT-BR)](./README.pt-br.md)

Welcome to the **Coffee Delivery** project! This is a full-stack Next.js application migrated from a legacy Vite project. It offers a premium coffee delivery experience with internationalization (i18n), a dynamic catalog, and a comprehensive administrative dashboard.

## 🚀 Technologies

This project was built with modern web development technologies:

- **Next.js 15 (App Router)** - React framework for production.
- **TypeScript** - For type safety and better developer experience.
- **Prisma 7** - Modern ORM for database interaction with built-in adapter support.
- **PostgreSQL** - Relational database for persistent storage.
- **Tailwind CSS & shadcn/ui** - For styling and premium UI components.
- **next-intl** - Robust internationalization support (EN/PT-BR).
- **TanStack Query** - Efficient data fetching and state management.
- **Lucide React** - Beautiful and consistent icons.

## ✨ Features

- **Dynamic Catalog**: Coffee products are fetched directly from the PostgreSQL database.
- **i18n Support**: Full localization for English and Portuguese.
- **Shopping Cart**: Real-time cart management with localized pricing.
- **Advanced Checkout**: Multi-step checkout with form validation (Zod + React Hook Form).
- **Fake Payment Support**: Simulated Stripe and PIX flows correctly documented. See [Fake Payment Guide](./docs/pagamento-fake.md).
- **Admin Dashboard (CMS)**:
  - **Analytics**: Overview of revenue, orders, and products.
  - **Catalog Management**: Full CRUD operations for coffee products and categories.
  - **Order Tracking**: Monitor and update customer order statuses.
- **Responsive Design**: Premium experience across all device sizes.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or highter)
- Docker (for local database)
- pnpm (recommended)

### Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   cd coffee-delivery-app
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up the environment variables:
   Create a `.env` file in the root based on the configuration:
   ```env
   DATABASE_URL="postgresql://johndoe:randompassword@localhost:6004/coffee_delivery?schema=public"
   ```

4. Start the local database:
   ```bash
   docker compose up -d
   ```

5. Run Prisma migrations and seed the database:
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

6. Start the development server:
   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📂 Project Structure

- `src/app/[locale]`: Next.js pages with locale prefix routing.
- `src/components`: UI components including shadcn/ui and custom parts.
- `src/contexts`: Context providers (Cart, etc.).
- `src/hooks`: Custom React hooks for business logic.
- `src/lib`: Utility functions and library configurations (Prisma, etc.).
- `messages/`: JSON translation files for i18n.
- `prisma/`: Database schema and seed scripts.

## 📝 License

This project is licensed under the MIT License.
