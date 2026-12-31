"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Check, ChevronsUpDown, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandDialog,
} from "@/components/ui/command"

import { cn } from "@/lib/utils"
interface MembersSelectorType{
  teams:{
    id:string,
    name:string
  }[],
}
export default function MembersSelector({ teams  }:MembersSelectorType) {
  const [open, setOpen] = useState(false)

  const router = useRouter()
  const searchParams = useSearchParams()

  const selected =
    searchParams.get("teams")?.split(",").filter(Boolean) || []

  const toggleTeam = (teamId:string) => {
    const params = new URLSearchParams(searchParams.toString())

    const current = params.get("teams")?.split(",").filter(Boolean) || []

    const updated = current.includes(teamId)
      ? current.filter((id) => id !== teamId)
      : [...current, teamId]

    if (updated.length > 0) {
      params.set("teams", updated.join(","))
    } else {
      params.delete("teams")
    }

    router.replace(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <p className="text-sm font-medium">Teams</p>
          <p className="text-sm text-muted-foreground">
            Select teams for this schedule.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full justify-between sm:w-70"
          onClick={() => setOpen(true)}
        >
          <span className="truncate">
            {selected.length === 0
              ? "Select teams"
              : `${selected.length} teams selected`}
          </span>

          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>

        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput placeholder="Search teams..." />

            <CommandList className="max-h-55 overflow-y-auto overscroll-contain">
              <CommandEmpty>No teams found.</CommandEmpty>

              {teams.map((team) => {
                const checked = selected.includes(team.id)

                return (
                  <CommandItem
                    key={team.id}
                    value={team.name}
                    onSelect={() => toggleTeam(team.id)}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4 shrink-0",
                        checked ? "opacity-100" : "opacity-0"
                      )}
                    />

                    <span className="truncate">{team.name}</span>
                  </CommandItem>
                )
              })}
            </CommandList>
          </Command>
        </CommandDialog>
      </div>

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
                  <span className="max-w-45 truncate">
                    {team.name}
                  </span>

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