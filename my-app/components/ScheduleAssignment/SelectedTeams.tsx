import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

import type { Team } from './types/schedule'

type Props = {
  teams: Team[]
  selectedIds: string[]
  onRemove: (id: string) => void
}

const SelectedTeams = ({
  teams,
  selectedIds,
  onRemove,
}: Props) => {
  const selectedTeams = teams.filter((team) =>
    selectedIds.includes(team.id)
  )

  return (
    <div className="flex flex-wrap gap-2">
      {selectedTeams.map((team) => (
        <Badge key={team.id} variant="secondary" className="gap-1">
          {team.name}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-4"
            onClick={() => onRemove(team.id)}
          >
            <X className="size-3" />
          </Button>
        </Badge>
      ))}
    </div>
  )
}

export default SelectedTeams