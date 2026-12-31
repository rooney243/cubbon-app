"use client"

import { useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { cn } from "@/lib/utils"

type Schedule = {
      name:string,
      createdAt:Date,
      id:string
    }

type TableSelectorProps = {
  schedules: Schedule[]
}

const TableSelector = ({ schedules }: TableSelectorProps) => {
  const [open, setOpen] = useState(false)

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selectedId = searchParams.get("table")
  // const selectedSchedule = schedules.find(
  //   (schedule) => schedule.id === selectedId
  // )

  const handleSelect = (schedule: Schedule) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("table", schedule.id)

    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    setOpen(false)
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-0.5">
        <p className="text-sm font-medium">Table</p>
        <p className="text-sm text-muted-foreground">
          Select an existing table to assign to teams.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full justify-between sm:w-70"
        onClick={() => setOpen(true)}
      >
        <span className="truncate">
          Select a schedule
        </span>
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Search schedules..." />
          <CommandList className="max-h-55 overflow-y-auto overscroll-contain">
            <CommandEmpty>No schedules found.</CommandEmpty>
            {schedules?.map((schedule) => (
              <CommandItem
                key={schedule.id}
                value={schedule.name}
                onSelect={() => handleSelect(schedule)}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedId === schedule.id ? "opacity-100" : "opacity-0"
                  )}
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
