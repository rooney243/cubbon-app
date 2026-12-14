"use client"

import Link from "next/link"
import {
  Home,
  Settings,
  User,
  LogOut,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"

import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const menuItems = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
]

export function AppSidebar() {
  const {data} = authClient.useSession()
const router = useRouter()
const handleLogout = async () => {
  await authClient.signOut()
  router.push("/login")
}
  return (
    <Sidebar>
      {/* User Information */}
      <SidebarHeader className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="h-auto">
              <Avatar>
 <AvatarFallback className="text-lg font-semibold">
             {data?.user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()}
          </AvatarFallback>              </Avatar>

              <div className="flex flex-col  text-left">
                <span className="font-semibold">{data?.user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {data?.user.email}
                </span>
                <span className="text-xs text-muted-foreground">
                  {5}
                </span>
              </div>

              {/* <ChevronsUpDown className="ml-auto" /> */}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <Separator />

      {/* Navigation */}
      <SidebarContent>
          <SidebarMenu >
            {menuItems.map((item) => (
              <SidebarMenuItem  key={item.url}>
                <SidebarMenuButton >
                  <item.icon />
                  <Link href={item.url}>
                    
                    <span >{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
      </SidebarContent>

      <Separator />

      {/* Logout */}
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} className="text-destructive hover:text-destructive">
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}