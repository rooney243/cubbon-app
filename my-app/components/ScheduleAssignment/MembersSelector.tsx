"use client"

import { useState } from "react"
import { Check, ChevronsUpDown, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

const teams = [
  { id: "1", name: "Amine Elkinani" },
  { id: "2", name: "Adam Keehn", schedule: "Best schedule" },
  { id: "3", name: "Alex Camargo" },
  { id: "4", name: "Amanda Swanson", schedule: "Best schedule" },
  { id: "5", name: "Andrew Reinholz" },
  { id: "6", name: "Andy Peter" },
]

export default function MembersSelector() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(["1", "3", "6"])

  const toggleTeam = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

return (
  <div className="space-y-4">
    {/* Header + Selector */}
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-medium">Members</p>
        <p className="text-sm text-muted-foreground">
          Select teams for this schedule
        </p>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              className="h-10 w-full justify-between sm:w-auto sm:min-w-[180px/]"
            >
              <span>
                {selected.length === 0
                  ? "Select members"
                  : `${selected.length} members selected`}
              </span>
              <ChevronsUpDown className="size-4 text-muted-foreground" />
            </Button>
          }
        />

        <PopoverContent
          align="end"
          className="w-[var(--radix-popover-trigger-width)/] min-w-[280px/] p-0 sm:w-[320px]"
        >
          <Command>
            <CommandInput placeholder="Search members..." />
            <CommandList className="max-h-[220px/] overflow-y-auto overscroll-contain">
              <CommandEmpty>No members found.</CommandEmpty>

              {teams.map((team) => {
                const checked = selected.includes(team.id)

                return (
                  <CommandItem
                    key={team.id}
                    value={team.name}
                    onSelect={() => toggleTeam(team.id)}
                    className="flex items-center gap-3 px-3 py-3"
                  >
                    <Checkbox checked={checked} className="pointer-events-none" />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{team.name}</p>
                      {team.schedule && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          On {team.schedule}
                        </p>
                      )}
                    </div>

                    {checked && (
                      <Check className="size-4 shrink-0 text-primary" />
                    )}
                  </CommandItem>
                )
              })}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>

    {/* Selected Members */}
    {selected.length > 0 && (
      <div className="max-h-32 overflow-y-auto">
        <div className="flex flex-wrap gap-2 pr-1">
          {teams
            .filter((team) => selected.includes(team.id))
            .map((team) => (
              <Badge
                key={team.id}
                variant="secondary"
                className="max-w-full gap-1.5 rounded-md px-2.5 py-1.5 font-normal"
              >
                <span className="max-w-[180px/] truncate">{team.name}</span>
                <button
                  type="button"
                  onClick={() => toggleTeam(team.id)}
                  className="shrink-0 rounded-sm opacity-60 hover:opacity-100"
                  aria-label={`Remove ${team.name}`}
                >
                  <X className="size-3.5" />
                </button>
              </Badge>
            ))}
        </div>
      </div>
    )}
  </div>
)
}