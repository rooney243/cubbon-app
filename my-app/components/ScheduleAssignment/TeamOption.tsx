import { Checkbox } from '@/components/ui/checkbox'
import { CommandItem } from '@/components/ui/command'
import type { Team } from './types/schedule'

type Props = {
  team: Team
  selected: boolean
  onToggle: (id: string) => void
}

const TeamOption = ({ team, selected, onToggle }: Props) => {
  return (
    <CommandItem
      value={`${team.name} ${team.currentScheduleName ?? ''}`}
      onSelect={() => onToggle(team.id)}
      className="gap-3"
    >
      <Checkbox checked={selected} tabIndex={-1} />

      <div className="flex flex-col">
        <span>{team.name}</span>

        {team.currentScheduleName && (
          <span className="text-xs text-muted-foreground">
            Current schedule: {team.currentScheduleName}
          </span>
        )}
      </div>
    </CommandItem>
  )
}

export default TeamOption