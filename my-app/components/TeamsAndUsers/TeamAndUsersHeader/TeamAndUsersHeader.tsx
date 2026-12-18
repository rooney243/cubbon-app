import { UsersRound } from "lucide-react"

const TeamAndUsersHeader = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
        <UsersRound className="size-6" />
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">
          Teams & Users
        </h2>
        <span className="text-sm text-muted-foreground">
          Manage your teams and users
        </span>
      </div>
    </div>
  )
}

export default TeamAndUsersHeader