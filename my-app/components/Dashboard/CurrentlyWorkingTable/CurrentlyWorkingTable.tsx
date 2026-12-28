import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"
import LastWorkingTable from "./LastWorkingTable"

type RecentRecord = {
  id: string
  table: {
    id: string
    name: string
  }
  createdAt: string
  recordValues: {
    value: string
    column: {
      id: string
      name: string
      description: string
    }
  }[]
  team: {
    id: string
    code: string
    name: string
  } | null
}

interface CurrentlyWorkingTableProps {
  recentRecords: RecentRecord[]
}

const CurrentlyWorkingTable = ({recentRecords}:CurrentlyWorkingTableProps) => {
  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm sm:p-5">
      {/* Section Header */}
      <div className="mb-4 flex items-center gap-2">
        <Zap className="size-5 fill-blue-600 text-blue-600" />

        <h2 className="text-base font-semibold">
          Currently Working On
        </h2>
      </div>

      {/* Current Table */}
      <div className="flex flex-col gap-4 rounded-lg border bg-muted/20 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">
            Records 2026
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            120 Records · Last updated today at 10:45 AM
          </p>
        </div>

        <Button className="shrink-0">
          Open Table
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {/* Table */}
      <div className="mt-4">
        <LastWorkingTable recentRecords={recentRecords} />
      </div>
    </section>
  )
}

export default CurrentlyWorkingTable