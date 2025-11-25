import { DashboardHeader, DashboardHeaderDescription, DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@/components/ui/empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemHeader, ItemTitle } from "@/components/ui/item";
import { KeyIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import TokenDelete from "@/features/account/components/token-delete";
import TokenDialog from "@/features/account/components/token-form";

export default async function Page() {
  const { data } = await authClient.apiKey.list({
    fetchOptions: {
      headers: await headers()
    }
  })

  return (
    <>
      <DashboardHeader>
        <div className="w-full flex items-center justify-between">
          <DashboardHeaderHeading>Personal access tokens</DashboardHeaderHeading>
          <TokenDialog size="sm" buttonText="Generate new PAT" />
        </div>
        <DashboardHeaderDescription>Personal access tokens (PATs) are secure credentials that allow API access to OrgFlow without manually logging in. They enable integration with external tools and workflow automation, while providing users the ability to revoke access when needed.</DashboardHeaderDescription>
      </DashboardHeader>
      {data?.length === 0 ? <Item variant="outline" className="my-8">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <KeyIcon />
            </EmptyMedia>
            <EmptyTitle>No PATs Yet</EmptyTitle>
            <EmptyDescription>
              You haven&apos;t created any PATs yet. Get started by creating
              your first PAT.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <TokenDialog size="default" buttonText="Create PAT" />
          </EmptyContent>
        </Empty>
      </Item> :
        <ItemGroup className="my-8 space-y-4">
          {
            data?.map((token, index) => {
              return <Item key={index} variant="muted">
                <ItemHeader>
                  <ItemContent>
                    <ItemTitle>{token.name}</ItemTitle>
                    <ItemDescription>Created {token.createdAt.toLocaleDateString()} • Expires {token?.expiresAt?.toLocaleDateString() ?? "Never expires"}</ItemDescription>
                  </ItemContent>

                  <ItemActions>
                    <TokenDelete token={token} />
                  </ItemActions>
                </ItemHeader>
              </Item>
            })
          }
        </ItemGroup>
      }
    </>
  )
}
