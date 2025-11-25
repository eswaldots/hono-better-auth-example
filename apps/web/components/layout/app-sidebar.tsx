import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { TeamSwitcher } from "./team-switcher"
import NavUserWrapper from "./nav-user-wrapper"
import SettingsButton from "./settings-button"
import { headers } from "next/headers"
import { paths } from "@/types/api"
import ProjectsNav from "./projects-nav"

export async function AppSidebar({ organizationId, ...props }: React.ComponentProps<typeof Sidebar> & { organizationId: string }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/organization/${organizationId}/project/`, { headers: await headers() })

  const data: paths["/api/organization/{organizationId}/project/"]["get"]["responses"]["200"]["content"]["application/json"] = await res.json();

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <ProjectsNav projects={data} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SettingsButton />
          </SidebarMenuItem>
        </SidebarMenu>
        <NavUserWrapper />
      </SidebarFooter>
    </Sidebar>
  )
}

