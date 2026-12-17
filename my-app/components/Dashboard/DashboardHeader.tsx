import React from 'react'
import { Download, Plus, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

const DashboardHeader = ({ onAdd }: { onAdd: () => void }) => {
  return (
<div className="flex items-center justify-between gap-4">
  <div>
    <h2>Records</h2>
    <p className="text-sm text-muted-foreground">
      Manage and organize your records.
    </p>
  </div>

  <div className="flex items-center gap-2">
    <Button>
      <Download className="size-4" />
      Export
    </Button>

    <Button>
      <Upload className="size-4" />
      Import
    </Button>

    <Button onClick={onAdd}>
      <Plus className="size-4" />
      Add Record
    </Button>
  </div>
</div>

)
}

export default DashboardHeader