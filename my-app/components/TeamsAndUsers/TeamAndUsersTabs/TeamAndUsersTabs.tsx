'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { UsersRound, User } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TeamsAndUsersTabs() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentTab = searchParams.get("tab") === "users" ? "users" : "teams"

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("tab", value)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <Tabs value={currentTab} onValueChange={handleChange}>
      <TabsList>
        <TabsTrigger value="teams" className="gap-2 px-6">
          <UsersRound className="size-4" />
          Teams
        </TabsTrigger>

        <TabsTrigger value="users" className="gap-2 px-6">
          <User className="size-4" />
          Users
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}