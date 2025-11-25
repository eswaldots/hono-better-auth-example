"use client"

import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { authClient } from "@/lib/auth-client"
import { usePathname } from "next/navigation"

export function SettingsSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const organization = authClient.useActiveOrganization();
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenuButton asChild>
          <Link href={`/${organization?.data?.slug || ""}`}>
            <ArrowLeft />
            Back to {organization?.data?.name || ""}
          </Link>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarGroupLabel>
            Organization
          </SidebarGroupLabel>

          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.includes("manage-organization")}>
              <Link href={`/${organization?.data?.slug || ""}/settings/manage-organization`}>
                General
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}

