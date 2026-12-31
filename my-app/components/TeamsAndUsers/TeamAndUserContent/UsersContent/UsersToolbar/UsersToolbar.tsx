'use client'

import { Plus, Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Suspense } from "react"
import RecordFilter from "./RecordFilter"
import { useRouter, useSearchParams } from "next/navigation"


interface TeamProps {
  id: string
  name: string
  code: string
}


export default function UsersToolbar({
  teams
}: {
  teams:TeamProps[]
}) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const search = searchParams.get('name') ?? ''


  const handleSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (value.trim()) {
      params.set('name', value.trim())
    } else {
      params.delete('name')
    }

    params.set('page', '1')

    router.replace(`?${params.toString()}`)
  }

const teamItems = [
  { label: "All Teams", value: "all" },
  ...teams?.map((team) => ({
    label: team.name,
    value: team.code,
  })),
]


  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="relative w-full sm:w-64 sm:shrink-0">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search users..."
            className="pl-9"
          />
        </div>

        <div className="hidden w-40 shrink-0 sm:block">
          <Suspense fallback={null}>
            <RecordFilter items={teamItems} paramKey="team" />
          </Suspense>
        </div>

        <div className="sm:hidden">
          <Popover>
            <PopoverTrigger >
                <SlidersHorizontal className="size-4" />
            </PopoverTrigger>
            <PopoverContent align="end" className="w-48">
              <Suspense fallback={null}>
                <RecordFilter items={teamItems} paramKey="team" />
              </Suspense>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <Button className="shrink-0">
        <Plus className="size-4" />
        <span className="hidden sm:inline">Add User</span>
      </Button>
    </div>
  )
}