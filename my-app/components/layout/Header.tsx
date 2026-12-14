"use client"

import Link from "next/link"
import { SidebarTrigger } from "../ui/sidebar"

export function Header() {
  return (
    <header className="border-b bg-background">

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
                                         <SidebarTrigger />
        <Link href="/dashboard" className="font-semibold">
          Cubon App
        </Link>

        
      </div>
    </header>
  )
}
