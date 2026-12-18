import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import TeamCard from "./TeamCard"

const teams = [
  { id: '1', name: "IT Team", membersCount: 12 },
  { id: '2', name: "Finance Team", membersCount: 8 },
  { id: '3', name: "Operations Team", membersCount: 10 },
  { id: '4', name: "HR Team", membersCount: 7 },

]

const TeamsContent = () => {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">All Teams</h3>
          <p className="text-sm text-muted-foreground">
            Manage and organize your teams
          </p>
        </div>

        <Button>
          <Plus className="size-4" />
          Create Team
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {teams.map((team) => (
          <TeamCard
            key={team.id}
            team={team}
          />
        ))}
      </div>
    </section>
  )
}

export default TeamsContent