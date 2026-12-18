import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/dal/auth.dal";
import { LoginForm } from "@/components/login-form";

async function LoginGuard() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense fallback={null}>
        <LoginGuard />
      </Suspense>
    </div>
  );
}
