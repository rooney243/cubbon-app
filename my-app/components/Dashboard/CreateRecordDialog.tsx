"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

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

import { createTodo } from "./services/TodoServices"
import { toast } from "sonner"
import z from "zod"
import { Plus } from "lucide-react"



 const createSchema = z.object({
//   zone: z.string().trim().min(1, "Required"),
//   feeder: z.string().trim().min(1, "Required"),
  startPoint: z.string().trim().min(1, "Required"),
  trid: z.string().trim().min(1, "Required"),
  describe: z.string().trim().min(1, "Required"),
  smid: z.string().trim().min(1, "Required"),
  enclouser: z.string().trim().min(1, "Required"),
//   team: z.string().trim().min(1, "Required"),
})

type CreateTodo = z.infer<typeof createSchema>

export default function CreateRecordDialog() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateTodo>({
    resolver: zodResolver(createSchema),
  })

  async function handleCreate(data: CreateTodo) {
    try {
      await createTodo({
        ...data,
        zone:'sdsad',
        feeder:'weq',
        team:'2',
        })

      toast.success("Todo created")
      reset()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create todo"
      )
    }
  }

  return (
    <Dialog >
      <form onSubmit={handleSubmit(handleCreate)}>
        <DialogTrigger render={
            <Button variant="outline">
                      <Plus className="size-4" />
        
                Add Record</Button>
            } />

        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Create Record</DialogTitle>
            <DialogDescription>
              Fill in the information to create a new record.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            {/* <Field>
              <Label htmlFor="zone">Zone</Label>
              <Input id="zone" {...register("zone")} aria-invalid={!!errors.zone} />
              {errors.zone && <p className="text-xs text-destructive">{errors.zone.message}</p>}
            </Field>

            <Field>
              <Label htmlFor="feeder">Feeder</Label>
              <Input id="feeder" {...register("feeder")} aria-invalid={!!errors.feeder} />
              {errors.feeder && <p className="text-xs text-destructive">{errors.feeder.message}</p>}
            </Field> */}

            <Field>
              <Label htmlFor="startPoint">Start Point</Label>
              <Input id="startPoint" {...register("startPoint")} aria-invalid={!!errors.startPoint} />
              {errors.startPoint && <p className="text-xs text-destructive">{errors.startPoint.message}</p>}
            </Field>

            <Field>
              <Label htmlFor="trid">TRID</Label>
              <Input id="trid" {...register("trid")} aria-invalid={!!errors.trid} />
              {errors.trid && <p className="text-xs text-destructive">{errors.trid.message}</p>}
            </Field>

            

            <Field>
              <Label htmlFor="smid">SMID</Label>
              <Input id="smid" {...register("smid")} aria-invalid={!!errors.smid} />
              {errors.smid && <p className="text-xs text-destructive">{errors.smid.message}</p>}
            </Field>

            <Field>
              <Label htmlFor="enclouser">Enclosure</Label>
              <Input id="enclouser" {...register("enclouser")} aria-invalid={!!errors.enclouser} />
              {errors.enclouser && <p className="text-xs text-destructive">{errors.enclouser.message}</p>}
            </Field>

            <Field>
              <Label htmlFor="describe">Describe</Label>
              <Input id="describe" {...register("describe")} aria-invalid={!!errors.describe} />
              {errors.describe && <p className="text-xs text-destructive">{errors.describe.message}</p>}
            </Field>
            {/* <Field>
              <Label htmlFor="team">Team</Label>
              <Input id="team" {...register("team")} aria-invalid={!!errors.team} />
              {errors.team && <p className="text-xs text-destructive">{errors.team.message}</p>}
            </Field> */}
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline">Cancel</Button>} />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create Record"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}