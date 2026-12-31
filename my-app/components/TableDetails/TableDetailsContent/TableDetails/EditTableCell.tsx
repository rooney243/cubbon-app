"use client"

import {  useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

const editSchema = z.object({
  value: z.string().trim().min(1, "Required"),
})

type EditForm = z.infer<typeof editSchema>

type Props = {
  value: string
  columnName: string
  recordId: string
  columnId: string
}

export function EditableCell({
  value,
  columnName,
  recordId,
  columnId,
}: Props) {
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)

  const cancelledRef = useRef(false)

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<EditForm>({
    resolver: zodResolver(editSchema),
    defaultValues: { value },
  })


const saveValue = async (data: EditForm) => {
  if (saving) return

  setSaving(true)

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/record/${recordId}/column/${columnId}`,
      {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          value: data.value,
        }),
      }
    )

    if (!res.ok) throw new Error()

    reset({ value: data.value })
    setEditing(false)

    toast.success("Value updated")
  } catch {
    toast.error("Failed to update value")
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
          cancelledRef.current = false
          reset({ value: value })
          setEditing(true)

          requestAnimationFrame(() => setFocus("value"))
        }}
      >
        {value || (
          <span className="text-muted-foreground">—</span>
        )}
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(saveValue)}
      className="min-w-32"
    >
      <Input
        {...register("value")}
        aria-label={columnName}
        aria-invalid={!!errors.value}
        disabled={saving}
        className="h-8"
        onBlur={() => {
          if (!cancelledRef.current) {
            void handleSubmit(saveValue)()
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault()
            cancelledRef.current = true
            reset({ value })
            setEditing(false)
          }
        }}
      />

      {errors.value && (
        <p className="mt-1 text-xs text-destructive">
          {errors.value.message}
        </p>
      )}
    </form>
  )
}