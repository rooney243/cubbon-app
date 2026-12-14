import React from 'react'
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

const DashboardHeader = ({ onAdd }: { onAdd: () => void }) => {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-semibold">Todos</h1>
        <p className="text-sm text-muted-foreground">Manage your work items</p>
      </div>
      <Button onClick={onAdd}>
        <Plus className="size-4" />
        Add Row
      </Button>
    </div>
  )
}

export default DashboardHeader