# Development Guide

## Core Packages

### Zod

- Package: `zod`
- Installation: `pnpm --filter admin add zod`
- Reason: Runtime validation for environment variables, forms, Server Actions, and API requests.

### Server Only

- Package: `server-only`
- Installation: `pnpm --filter admin add server-only`
- Reason: Prevent server-side modules containing database connections, authentication logic, and secrets from being imported into Client Components.

### Mongoose

- Package: `mongoose`
- Installation: `pnpm --filter admin add mongoose`
- Reason: MongoDB connection, schema, models, and database operations.

### bcrypt

- Package: `bcrypt`
- Installation: `pnpm --filter admin add bcrypt`
- Types: `pnpm --filter admin add -D @types/bcrypt`
- Reason: Secure password hashing and verification.

### JSON Web Token (JWT)

- Package: `jsonwebtoken`
- Installation: `pnpm --filter admin add jsonwebtoken`
- Types: `pnpm --filter admin add -D @types/jsonwebtoken`
- Reason: Authentication token generation and verification.

## Code Quality Verification

- Lint Check: `pnpm lint`
- Type Check: `pnpm check-types`
- Format Check: `pnpm format:check`
- Format Fix: `pnpm format`
- Build Check: `pnpm build`

## Adding a New Environment Variable

Whenever a new server-side environment variable is added, update the following files:

| File                           | Purpose                                               |
| ------------------------------ | ----------------------------------------------------- |
| `apps/admin/.env.local`        | Add the actual environment value                      |
| `apps/admin/.env.example`      | Add the variable name without secrets                 |
| `apps/admin/src/config/env.ts` | Add the Zod validation schema and process.env mapping |
| `apps/admin/turbo.json`        | Declare the variable in the relevant task's env array |

## Shared UI Package (`@repo/ui`)

- Purpose: Reuse common shadcn/ui components across all applications in the monorepo.
- Location: `packages/ui/src/components/`
- Current Components: `Button`, `Input`
- Connection: `"@repo/ui": "workspace:*"` in the application's `package.json`.

### Usage

```tsx
import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
```

### Adding shadcn/ui Components

All shadcn/ui components are managed centrally inside `packages/ui` and added from the workspace root:

```powershell
pnpm ui:add button
```

Root `package.json` script:

```json
"ui:add": "shadcn add --cwd apps/admin"
```

Component destination: `packages/ui/src/components/`

### Guidelines

- Maintain all reusable shadcn/ui components in `packages/ui`.
- Execute all `pnpm ui:add` commands from the workspace root.
- Verify component destinations and imports after adding components.
