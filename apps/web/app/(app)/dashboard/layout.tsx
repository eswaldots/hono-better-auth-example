import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function Layout({ children }: { children: ReactNode }) {
  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    }
  });

  if (!session) {
    redirect("/");
  }

  if (session && !session.session.activeOrganizationId) {
    redirect("/onboarding");
  }

  return (
    <main className="grid place-content-center h-screen">
      {children}
    </main>
  )
}
