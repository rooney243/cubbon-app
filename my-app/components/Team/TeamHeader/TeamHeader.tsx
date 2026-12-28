import { UsersRound } from "lucide-react"
import AddMemberDialog from "./AddMemberDialog"
import EditTeamDialog from "./EditTeamDialog"

interface TeamHeaderProps {
  name: string
  count: {
    users: number
    records: number
  }
  teamId: string
}

const TeamHeader = ({ name, teamId, count }: TeamHeaderProps) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <UsersRound className="size-6" />
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-semibold tracking-tight">
              {name} Team
            </h2>
            <EditTeamDialog name={name} teamId={teamId} />
          </div>

          <p className="text-sm text-muted-foreground">
            {count.users} members · {count.records} records
          </p>
        </div>
      </div>

      <AddMemberDialog teamId={teamId} />
    </div>
  )
}

export default TeamHeader