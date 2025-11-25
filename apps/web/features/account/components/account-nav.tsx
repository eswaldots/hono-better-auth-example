"use client";

import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AccountNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild isActive={pathname === "/account/settings"}>
          <Link href="/account/settings">
            Profile
          </Link>
        </SidebarMenuButton>
        <SidebarMenuButton asChild isActive={pathname === "/account/settings/tokens"}>
          <Link href="/account/settings/tokens">
            Tokens
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
