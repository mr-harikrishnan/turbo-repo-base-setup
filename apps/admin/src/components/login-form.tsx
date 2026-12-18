"use client";

import { useActionState } from "react";
import { loginAction } from "@/actions/auth.action";
import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";

export function LoginForm() {
  const [state, action, isPending] = useActionState(loginAction, {
    success: false,
    message: "",
  });

  return (
    <form action={action} className="space-y-4">
      <Input name="email" type="email" placeholder="Email" required />

      <Input name="password" type="password" placeholder="Password" required />

      {state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
