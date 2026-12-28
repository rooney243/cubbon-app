"use client"

import { Ban, ShieldCheck } from "lucide-react"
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
  id: string
  banned: boolean
  onSuccess?: () => void
}

export default function ConfirmBanDialog({
  id,
  banned,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false)


async function handleConfirm() {
  try {
    setLoading(true)

    const endpoint = banned ? "unban" : "ban"

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/user/${id}/${endpoint}`,
      {
        method: "PATCH",
        credentials: "include",
      }
    )

    if (!res.ok) {
      throw new Error("Request failed")
    }

    toast.success(
      banned
        ? "User unbanned successfully"
        : "User banned successfully"
    )

    onSuccess?.()
  } catch {
    toast.error(
      banned
        ? "Failed to unban user"
        : "Failed to ban user"
    )
  } finally {
    setLoading(false)
  }
}


  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            variant={banned ? "outline" : "destructive"}
            size="sm"
          >
            {banned ? (
              <ShieldCheck className="mr-2 size-4" />
            ) : (
              <Ban className="mr-2 size-4" />
            )}

            {banned ? "Unban User" : "Ban User"}
          </Button>
        }
      />

      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            {banned ? <ShieldCheck /> : <Ban />}
          </AlertDialogMedia>

          <AlertDialogTitle>
            {banned ? "Unban User?" : "Ban User?"}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {banned
              ? "Are you sure you want to restore this user's account access?"
              : "Are you sure you want to ban this user? They will no longer be able to access their account."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant={banned ? "default" : "destructive"}
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : banned
                ? "Unban User"
                : "Ban User"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}