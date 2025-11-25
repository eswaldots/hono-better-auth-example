"use client"

import { ChevronsUpDown, Plus } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { authClient } from "@/lib/auth-client"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { useRouter } from "next/navigation"
import Link from "next/link"

export function TeamSwitcher() {
  const { isMobile } = useSidebar()
  const { data: session } = authClient.useSession();
  const { data: teams } = authClient.useListOrganizations();

  const router = useRouter();

  if (!teams || !session) {
    return null;
  }

  const activeTeam = teams.find(team => team.id === session.session.activeOrganizationId) || teams[0];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="rounded-lg">
                <AvatarFallback className="rounded-lg">{activeTeam.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeTeam.name}</span>
                <span className="truncate text-xs text-muted-foreground">{activeTeam.slug}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Teams
            </DropdownMenuLabel>
            {teams.map((team) => (
              <DropdownMenuCheckboxItem
                key={team.name}
                checked={team.id === activeTeam.id}
                onClick={async () => {
                  await authClient.organization.setActive({
                    organizationId: team.id
                  })

                  router.push(`/${team.slug}`)
                }}
              >
                <div className="flex size-6 items-center justify-center rounded-md border">
                  <Avatar className="size-4">
                    <AvatarFallback className="bg-transparent">{team.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </div>
                {team.name}
              </DropdownMenuCheckboxItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 p-2">
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="text-muted-foreground font-medium">
                <Link href="/onboarding">
                  Add team
                </Link>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}


