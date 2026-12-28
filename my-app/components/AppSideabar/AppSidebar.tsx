"use client"

import Link from "next/link"
import {
  Home,
  Settings,
  User,
  LogOut,
  Table,
  Users,
  Table2,
  CalendarClock,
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

import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const adminItems = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "My Tables", url: "/tables", icon: Table },
  { title: "Team & Users", url: "/team-and-users", icon: Users },
  {title:"Schedule Assignment",url:'schedule-assignment',  icon: CalendarClock},
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
]

const userItems = [
   {title: "My Table",url: "/my-table",icon: Table2},
  { title: "Profile", url: "/profile", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
]


export function AppSidebar() {
const router = useRouter()
const handleLogout = async () => {
  await authClient.signOut()
  router.push("/login")
}

const {data}= authClient.useSession()
const isAdmin=data?.user?.role==='admin'
return (
    <Sidebar>
      {/* User Information */}
      <SidebarHeader className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
              

               <Link href="/dashboard" className="font-semibold">
          Cubbon App
        </Link>

              {/* <ChevronsUpDown className="ml-auto" /> */}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <Separator />

      {/* Navigation */}
      <SidebarContent>
          <SidebarMenu >
            {(isAdmin ? adminItems : userItems).map((item) => (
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