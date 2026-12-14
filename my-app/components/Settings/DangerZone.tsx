import DeleteAccountDialog from "./DeleteAccountDialog"

export default function DangerZone() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="font-medium text-destructive">Delete Account</p>
        <p className="text-sm text-muted-foreground">
          Permanently delete your account and all associated data.
        </p>
      </div>

      <DeleteAccountDialog/>
    </div>
  )
}