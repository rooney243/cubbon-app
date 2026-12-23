import { z } from "zod";

export const createTodoSchema = z.object({
  body: z.object({
    Describe: z.string().min(1, "Description is required"),
    zone: z.string().min(1, "Zone is required"),
    feeder: z.string().min(1, "Feeder is required"),
    startPoint: z.string().min(1, "Start point is required"),
    TRID: z.string().min(1, "TRID is required"),
    Team: z.string().min(1, "Team is required"),
  }),
   params: z.object({}),
  query: z.object({}),
});



export const updateTodoSchema = z.object({
  body: z.object({
    Describe: z.string().min(1).optional(),
    zone: z.string().min(1).optional(),
    feeder: z.string().min(1).optional(),
    startPoint: z.string().min(1).optional(),
    TRID: z.string().min(1).optional(),
    Team: z.string().min(1).optional(),
  }).refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  ),
  params: z.object({
    id: z.string().min(1),
  }),
  query: z.object({}),
});


export const todoIdSchema = z.object({
  body: z.object({}),
  params: z.object({
    id: z.string().min(1, "Todo ID is required"),
  }),
  query: z.object({}),
});


export const getAllTodosSchema = z.object({
  body: z.object({}),
  params: z.object({}),
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
  }),
});


