"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"

export type Todo = {
  id: string
  zone: string
  feeder: string
  startPoint:string
  smid: string
  enclouser:string
  trid: string
  describe: string
  team?:{
    name: string
    id: string
    code:string
  }
}

export type TodoField = Exclude<keyof Todo, "id">

export const todoLabels: Record<TodoField, string> = {
  zone: "Zone",
  feeder: "Feeder",
  trid: "TRID",
  startPoint: "Start Point",
  smid: "SM ID",
  enclouser: "Enclouser",
  describe: "Describe",
  team: "Team",
}

export const todoFields = Object.keys(todoLabels) as TodoField[]

const editSchema = z.object({ value: z.string().trim().min(1, "Required") })

type EditForm = z.infer<typeof editSchema>

export function EditableCell({
  value,
  field,
  onSave,
}: {
  value: string
  field: TodoField
  onSave: (value: string) => Promise<void>
}) {
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm<EditForm>({
    resolver: zodResolver(editSchema),
    defaultValues: { value },
  })

  useEffect(() => {
    reset({ value })
  }, [value, reset])

  const save = async (data: EditForm) => {
    if (data.value === value) {
      setEditing(false)
      return
    }
    setSaving(true)
    try {
      await onSave(data.value)
      setEditing(false)
    } finally {
      setSaving(false)
    }
  }

  if (!editing) {
    return (
      <button
        type="button"
        className="min-h-8 w-full min-w-24 text-left hover:text-foreground"
        onClick={() => {
          setEditing(true)
          window.requestAnimationFrame(() => setFocus("value"))
        }}
      >
        {value || <span className="text-muted-foreground">—</span>}
      </button>
    )
  }

  return (
    <form onSubmit={handleSubmit(save)} className="min-w-32">
      <Input
        {...register("value")}
        aria-label={todoLabels[field]}
        aria-invalid={!!errors.value}
        disabled={saving}
        className="h-8"
        onBlur={handleSubmit(save)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            reset({ value })
            setEditing(false)
          }
          if (event.key === "Enter") {
            event.preventDefault()
            void handleSubmit(save)()
          }
        }}
      />
    </form>
  )
}
