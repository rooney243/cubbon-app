"use client"

import { Trash2 } from "lucide-react"
import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type Props = {
  title?: string
  description?: string
id:string
}

export default function DeleteDialog({
  title = "Are you sure?",
  description = "This action cannot be undone.",
  id
}: Props) {
  const [loading, setLoading] = useState(false)

async function onConfirm(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/table/${id}`, {
    method: "DELETE",
       
  credentials: "include",    
  })

  if (!res.ok) {
        toast.error("Failed to delete record")
    throw new Error("Failed to delete")
  }


    toast.success("Record deleted successfully")
}

  async function handleDelete() {
    try {
      setLoading(true)
      await onConfirm(id)

    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
           <Button variant="outline" size="sm">
            <Trash2 className="size-4 text-destructive" />
            Delete
          </Button>
        }
      />

      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2 />
          </AlertDialogMedia>

          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}