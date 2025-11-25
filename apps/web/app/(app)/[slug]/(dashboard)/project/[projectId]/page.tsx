import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { authClient } from "@/lib/auth-client";
import { paths } from "@/types/api";
import { headers } from "next/headers";

export default async function Page({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;

  const { data: session } = await authClient.getSession({
    fetchOptions: {
      headers: await headers()
    }
  });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/organization/${session?.session?.activeOrganizationId}/project/${projectId}`, {
    headers: await headers()
  });

  const data: paths["/api/organization/{organizationId}/project/{projectId}"]["get"]["responses"]["200"]["content"]["application/json"] = await res.json();

  return (
    <>
      <DashboardHeaderHeading>{data?.name}</DashboardHeaderHeading>
    </>
  )
}
