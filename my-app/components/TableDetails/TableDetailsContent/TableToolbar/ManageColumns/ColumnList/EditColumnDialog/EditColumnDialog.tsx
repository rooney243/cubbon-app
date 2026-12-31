"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import FormEmbeddedColumnEdit from "./FormEmbeddedColumnEdit"
import { Column } from "../ColumnList"

type EditColumnDialogProps = {
  onSuccess?: () => void
  onCancel?: () => void
  column:Column
}

export function EditColumnDialog({
  onSuccess,
  onCancel,
  column
}: EditColumnDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
             <Button
  variant="ghost"
  size="icon-sm"
  className="size-7 text-muted-foreground opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
>
  <Pencil className="size-3.5" />
</Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Column</DialogTitle>
        </DialogHeader>

        <FormEmbeddedColumnEdit
        column={column}
          setOpen={setOpen}
          onSuccess={onSuccess}
          onCancel={onCancel}
        />
      </DialogContent>
    </Dialog>
  )
}