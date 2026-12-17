import z from "zod"

export const createSchema = z.object({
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
