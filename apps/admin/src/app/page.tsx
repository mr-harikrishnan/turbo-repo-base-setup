import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/dal/auth.dal";

async function HomeRedirect() {
  const user = await getCurrentUser();
  return redirect(user ? "/dashboard" : "/login");
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeRedirect />
    </Suspense>
  );
}
