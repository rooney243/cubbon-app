import { UsersRound } from "lucide-react"
import TeamHeaderButtons from './TeamHeaderButtons'

const TeamHeader = () => {
  return (
    <div className="flex flex-col gap-4  sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <UsersRound className="size-6" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            IT Team
          </h2>
          <span className="text-sm text-muted-foreground">
            12 members · IT department Team
          </span>
        </div>
      </div>

      <TeamHeaderButtons />
    </div>
  )
}

export default TeamHeader