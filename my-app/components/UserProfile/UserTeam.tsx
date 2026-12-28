import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Users } from "lucide-react"
import Link from "next/link"

interface UserTeamPropsType{
team:{
  id:string,
  name:string,
  code:string
}
}
const UserTeam = ({ team }:UserTeamPropsType) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Team Information</CardTitle>
      </CardHeader>

      <CardContent>
        {team ? (
          <Link
            href="/dashboard/teams"
            className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/60"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
              <Users className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="truncate text-sm font-semibold transition-colors group-hover:text-primary">
                {team.name}
              </p>

              <p className="text-xs text-muted-foreground">
                {team.code}
              </p>
            </div>

            <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed py-8 text-center">
            <Users className="size-8 text-muted-foreground/50" />

            <p className="text-sm font-medium">No Team Assigned</p>

            <p className="text-xs text-muted-foreground">
              This user is not assigned to any team yet.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default UserTeam