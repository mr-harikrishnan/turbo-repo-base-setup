import { Suspense } from "react";
import { requireAuth } from "@/dal/auth.dal";
import { logoutAction } from "@/actions/auth.action";
import { Button } from "@repo/ui/components/button";

async function DashboardContent() {
  const user = await requireAuth();

  return (
    <div>
      <h1>Welcome, {user.name}</h1>

      <form action={logoutAction}>
        <Button type="submit">Logout</Button>
      </form>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DashboardContent />
    </Suspense>
  );
}
