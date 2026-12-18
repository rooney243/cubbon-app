import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import RecordFilter from "./RecordFilter"
import { Suspense } from "react"

const zoneItems = [
  { label: "All Zones", value: "all" },
  { label: "Zone 1", value: "zone-1" },
  { label: "Zone 2", value: "zone-2" },
  { label: "Zone 3", value: "zone-3" },
  { label: "Zone 4", value: "zone-4" },
]

const feederItems = [
  { label: "All Feeders", value: "all" },
  { label: "Feeder A", value: "feeder-a" },
  { label: "Feeder B", value: "feeder-b" },
  { label: "Feeder C", value: "feeder-c" },
  { label: "Feeder D", value: "feeder-d" },
]

const teamItems = [
  { label: "All Teams", value: "all" },
  { label: "Team Alpha", value: "team-alpha" },
  { label: "Team Beta", value: "team-beta" },
  { label: "Team Gamma", value: "team-gamma" },
  { label: "Team Delta", value: "team-delta" },
]

export default function TableToolbar({
  search,
  onSearch,
  sortOrder,
  onSort,
}: {
  search: string
  onSearch: (value: string) => void
  sortOrder: "asc" | "desc"
  onSort: () => void
}) {
  return (
    <div className="my-4 flex w-full items-center gap-2">
      <div className="relative min-w-0 flex-1">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search ..."
          className="pl-8"
          aria-label="Search"
        />
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <Popover>
          <PopoverTrigger >
              <SlidersHorizontal className="size-4" />
          </PopoverTrigger>

          <PopoverContent align="end" className="w-64">
            <div className="space-y-3">
              <Suspense fallback={null}>
                <RecordFilter items={zoneItems} paramKey="zone" />
                <RecordFilter items={feederItems} paramKey="feeder" />
                <RecordFilter items={teamItems} paramKey="team" />
              </Suspense>

              <Button variant="outline" className="w-full" onClick={onSort}>
                <ArrowUpDown className="size-4" />
                {sortOrder === "asc" ? "Newest" : "Oldest"}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Desktop */}
      <div className="hidden items-center gap-2 sm:flex">
        <Suspense fallback={null}>
          <RecordFilter items={zoneItems} paramKey="zone" />
          <RecordFilter items={feederItems} paramKey="feeder" />
          <RecordFilter items={teamItems} paramKey="team" />
        </Suspense>

        <Button variant="outline" onClick={onSort}>
          <ArrowUpDown className="size-4" />
          {sortOrder === "asc" ? "Newest" : "Oldest"}
        </Button>
      </div>
    </div>
  )
}