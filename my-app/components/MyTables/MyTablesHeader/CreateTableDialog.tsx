"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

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
import { Plus } from "lucide-react"

const createTableSchema = z.object({
  name: z.string().trim().min(1, "Table name is required").max(100),
  description: z.string().trim().min(1, "Description is required"),
})

type CreateTableValues = z.infer<typeof createTableSchema>

const CreateTableDialog = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateTableValues>({
    resolver: zodResolver(createTableSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  })

  const onSubmit = async (values: CreateTableValues) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/table`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(values),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || "Failed to create table")
      }

      reset()
      router.refresh()

    } catch (error) {
      setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong",
      })
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={
        <Button variant="outline">
          <Plus className="size-4" />
          Create table
        </Button>
      } />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create table</DialogTitle>
            <DialogDescription>
              Enter the details of your new table.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="my-4">
            <Field>
              <FieldLabel htmlFor="table-name">Table name</FieldLabel>
              <Input
                id="table-name"
                placeholder="Enter table name"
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
                placeholder="Enter table description"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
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
              {isSubmitting ? "Creating..." : "Create table"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateTableDialog