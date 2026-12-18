"use client"

import { SidebarTrigger } from "../ui/sidebar"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { authClient } from "@/lib/auth-client"

export function Header() {
    const {data}= authClient.useSession()
    
  return (
    <header className="border-b bg-background">
  <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
    <SidebarTrigger />

    <div className="flex items-center gap-2">
      <Avatar>
        <AvatarFallback className="text-lg font-semibold">
          {data?.user.name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {/* <div className="text-sm font-medium">
        {data?.user.name}
      </div> */}
    </div>
  </div>
</header>
  )
}
