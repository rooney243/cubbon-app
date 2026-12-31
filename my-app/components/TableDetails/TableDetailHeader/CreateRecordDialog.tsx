

"use client"

import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

type ColumnOption = {
  id: string
  value: string
  label: string
  position: number
}

type Column = {
  id: string
  name: string
  description: string | null
  type: "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"
  isRequired: boolean
  visibility: boolean
  options: ColumnOption[]
}

type FormValues = Record<string, string>

export default function CreateRecordDialog({
  tableId,
}: {
  tableId: string
}) {
  const [open, setOpen] = useState(false)
  const [columns, setColumns] = useState<Column[]>([])
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

  // Fetch columns
  useEffect(() => {
    if (!open) return

    const controller = new AbortController()

    async function getColumns() {
      setLoading(true)

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/table/${tableId}`,
          {
            credentials: "include",
            signal: controller.signal,
          }
        )

        if (!res.ok) throw new Error("Failed to load columns")

        const data = await res.json()

        const visibleColumns: Column[] = data.columns.filter(
          (column: Column) => column.visibility
        )

        setColumns(visibleColumns)

        const defaultValues: FormValues = {}

        visibleColumns.forEach((column) => {
          defaultValues[column.id] = ""
        })

        reset(defaultValues)
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return

        toast.error("Failed to load columns")
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    getColumns()

    return () => controller.abort()
  }, [open, tableId, reset])

  // Create record
  async function handleCreate(data: FormValues) {
    try {
      const values = columns.map((column) => ({
        columnId: column.id,
        value: data[column.id] ?? "",
      }))

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/record/${tableId}`,
        { 
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            tableId,
            values,
          }),
        }
      )

      if (!res.ok) throw new Error("Failed to create record")

      toast.success("Record created")

      reset()
      setOpen(false)
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create record"
      )
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline">
            <Plus className="size-4" />
            Add Record
          </Button>
        }
      />

      <DialogContent className="sm:max-w-sm max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Record</DialogTitle>
          <DialogDescription>
            Fill in the information to create a new record.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading columns...
          </p>
        ) : columns.length === 0 ? (
          <div className="flex min-h-32 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No columns available.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(handleCreate)}>
            <FieldGroup>
              {columns.map((column) => (
                <Field key={column.id}>
                  <Label htmlFor={column.id}>
                    {column.name}
                    {column.isRequired && (
                      <span className="text-destructive"> *</span>
                    )}
                  </Label>

                  {column.description && (
                    <p className="text-xs text-muted-foreground">
                      {column.description}
                    </p>
                  )}

                  {column.type === "TEXT" && (
                    <Input
                      id={column.id}
                      {...register(column.id, {
                        required: column.isRequired
                          ? "This field is required"
                          : false,
                      })}
                    />
                  )}

                  {column.type === "NUMBER" && (
                    <Input
                      id={column.id}
                      type="number"
                      {...register(column.id, {
                        required: column.isRequired
                          ? "This field is required"
                          : false,
                      })}
                    />
                  )}

                  {column.type === "DATE" && (
                    <Input
                      id={column.id}
                      type="date"
                      {...register(column.id, {
                        required: column.isRequired
                          ? "This field is required"
                          : false,
                      })}
                    />
                  )}

                  {column.type === "SELECT" && (
                    <select
                      id={column.id}
                      className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                      {...register(column.id, {
                        required: column.isRequired
                          ? "This field is required"
                          : false,
                      })}
                    >
                      <option value="">Select an option</option>

                      {column.options
                        .sort((a, b) => a.position - b.position)
                        .map((option) => (
                          <option key={option.id} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                    </select>
                  )}

                  {column.type === "BOOLEAN" && (
                    <Controller
                      name={column.id}
                      control={control}
                      rules={{
                        validate: (value) =>
                          !column.isRequired ||
                          value === "true" ||
                          "This field is required",
                      }}
                      render={({ field }) => (
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={field.value === "true"}
                            onCheckedChange={(checked) =>
                              field.onChange(checked ? "true" : "false")
                            }
                          />

                          <span className="text-sm text-muted-foreground">
                            {field.value === "true" ? "Yes" : "No"}
                          </span>
                        </div>
                      )}
                    />
                  )}

                  {errors[column.id] && (
                    <p className="text-xs text-destructive">
                      {errors[column.id]?.message}
                    </p>
                  )}
                </Field>
              ))}
            </FieldGroup>

            <DialogFooter className="mt-6">
              <DialogClose
                render={
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                }
              />

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create Record"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}