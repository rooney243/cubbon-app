"use client"

import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
]

const times = Array.from({ length: 48 }, (_, i) => {
  const hour = Math.floor(i / 2)
  const minute = i % 2 === 0 ? "00" : "30"

  return `${String(hour).padStart(2, "0")}:${minute}`
})

const HoursSection = () => {
  const [timeZone, setTimeZone] = useState("Asia/Damascus")

  const [schedule, setSchedule] = useState(
    days.map((day) => ({
      day,
      enabled: day !== "Friday" && day !== "Saturday",
      start: "09:00",
      end: "17:00",
      showHours: false,
    }))
  )

  const updateDay = (
    index: number,
    field: "enabled" | "start" | "end" | "showHours",
    value: boolean | string
  ) => {
    setSchedule((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    )
  }

  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold">Hours & Time Zone</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Set the working hours for each day.
        </p>
      </div>

      {/* Time Zone */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Time Zone</Label>

        <Select value={timeZone} onValueChange={setTimeZone}>
          <SelectTrigger className="h-10 w-full sm:max-w-sm">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="Asia/Damascus">
              Damascus (GMT+3)
            </SelectItem>
            <SelectItem value="Europe/London">
              London (GMT+0)
            </SelectItem>
            <SelectItem value="Europe/Berlin">
              Berlin (GMT+1)
            </SelectItem>
            <SelectItem value="America/New_York">
              New York (GMT-5)
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Desktop */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 border-b px-3 pb-3 text-xs font-medium text-muted-foreground">
          <span>Day</span>
          <span>Start time</span>
          <span>End time</span>
        </div>

        <div className="divide-y">
          {schedule.map((item, index) => (
            <div
              key={item.day}
              className="grid grid-cols-[1fr_1fr_1fr] items-center gap-4 px-3 py-3"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={item.enabled}
                  onCheckedChange={(checked) =>
                    updateDay(index, "enabled", checked === true)
                  }
                />

                <span className="text-sm font-medium">
                  {item.day}
                </span>
              </div>

              {item.enabled ? (
                <>
                  <TimeSelect
                    value={item.start}
                    onChange={(value) =>
                      updateDay(index, "start", value)
                    }
                  />

                  <TimeSelect
                    value={item.end}
                    onChange={(value) =>
                      updateDay(index, "end", value)
                    }
                  />
                </>
              ) : (
                <span className="col-span-2 text-sm text-muted-foreground">
                  Day off
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="space-y-2.5 sm:hidden">
        {schedule.map((item, index) => (
          <div
            key={item.day}
            className={`rounded-lg border transition-colors ${
              item.showHours
                ? "border-primary/30 bg-muted/20"
                : "bg-background"
            }`}
          >
            <div className="flex min-h-16 items-center justify-between gap-3 px-3 py-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <Checkbox
                  checked={item.enabled}
                  onCheckedChange={(checked) =>
                    updateDay(index, "enabled", checked === true)
                  }
                />

                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    {item.day}
                  </p>

                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {!item.enabled
                      ? "Day off"
                      : `${item.start} – ${item.end}`}
                  </p>
                </div>
              </div>

              {item.enabled && (
                <button
                  type="button"
                  onClick={() =>
                    updateDay(index, "showHours", !item.showHours)
                  }
                  className="shrink-0 rounded-md px-2.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  {item.showHours ? "Done" : "Set hours"}
                </button>
              )}
            </div>

            {item.enabled && item.showHours && (
              <div className="grid grid-cols-2 gap-3 border-t px-3 py-3">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Start time
                  </Label>

                  <TimeSelect
                    value={item.start}
                    onChange={(value) =>
                      updateDay(index, "start", value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    End time
                  </Label>

                  <TimeSelect
                    value={item.end}
                    onChange={(value) =>
                      updateDay(index, "end", value)
                    }
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

const TimeSelect = ({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-10 w-full">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {times.map((time) => (
          <SelectItem key={time} value={time}>
            {time}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default HoursSection
