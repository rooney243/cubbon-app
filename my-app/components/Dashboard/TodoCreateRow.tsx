"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Check, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import { todoFields, TodoField } from "./TodoTableColumns"

const createSchema = z.object({
  zone: z.string().trim().min(1, "Required"),
  feeder: z.string().trim().min(1, "Required"),
  startPoint: z.string().trim().min(1, "Required"),
  trid: z.string().trim().min(1, "Required"),
  describe: z.string().trim().min(1, "Required"),
  smid: z.string().trim().min(1, "Required"),
  enclouser: z.string().trim().min(1, "Required"),
  team: z.string().trim().min(1, "Required"),
})

export type CreateTodo = z.infer<typeof createSchema>

export default function TodoCreateRow({
  onCancel,
  onSave,
}: {
  onCancel: () => void
  onSave: (data: CreateTodo) => Promise<void>
}) {


    console.log('khraaaaaaaaaaaaaaaaaaaa');
    
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CreateTodo>({
    resolver: zodResolver(createSchema),
  })

  return (
    <TableRow>
      {todoFields.map((field: TodoField) => (
        <TableCell key={field}>
          <Input
            {...register(field)}
            aria-invalid={!!errors[field]}
            className="h-8 min-w-32"
          />
          {errors[field] && (
            <p className="mt-1 text-xs text-destructive">{errors[field]?.message}</p>
          )}
        </TableCell>
      ))}
      <TableCell>
        <div className="flex gap-1">
          <Button
            type="button"
            size="icon"
            className="size-8"
            // disabled={isSubmitting}
            onClick={handleSubmit(async (data) => {
                console.log('hellllllllllllllllllllllo');
                
              await onSave(data)
              onCancel()
            })}
            aria-label="Save row"
          >
            <Check className="size-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-8"
            onClick={onCancel}
            aria-label="Cancel"
          >
            <X className="size-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}