'use client'
import React, { useState } from 'react'
type ColumnType = "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"
import { useForm, useFieldArray, Controller } from "react-hook-form"

import { Input } from "@/components/ui/input"
import { useParams } from "next/navigation"
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import ColumnTypeSelect from './ColumnTypeSelect'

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

type FormEmbeddedColumnAddProps = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  onCancel?: () => void
  onSuccess?: () => void
}

const FormEmbeddedColumnAdd = ({
  setOpen,
  onCancel,
  onSuccess,
}: FormEmbeddedColumnAddProps) => {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)



    const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
     setValue,
  } = useForm<FormData>({
    defaultValues: {
      name: "",
      description: "",
      type: "TEXT",
      visibility: true,
      options: [{ value: "", label: "" }],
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

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/column/${tableId}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.message || "Failed to create column")
      }

      reset()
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

  
  
  
    return  (
  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">

    <Input
      placeholder="Column name"
      {...register("name", { required: true })}
    />

    <Input
      placeholder="Description"
      {...register("description", { required: true })}
    />

<ColumnTypeSelect
  value={watch("type")}
  onChange={(value) => setValue("type", value, { shouldDirty: true })}
/>
    <div className="flex flex-col gap-3">
     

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
    </div>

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
  onClick={()=> { setOpen(false); onCancel?.()}} 
>
  Cancel
</Button>

      <Button type="submit" disabled={loading} className="flex-1">
        {loading ? "Creating..." : "Create Column"}
      </Button>
      
    </div>
  </form>
)

}

export default FormEmbeddedColumnAdd