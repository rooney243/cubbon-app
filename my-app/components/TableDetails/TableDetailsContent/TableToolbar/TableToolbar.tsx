import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Download,
  Upload,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import RecordFilter from "./RecordFilter"
import { Suspense } from "react"
import ManageColumns from "./ManageColumns/ManageColumns"


type Column = {
  id: string
  name: string
  description: string | null
  type: string
  visibility: boolean
  position?: number
}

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
  columns,
  sortOrder,
  onSort,
}: {
  search: string
  onSearch: (value: string) => void
  columns:Column[]
  sortOrder: "asc" | "desc"
  onSort: () => void
}) {
  return (
    <div className="my-4 flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Left Side: Search + Filters (Desktop) */}
      <div className="flex w-full items-center gap-2.5 lg:w-auto">
        <div className="relative w-full lg:w-64">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search..."
            className="pl-8"
            aria-label="Search"
          />
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Suspense fallback={null}>
            <RecordFilter items={zoneItems} paramKey="zone" />
            <RecordFilter items={feederItems} paramKey="feeder" />
            <RecordFilter items={teamItems} paramKey="team" />
          </Suspense>
        </div>
      </div>

      {/* Mobile Actions */}
      <div className="grid w-full grid-cols-2 gap-2 lg:hidden">
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="outline">
                <SlidersHorizontal />
                Filters
              </Button>
            }
          />
          <PopoverContent align="start" className="w-64 space-y-3">
            <Suspense fallback={null}>
              <RecordFilter items={zoneItems} paramKey="zone" />
              <RecordFilter items={feederItems} paramKey="feeder" />
              <RecordFilter items={teamItems} paramKey="team" />
            </Suspense>
            <Button variant="outline" className="w-full" onClick={onSort}>
              <ArrowUpDown />
              {sortOrder === "asc" ? "Newest" : "Oldest"}
            </Button>
          </PopoverContent>
        </Popover>

        <ManageColumns columns={columns} />

        <Button
          variant="outline"
          className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          <Upload />
          Import
        </Button>

        <Button
          variant="outline"
          className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-800 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-400"
        >
          <Download />
          Export
        </Button>
      </div>

      {/* Right Side: Actions (Desktop) */}
      <div className="hidden items-center gap-2.5 lg:flex">
        <Button
          variant="outline"
          className="border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-400"
        >
          <Upload />
          Import Excel
        </Button>

        <Button
          variant="outline"
          className="border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 hover:text-sky-800 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-400"
        >
          <Download />
          Export Excel
        </Button>

        <ManageColumns columns={columns} />
      </div>
    </div>
  )
}
/*
1- بيانات الcolumns 
id + name + visibilt + position

2- filters data 
id + team name
all zones فرضا 

3- 
جلب الاعمدة مع بياناتن واذا في سيليكت الاوبشن يعني مع الريكودز 




*/