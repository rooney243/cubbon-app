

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
import { Plus } from "lucide-react"
import FormEmbeddedColumnAdd from "./FormEmbeddedColumnAdd"


type AddColumnDialogProps = {
  embedded?: boolean
  onSuccess?: () => void
  onCancel?: () => void
}

export function AddColumnDialog({
  embedded = false,
  onSuccess,
  onCancel,
}: AddColumnDialogProps) {
  const [open, setOpen] = useState(false)


  if (embedded) {
    return <FormEmbeddedColumnAdd setOpen={setOpen}  onSuccess={onSuccess} onCancel={onCancel} />
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" className="w-full">
            <Plus />
            Add Column
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Column</DialogTitle>
        </DialogHeader>

        <FormEmbeddedColumnAdd  setOpen={setOpen} onSuccess={onSuccess} onCancel={onCancel}/>
      </DialogContent>
    </Dialog>
  )
}