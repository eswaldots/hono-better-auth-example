import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function Layout({ children, params }: { children: ReactNode, params: Promise<{ slug: string }> }) {
  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    }
  });


  if (!session) {
    redirect("/")
  }

  const organizations = await authClient.organization.list({
    fetchOptions: {
      headers: await headers(),
    }
  })

  const { slug } = await params;

  if (slug && organizations.data && !organizations?.data.find((org) => org.slug === slug)) {
    await authClient.organization.setActive({
      organizationSlug: organizations?.data[0].slug, fetchOptions: {
        headers: await headers()
      }
    });

    redirect(`${organizations?.data[0]?.slug ? `/${organizations?.data[0].slug}` : "/"}`)
  }

  await authClient.organization.setActive({
    organizationSlug: slug, fetchOptions: {
      headers: await headers()
    }
  });

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" organizationId={organizations?.data[0]?.id ?? ""} />
      <SidebarInset>
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                {children}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
