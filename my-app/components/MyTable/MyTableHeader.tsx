import { Table2 } from "lucide-react"

const MyTableHeader = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
        <Table2 className="size-6" />
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">
          My Table
        </h2>
        <span className="text-sm text-muted-foreground">
          View and manage your assigned table records.
        </span>
      </div>
    </div>
  )
}

export default MyTableHeader