"use client"

import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Pencil } from "lucide-react"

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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"

const editTableSchema = z.object({
  name: z.string().trim().min(1, "Table name is required").max(100),
  description: z.string().trim().min(1, "Description is required"),
  isActive: z.boolean(),
})

type EditTableValues = z.infer<typeof editTableSchema>

type Props = {
  id: string
  initialValues: EditTableValues
}

const EditTableDialog = ({ id, initialValues }: Props) => {
  const router = useRouter()

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EditTableValues>({
    resolver: zodResolver(editTableSchema),
    defaultValues: {
      ...initialValues,
      isActive: initialValues.isActive ?? true,
    },
  })

  const onSubmit = async (values: EditTableValues) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/table/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(values),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || "Failed to update table")
      }

      toast.success("Table updated successfully")

      reset(values)
      router.refresh()

    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong"

      toast.error(message)
      setError("root", { message })
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={
        <Button variant="outline" size="sm">
          <Pencil className="size-4" />
          Edit
        </Button>
      } />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit table</DialogTitle>
            <DialogDescription>
              Update your table details.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="my-4">
            <Field>
              <FieldLabel htmlFor="table-name">Table name</FieldLabel>
              <Input
                id="table-name"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="table-description">
                Description
              </FieldLabel>
              <Input
                id="table-description"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </Field>

            <Field>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <FieldLabel htmlFor="table-active">Active</FieldLabel>
                  <p className="text-sm text-muted-foreground">
                    Enable or disable this table.
                  </p>
                </div>

                <Controller
                  name="isActive"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      id="table-active"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </div>
            </Field>
          </FieldGroup>

          {errors.root && (
            <p className="mb-3 text-sm text-destructive">
              {errors.root.message}
            </p>
          )}

          <DialogFooter>
            <DialogClose render={
              <Button variant="outline" type="button">
                Cancel
              </Button>
            } />

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditTableDialog
