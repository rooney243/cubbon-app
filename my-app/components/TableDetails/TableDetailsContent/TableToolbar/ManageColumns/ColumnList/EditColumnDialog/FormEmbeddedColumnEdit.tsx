'use client'

import React, { useState } from 'react'
import { useForm, useFieldArray, Controller } from "react-hook-form"
import { useParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import ColumnTypeSelect from './ColumnTypeSelect'
import { Column } from '../ColumnList'

type ColumnType = "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"

type FormData = {
  name: string
  description: string
  type: ColumnType
  visibility: boolean
  options: {
    value: string
    label: string
  }[]
}



type FormEmbeddedColumnEditProps = {
  column: Column
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  onCancel?: () => void
  onSuccess?: () => void
}

const FormEmbeddedColumnEdit = ({
  column,
  setOpen,
  onCancel,
  onSuccess,
}: FormEmbeddedColumnEditProps) => {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { dirtyFields },
  } = useForm<FormData>({
    defaultValues: {
      name: column.name,
      description: column.description ?? '',
      type: column.type ?? "TEXT",
      visibility: column.visibility,
      options: column.options?.length
        ? column.options
        : [{ value: "", label: "" }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  })

  const type = watch("type")
  const { tableId } = useParams()

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true)
      setError("")

      const updatedData: Partial<FormData> = {}

      if (dirtyFields.name) updatedData.name = data.name
      if (dirtyFields.description) updatedData.description = data.description
      if (dirtyFields.type) updatedData.type = data.type
      if (dirtyFields.visibility) updatedData.visibility = data.visibility

      if (dirtyFields.options) {
        updatedData.options = data.options
      }

      if (Object.keys(updatedData).length === 0) {
        setOpen(false)
        return
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/column/${column.id}/table/${tableId}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      )

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.message || "Failed to update column")
      }

      setOpen(false)
      onSuccess?.()

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">

      <Input
        placeholder="Column name"
        {...register("name", { required: true })}
      />

      <Input
        placeholder="Description"
        {...register("description")}
      />

      <ColumnTypeSelect
        value={type}
        onChange={(value) =>
          setValue("type", value, { shouldDirty: true })
        }
      />

      <Controller
        name="visibility"
        control={control}
        render={({ field }) => (
          <Label className="flex items-center gap-2">
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
            />
            Visible
          </Label>
        )}
      />

      {type === "SELECT" && (
        <div className="space-y-3 border-t pt-3">
          <p className="text-sm font-medium">Options</p>

          {fields.map((field, index) => (
            <div key={field.id} className="space-y-2">
              <Input
                placeholder="Value"
                {...register(`options.${index}.value`, {
                  required: true,
                })}
              />

              <Input
                placeholder="Label"
                {...register(`options.${index}.label`, {
                  required: true,
                })}
              />

              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => remove(index)}
                >
                  Remove option
                </Button>
              )}
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append({ value: "", label: "" })}
          >
            <Plus />
            Add Option
          </Button>
        </div>
      )}

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <div className="flex gap-2 border-t pt-3">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={() => {
            setOpen(false)
            onCancel?.()
          }}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}

export default FormEmbeddedColumnEdit