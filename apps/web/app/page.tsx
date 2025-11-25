import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Home() {
  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    }
  });


  if (session) {
    const organizations = await authClient.organization.list({
      fetchOptions: {
        headers: await headers(),
      }
    });

    if (!organizations?.data || organizations?.data?.length === 0) {
      redirect("/onboarding")
    }

    const active = organizations?.data?.find(
      organization => organization.id === session.session.activeOrganizationId
    )

    if (!active) {
      await authClient.organization.setActive({ organizationId: organizations.data[0].id })

      redirect(`${organizations.data[0].slug}`);
    }

    redirect(`${active?.slug}`);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background">
      <header className="flex flex-col items-center gap-3">
        <h1
          className={cn(
            "text-primary leading-tighter max-w-2xl text-4xl font-semibold tracking-tight text-balance lg:leading-[1.1] lg:font-semibold xl:text-5xl xl:tracking-tighter"
          )}
        >
          Organize your life</h1>
        <p
          className={cn(
            "text-foreground max-w-3xl text-balance text-base sm:text-lg",
          )}
        >
          An todo app that really works
        </p>

        <div className="pt-2">
          <Button asChild>
            <Link href="/sign-up">
              Get Started
            </Link>
          </Button>
          <Button variant="ghost" asChild className="ml-2">
            <Link href="/sign-in">
              Sign in
            </Link>
          </Button>
        </div>
      </header>
    </main >
  );
}
