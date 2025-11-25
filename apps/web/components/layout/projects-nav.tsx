"use client";

import { paths } from "@/types/api";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { ChevronRight } from "lucide-react";
import { SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "../ui/sidebar";
import { Avatar, AvatarFallback } from "../ui/avatar";
import Link from "next/link";
import { usePathname } from "next/navigation";


export default function ProjectsNav({ projects }: { projects: paths["/api/organization/{organizationId}/project/"]["get"]["responses"]["200"]["content"]["application/json"] }) {
  const pathname = usePathname();

  return (
    <Collapsible
      defaultOpen
      className="group/collapsible"
    >
      <SidebarGroup>
        <SidebarGroupLabel
          asChild
          className="group/label text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <CollapsibleTrigger>
            Spaces
            <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90 size-2" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              {projects?.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild isActive={pathname.includes(item.id)}>
                    <Link href={`${pathname}/project/${item.id}`}>
                      <Avatar className="size-5 rounded-sm">
                        <AvatarFallback className="size-5 text-xs rounded-sm">{item?.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {item.name}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  )
}
