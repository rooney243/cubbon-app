"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"
import { useParams } from "next/navigation"


export default function AlertDeleteColumnDialog({columnId}:{columnId:string}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
const{tableId}=useParams()
  const handleDelete =  async () => {
      try {
        setLoading(true)
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/column/${columnId}/table/${tableId}`,
          {
            method: "DELETE",
            credentials: "include",
          }
        )
  
        if (!res.ok) throw new Error()
  
  
        toast.success("Column deleted")
        setLoading(false)
      } catch {
        toast.error("Failed to delete Column")
setLoading(false)        
      }
    }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
        <Button
  variant="ghost"
  size="icon-sm"
  className="size-7 text-destructive opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
>
  <Trash2 className="size-3.5" />
</Button>
        }
      />

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete column?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this column?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="destructive"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading ? "Deleting..." : "Delete Column"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}