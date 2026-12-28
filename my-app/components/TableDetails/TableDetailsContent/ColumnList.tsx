"use client"

import { GripVertical, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

import { cn } from "cn"
import { EditColumnDialog } from "./EditColumnDialog"
import AlertDeleteColumnDialog from "./AlertDeleteColumn"

export type Column = {
  id: string
  name: string
  description: string | null
  type: string
  visibility: boolean
  position?: number
}

export default function ColumnList({
  columns,
  className,
}: {
  columns: Column[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "no-scrollbar max-h-56 space-y-2 overflow-y-auto px-4 py-3",
        className
      )}
    >
      {columns.length === 0 ? (
<div className="flex min-h-32 items-center justify-center">
  <p className="text-sm text-muted-foreground">
    No columns found.
  </p>
</div>) : (
columns.map((i) => (
        <div
  key={i.id}
  className="group flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted/50"
>
  <div className="flex items-center gap-2 min-w-0">
    <GripVertical className="size-4 shrink-0 text-muted-foreground/50 cursor-grab" />
    <span className="truncate text-sm">{i.name}</span>
  </div>

  {i.name !== "#" && (
    <div className="flex items-center gap-2 shrink-0">
      <div className="flex items-center gap-1">
        {/* *********** */}
        <EditColumnDialog column={i} />
    

<AlertDeleteColumnDialog columnId={i?.id}  />
      </div>

      <Switch defaultChecked={i.visibility} />
    </div>
  )}
</div>
      ))
)}
      
    </div>
  )
}
