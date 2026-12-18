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

const teamItems = [
  { label: "All Teams", value: "all" },
  { label: "Team Alpha", value: "team-alpha" },
  { label: "Team Beta", value: "team-beta" },
  { label: "Team Gamma", value: "team-gamma" },
  { label: "Team Delta", value: "team-delta" },
]

export default function UsersToolbar({
  search,
  onSearch,
}: {
  search: string
  onSearch: (value: string) => void
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="relative w-full sm:w-64 sm:shrink-0">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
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