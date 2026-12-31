'use client'

import { useState, Suspense } from "react"
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import RecordFilter from "@/components/TableDetails/TableDetailsContent/TableToolbar/RecordFilter"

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

const MyTableToolbar = () => {
  
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const handleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
  }

return (
<div className="my-4 flex w-full items-center gap-3">  
    {/* Search */}
<div className="relative w-full min-w-0 flex-1 sm:w-64 sm:flex-none">
  <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
  <Input
    placeholder="Search records..."
    className="pl-8"
  />
</div>

  {/* Mobile Filters */}
  <div className="sm:hidden">
    <Popover>
      <PopoverTrigger className="flex size-9 items-center justify-center rounded-md border bg-background">
        <SlidersHorizontal className="size-4" />
      </PopoverTrigger>

      <PopoverContent align="end" className="w-64 space-y-3">
        <Suspense fallback={null}>
          <RecordFilter items={zoneItems} paramKey="zone" />
          <RecordFilter items={feederItems} paramKey="feeder" />
        </Suspense>

        <Button
          variant="outline"
          className="w-full"
          onClick={handleSort}
        >
          <ArrowUpDown className="size-4" />
          {sortOrder === "asc" ? "Newest" : "Oldest"}
        </Button>
      </PopoverContent>
    </Popover>
  </div>

  {/* Desktop Filters */}
  <div className="hidden items-center gap-2 sm:flex">
    <Suspense fallback={null}>
      <RecordFilter items={zoneItems} paramKey="zone" />
      <RecordFilter items={feederItems} paramKey="feeder" />
    </Suspense>

    <Button variant="outline" onClick={handleSort}>
      <ArrowUpDown className="size-4" />
      {sortOrder === "asc" ? "Newest" : "Oldest"}
    </Button>
  </div>
</div>
)}

export default MyTableToolbar