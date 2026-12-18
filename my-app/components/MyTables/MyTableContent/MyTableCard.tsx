'use client'

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table2,
  ArrowRight,
  Pencil,
  Trash2,
  Clock,
} from "lucide-react"
import { useRouter } from "next/navigation"

interface MyTableCardProps {
  id: string
  title: string
  records: number
  department: string
  lastUpdated: string
  status: "Active" | "Completed" | "Archived"
}

const MyTableCard = ({
  id,
  title,
  records,
  department,
  lastUpdated,
  status,
}: MyTableCardProps) => {
  const statusStyles = {
    Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Completed: "bg-indigo-100 text-indigo-700 border-indigo-200",
    Archived: "bg-violet-100 text-violet-700 border-violet-200",
  }

  const router = useRouter()

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-14">
            <Table2 className="size-6 sm:size-7" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold">{title}</h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {records} Records <span className="mx-1">·</span> {department}
            </p>

            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5 shrink-0" />
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>

        <Badge
          variant="outline"
          className={`w-fit ${statusStyles[status]}`}
        >
          <span className="mr-1 size-1.5 rounded-full bg-current" />
          {status}
        </Badge>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Button
          onClick={() => router.push(`/tables/${id}`)}
          className="w-full sm:w-auto sm:min-w-40"
        >
          <ArrowRight className="size-4" />
          Open Table
        </Button>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm">
            <Pencil className="size-4" />
            Edit
          </Button>

          <Button variant="outline" size="sm">
            <Trash2 className="size-4 text-destructive" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}

export default MyTableCard