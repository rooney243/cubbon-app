import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Mail, Ban, CheckCircle2 } from "lucide-react"
import ConfirmBanDialog from "../Tools/ConfirmBanDialog"
import ChangeRoleDialog from "../Tools/ChangeRoleDialog"

type UserProfileHeaderProps = {
  user: {
    id:string
    name: string
    email: string
    role: string
    banned: boolean
  }
}

const UserProfileHeader = ({ user }: UserProfileHeaderProps) => {
  const initials = user.name
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <div className="flex flex-col gap-5 rounded-xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-4">
        <Avatar className="size-14 shrink-0">
          <AvatarFallback className="text-lg font-semibold">
            {initials || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 space-y-1">
          <h2 className="truncate text-lg font-semibold">
            {user.name}
          </h2>

          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="size-4 shrink-0" />
            <span className="truncate">{user.email}</span>
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <Badge variant={user.banned ? "destructive" : "outline"}>
              {user.banned ? (
                <>
                  <Ban className="mr-1 size-3" />
                  Banned
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-1 size-3" />
                  Active
                </>
              )}
            </Badge>

            <Badge variant="secondary">
              {user?.role}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:shrink-0">
       
<ChangeRoleDialog role={user?.role} id={user?.id} />
        <ConfirmBanDialog id={user?.id} banned={user?.banned} />
      </div>
    </div>
  )
}

export default UserProfileHeader