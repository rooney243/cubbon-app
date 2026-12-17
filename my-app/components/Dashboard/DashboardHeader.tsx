import React from 'react'
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

const DashboardHeader = ({ onAdd }: { onAdd: () => void }) => {
  return (
    <div className="flex items-center justify-between gap-4">
      
      <Button onClick={onAdd}>
        <Plus className="size-4" />
        Add Row
      </Button>
    </div>
  )
}

export default DashboardHeader