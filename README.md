# ADHD App Monorepo

Turborepo + pnpm monorepo base setup with Next.js (`apps/admin`), shared UI (`packages/ui`), and shared ESLint/TypeScript configs.

## Workspace Structure

- `apps/admin`: Next.js Admin Portal with MongoDB (Mongoose), JWT authentication using HTTP-only cookies, and Zod validation.
- `packages/ui`: Shared `@repo/ui` package for centralized shadcn/ui components and global Tailwind CSS theme.
- `packages/eslint-config`: Shared ESLint configurations.
- `packages/typescript-config`: Shared `tsconfig.json` presets.

## Prerequisites

- Node.js `>=24`
- pnpm `11.25.0`

## Setup

1. Install dependencies from the workspace root:

   ```sh
   pnpm install
   ```

2. Create `apps/admin/.env.local` using `apps/admin/.env.example`:

   ```sh
   cp apps/admin/.env.example apps/admin/.env.local
   ```

3. Fill in `APP_URL`, `MONGODB_URI`, and `JWT_SECRET` (minimum 32 characters).

4. (Optional) Seed an initial admin user after setting `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, and `SEED_ADMIN_PASSWORD` in `apps/admin/.env.local`:

   ```sh
   pnpm --filter admin seed:admin
   ```

## Scripts

Run from the workspace root:

- `pnpm dev`: Start development servers
- `pnpm build`: Build all apps and packages
- `pnpm lint`: Run ESLint across the workspace
- `pnpm check-types`: Run TypeScript type checks
- `pnpm format`: Format files with Prettier
- `pnpm format:check`: Verify Prettier formatting
- `pnpm ui:add <component>`: Add a shadcn/ui component to `packages/ui`
