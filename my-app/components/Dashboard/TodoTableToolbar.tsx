import { ArrowUpDown, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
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

export default function TodoTableToolbar({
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
    <div className="my-2 w-full overflow-x-auto">
      <div className="flex min-w-max items-center justify-between gap-2">
        <div className="relative w-64 shrink-0">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search ..."
            className="pl-8"
            aria-label="Search"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Suspense fallback={null}>
            <div className="flex items-center gap-2">
              <RecordFilter items={zoneItems} paramKey="zone" />
              <RecordFilter items={feederItems} paramKey="feeder" />
              <RecordFilter items={teamItems} paramKey="team" />
            </div>
          </Suspense>

          <Button variant="outline" onClick={onSort}>
            <ArrowUpDown className="size-4" />
            {sortOrder === "asc" ? "Newest" : "Oldest"}
          </Button>
        </div>
      </div>
    </div>
  )
}