import { useState } from 'react'
import { ChevronsUpDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandList,
} from '@/components/ui/command'

import TeamOption from './TeamOption'
import SelectedTeams from './SelectedTeams'

import type { Team } from './types/schedule'

type Props = {
  teams: Team[]
  selectedIds: string[]
  onChange: (ids: string[]) => void
}

const TeamMultiSelect = ({
  teams,
  selectedIds,
  onChange,
}: Props) => {
  const [open, setOpen] = useState(false)

  const toggleTeam = (id: string) => {
    const updatedIds = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id]

    onChange(updatedIds)
  }

  return (
    <div className="space-y-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={          <Button
            type="button"
            variant="outline"
            className="w-full justify-between"
          >
            {selectedIds.length
              ? `${selectedIds.length} selected`
              : 'Select teams'}

            <ChevronsUpDown className="size-4 text-muted-foreground" />
          </Button>
}/>

        <PopoverContent
          align="start"
          className="w-[320px] p-0"
        >
          <Command>
            <CommandInput placeholder="Search teams..." />

            <CommandList>
              <CommandEmpty>No teams found.</CommandEmpty>

              <CommandGroup>
                {teams.map((team) => (
                  <TeamOption
                    key={team.id}
                    team={team}
                    selected={selectedIds.includes(team.id)}
                    onToggle={toggleTeam}
                  />
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <SelectedTeams
        teams={teams}
        selectedIds={selectedIds}
        onRemove={toggleTeam}
      />
    </div>
  )
}

export default TeamMultiSelect