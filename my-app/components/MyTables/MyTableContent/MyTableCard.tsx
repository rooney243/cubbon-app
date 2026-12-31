"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table2,
  ArrowRight,
  Clock,
} from "lucide-react"
import { useRouter } from "next/navigation"

import DeleteDialog from "@/components/Tools/DeleteDialog"
import EditTableDialog from "./EditTableDialog"

interface MyTableCardProps {
  id: string
  name: string
  records: number
  description: string
  lastUpdated: string
  isActive: boolean
}

const MyTableCard = ({
  id,
  name,
  records,
  description,
  lastUpdated,
  isActive,
}: MyTableCardProps) => {
  const router = useRouter()

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-14">
            <Table2 className="size-6 sm:size-7" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold">{name}</h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {records} Records <span className="mx-1">·</span> {description}
            </p>

            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5 shrink-0" />
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>

        <Badge
          variant="outline"
        className={
  isActive
    ? "w-fit border-green-300 bg-green-100 text-green-800"
    : "w-fit border-slate-400 bg-slate-200 text-gray-800"
} >
          <span className="mr-1 size-1.5 rounded-full bg-current" />
          {isActive ? "Active" : "Inactive"}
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
          <EditTableDialog
            id={id}
            initialValues={{
              name,
              description,
              isActive,
            }}
          />

          <DeleteDialog id={id} />
        </div>
      </div>
    </div>
  )
}

export default MyTableCard