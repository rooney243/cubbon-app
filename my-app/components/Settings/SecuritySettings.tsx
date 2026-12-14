import { Button } from "@/components/ui/button"
import { LockKeyhole, Mail } from "lucide-react"

export default function SecuritySettings() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="font-medium">Change Password</p>
          <p className="text-sm text-muted-foreground">
            Update your account password.
          </p>
        </div>

        <Button variant="outline">
          <LockKeyhole />
          Change
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="font-medium">Change Email</p>
          <p className="text-sm text-muted-foreground">
            Update your account email address.
          </p>
        </div>

        <Button variant="outline">
          <Mail />
          Change
        </Button>
      </div>
    </div>
  )
}