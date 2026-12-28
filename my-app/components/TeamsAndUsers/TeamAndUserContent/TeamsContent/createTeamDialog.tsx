"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Plus } from "lucide-react"
import { toast } from "sonner"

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

const createTeamSchema = z.object({
  name: z.string().trim().min(1, "Team name is required").max(100),
  code: z.string().trim().min(1, "Team code is required").max(20),
})

type CreateTeamValues = z.infer<typeof createTeamSchema>

const CreateTeamDialog = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateTeamValues>({
    resolver: zodResolver(createTeamSchema),
    defaultValues: {
      name: "",
      code: "",
    },
  })

  const onSubmit = async (values: CreateTeamValues) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(values),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || "Failed to create team")
      }

      toast.success("Team created successfully")
      reset()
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
        <Button variant="outline">
          <Plus className="size-4" />
          Create team
        </Button>
      } />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create team</DialogTitle>
            <DialogDescription>
              Enter your new team's details.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="my-4">
            <Field>
              <FieldLabel htmlFor="team-name">Team name</FieldLabel>
              <Input
                id="team-name"
                placeholder="Enter team name"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="team-code">Team code</FieldLabel>
              <Input
                id="team-code"
                placeholder="Enter team code"
                {...register("code")}
              />
              {errors.code && (
                <p className="text-sm text-destructive">
                  {errors.code.message}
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
              {isSubmitting ? "Creating..." : "Create team"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateTeamDialog