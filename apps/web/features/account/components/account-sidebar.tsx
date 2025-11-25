import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar"
import Link from "next/link"
import AccountUserWrapper from "./account-user-wrapper"
import { GalleryVerticalEnd } from "lucide-react"
import AccountNav from "./account-nav"

export function AccountSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <Link href="/" className="flex items-start gap-2 font-medium my-3">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          OrgFlow
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <AccountNav />
      </SidebarContent>
      <AccountUserWrapper />
      <SidebarFooter>
      </SidebarFooter>
    </Sidebar>
  )
}

