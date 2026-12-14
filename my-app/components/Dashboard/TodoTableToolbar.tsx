import { ArrowUpDown, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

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
    <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search todos..."
          className="pl-8"
          aria-label="Search todos"
        />
      </div>
      <Button variant="outline" onClick={onSort}>
        <ArrowUpDown className="size-4" />
        {sortOrder === "asc" ? "Newest" : "Oldest"}
      </Button>
    </div>
  )
}
