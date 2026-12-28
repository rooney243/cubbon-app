"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

const TableSelector = ({ schedules }) => {
  const [open, setOpen] = useState(false)

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selectedId = searchParams.get("scheduleId")
  const selectedSchedule = schedules.find(
    (schedule) => schedule.id === selectedId
  )

  const handleSelect = (schedule) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("scheduleId", schedule.id)

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    })

    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="text-sm font-medium">Schedule</p>
        <p className="text-sm text-muted-foreground">
          Select an existing schedule to assign to teams.
        </p>
      </div>

      <Button
        variant="outline"
        className="w-full justify-between sm:w-[280px]"
        onClick={() => setOpen(true)}
      >
        {selectedSchedule?.name || "Select a schedule"}
        <span className="text-xs text-muted-foreground">⌘ K</span>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Search schedules..." />

          <CommandList>
            <CommandEmpty>No schedules found.</CommandEmpty>

            {schedules.map((schedule) => (
              <CommandItem
                key={schedule.id}
                value={schedule.name}
                onSelect={() => handleSelect(schedule)}
              >
                <Check
                  className={
                    selectedId === schedule.id
                      ? "opacity-100"
                      : "opacity-0"
                  }
                />
                {schedule.name}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}

export default TableSelector