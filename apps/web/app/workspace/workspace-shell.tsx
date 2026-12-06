"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BellIcon,
  BriefcaseBusinessIcon,
  Building2Icon,
  CompassIcon,
  FolderGit2Icon,
  PlusIcon,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar"

const primaryNavigation = [
  { href: "/workspace", label: "Issue Feed", icon: CompassIcon },
  { href: "/workspace/contributions", label: "My Contributions", icon: BriefcaseBusinessIcon },
  { href: "/workspace/organizations", label: "Organizations & Repos", icon: Building2Icon },
]

const integrations = [
  { id: "open-hub/web", health: "Healthy" },
  { id: "open-hub/api", health: "Healthy" },
  { id: "open-hub/ranking", health: "Attention" },
]

function pageTitle(pathname: string) {
  if (pathname === "/workspace/contributions") return "My Contributions"
  if (pathname === "/workspace/organizations") return "Organizations & Repositories"
  return "Issue Feed"
}

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider className="">
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <div className="flex items-center justify-between rounded-lg border bg-sidebar-accent/30 px-2.5 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-primary font-semibold text-primary-foreground text-xs">
                OH
              </span>
              <div className="min-w-0 group-data-[collapsible=icon]:hidden">
                <p className="truncate font-medium text-sm">Open Hub Workspace</p>
                <p className="truncate text-sidebar-foreground/70 text-xs">Contributor cockpit</p>
              </div>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {primaryNavigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={isActive}
                        render={<Link href={item.href} />}
                        tooltip={item.label}
                      >
                        <item.icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Tracked Repositories</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {integrations.map((repo) => (
                  <SidebarMenuItem key={repo.id}>
                    <SidebarMenuButton tooltip={repo.id}>
                      <FolderGit2Icon />
                      <span className="truncate">{repo.id}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarSeparator />

        <SidebarFooter>
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="px-2 text-sidebar-foreground/70 text-xs">Status</p>
            <div className="mt-1 flex flex-wrap gap-1 px-2">
              <Badge size="sm" variant="success">
                2 synced
              </Badge>
              <Badge size="sm" variant="warning">
                1 needs review
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg border bg-sidebar-accent/30 p-2">
            <Avatar className="size-7">
              <AvatarFallback className="bg-info/15 text-info-foreground text-[10px]">RH</AvatarFallback>
            </Avatar>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-xs">Raman</p>
              <p className="truncate text-sidebar-foreground/70 text-xs">Contributor</p>
            </div>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="min-h-svh bg-background">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/95 px-3 backdrop-blur md:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger />
            <span className="truncate font-medium text-sm md:text-base">{pageTitle(pathname)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="hidden sm:inline-flex">
              <PlusIcon />
              Add source
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label="Notifications">
              <BellIcon />
            </Button>
          </div>
        </header>
        <main className="min-h-[calc(100svh-3.5rem)]">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
