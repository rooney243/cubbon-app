"use client"

import { Shield, ShieldCheck } from "lucide-react"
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
  role: string
//   onSuccess?: () => void
}

export default function ChangeRoleDialog({
  id,
  role,
//   onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false)

  const newRole = role === "admin" ? "user" : "admin"

  async function handleConfirm() {
    try {
      setLoading(true)

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/${id}/role`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role: newRole,
          }),
        }
      )

      if (!res.ok) {
        throw new Error("Request failed")
      }

      toast.success(
        `User role changed to ${newRole} successfully`
      )

    //   onSuccess?.()
    } catch {
      toast.error("Failed to change user role")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button variant="outline" size="sm">
            <Shield className="mr-2 size-4" />
            Change Role
          </Button>
        }
      />

      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            {newRole === "admin" ? <ShieldCheck /> : <Shield />}
          </AlertDialogMedia>

          <AlertDialogTitle>
            Change User Role?
          </AlertDialogTitle>

          <AlertDialogDescription>
            {newRole === "admin"
              ? "Are you sure you want to promote this user to administrator?"
              : "Are you sure you want to remove administrator privileges from this user?"}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant={newRole === "admin" ? "default" : "destructive"}
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : newRole === "admin"
                ? "Make Admin"
                : "Remove Admin"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}