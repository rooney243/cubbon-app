"use client"

import { useState } from "react"
import { Circle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AssignmentFooter() {
  const [saved, setSaved] = useState(false)

  return (
    <footer className=" z-40 border-t bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Circle className="size-2 fill-amber-500 text-amber-500" />
          {saved ? "All changes saved" : "Unsaved changes"}
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setSaved(false)}>
            Cancel
          </Button>

          <Button onClick={() => setSaved(true)}>
            Save
          </Button>
        </div>
      </div>
    </footer>
  )
}