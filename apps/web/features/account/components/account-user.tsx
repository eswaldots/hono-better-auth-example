"use client"


import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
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
import { EllipsisVertical, GalleryVerticalEnd, LogOut, PlusIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type Session = typeof authClient.$Infer.Session

export function AccountUser({ sessions }: { sessions: Session[] | null }) {
  const { isMobile } = useSidebar()
  const { refetch } = authClient.useListOrganizations();

  const { data } = authClient.useSession()
  const user = data?.user;

  const router = useRouter();


  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg grayscale">
                <AvatarImage src={user?.image ?? ""} alt={user?.name ?? ""} />
                <AvatarFallback className="rounded-lg">{user?.name.charAt(0) ?? ""}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user?.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {data?.user.email}
                </span>
              </div>
              <EllipsisVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg pt-2"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <span className="text-muted-foreground truncate text-xs px-2">
              {user?.email}
            </span>
            <DropdownMenuGroup className="mt-2">
              {sessions?.map((session, index) => <DropdownMenuCheckboxItem key={index} checked={user?.id === session.user.id} onClick={async () => {
                if (user?.id === session.user.id) return;

                await authClient.multiSession.setActive({ sessionToken: session.session.token })

                refetch();
              }}>
                <Avatar className="size-6">
                  <AvatarFallback className="size-6 text-[10px]">{session.user.name?.charAt(0)}</AvatarFallback>
                </Avatar>

                <span className="text-sm">
                  {session.user.name}
                </span>
              </DropdownMenuCheckboxItem>)}

              <DropdownMenuItem asChild>
                <Link href="/sign-in">
                  <Avatar className="size-6">
                    <AvatarFallback className="size-6 text-[10px]"><PlusIcon className="size-3 antialiased text-foreground" /></AvatarFallback>
                  </Avatar>
                  Add account
                </Link>
              </DropdownMenuItem>

            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/">
                  <GalleryVerticalEnd />
                  Go back to OrgFlow
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem variant="destructive" onSelect={async () => {
                await authClient.signOut()

                router.push("/")
              }
              }>
                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>

          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

