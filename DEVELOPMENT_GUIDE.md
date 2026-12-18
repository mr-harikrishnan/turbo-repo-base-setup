### Zod ----------------

- Package: `zod`
- Installation: `pnpm --filter admin add zod`
- Reason: Runtime validation for environment variables, forms, Server Actions, and API requests.

### Server Only

- Package: `server-only`
- Installation: `pnpm --filter admin add server-only`
- Reason: Prevent server-side modules containing database connections, authentication logic, and secrets from being imported into Client Components.


## Code Quality Verification

- Lint Check: `pnpm lint`
- Type Check: `pnpm check-types`
- Format Check: `pnpm format:check`
- Build Check: `pnpm build`

## Adding a New Environment Variable

Whenever a new server-side environment variable is added,
update the following files:

|              File              |                      Purpose                          |
|--------------------------------|-------------------------------------------------------|
| `apps/admin/.env.local`        | Add the actual environment value                      |
| `apps/admin/.env.example`      | Add the variable name without secrets                 |
| `apps/admin/src/config/env.ts` | Add the Zod validation schema and process.env mapping |
| `apps/admin/turbo.json`        | Declare the variable in the relevant task's env array |



### Shared UI Package

- Purpose: Reuse common components across multiple applications.
- Location: `packages/ui/src`
- Components: Button, Card, Code (existing); Input, Dialog, Select, etc. (planned).
- Connection: `"@repo/ui": "workspace:*"` in the application's package.json.

 # Usage

Import and use shared components inside the application:

```tsx
import { Button } from "@repo/ui/button";
```

Changes to shared components reflect in applications using them.




###### shadcn/ui Component Management

All shadcn/ui commands should be executed from the workspace root.

  # 1. Shared UI Components

To add a reusable component across multiple applications, use:

```powershell
pnpm ui:add button
```

Root `package.json` script:

```json
"ui:add": "shadcn add --cwd apps/admin"
```

Component location: `packages/ui/src/components/`

  # 2. Application-Specific Components

To add a component specifically for the admin application, define the following script in the root `package.json`:

```json
"ui:admin": "shadcn add --cwd apps/admin --path src/components/ui"
```

Usage:

```powershell
pnpm ui:admin calendar
```

Expected component location: `apps/admin/src/components/ui/`

  # 3. Future Applications

When a new application is added to the monorepo, configure its own `components.json` and add an application-specific script in the root `package.json`.

Example for a student application:

```json
"ui:student": "shadcn add --cwd apps/student --path src/components/ui"
```

Usage:

```powershell
pnpm ui:student calendar
```

Expected component location: `apps/student/src/components/ui/`

### Guidelines

- Maintain reusable UI components in `packages/ui`.
- Maintain application-specific components inside their respective applications.
- Configure application-specific scripts in the root `package.json`.
- Execute all component generation commands from the workspace root.
- Verify component destinations and imports after adding components.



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
