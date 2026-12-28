import { z } from "zod";

const columnId = z.string().min(1);

export const createColumnMappingParamsSchema = z.strictObject({
    sourceId: z.string().min(1),
    targetId: z.string().min(1)
});

export const createColumnParamsSchema = z.strictObject({
    tableId: z.string().min(1),
});

export const createColumnBodySchema = z.strictObject({
    name:z.string().min(1),
    description:z.string().min(1)
});

export const updateColumnParamsSchema = z.strictObject({
        columnId:z.string().min(1),
        tableId:z.string().min(1)
});

export const updateColumnBodySchema = z.strictObject({
  name: z.string().trim().min(1).max(100).optional(),

  description: z.string().trim().max(500).optional(),

  visibility: z.boolean().optional(),

  type: z.enum([
    "TEXT",
    "NUMBER",
    "DATE",
    "SELECT",
    "BOOLEAN",
  ]).optional(),

  options: z.array(
    z.strictObject({
      value: z.string().trim().min(1),
      label: z.string().trim().min(1),
    })
  ).optional(),

}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field is required",
})

export const deleteColumnParamsSchema = z.strictObject({
    columnId:z.string().min(1),
        tableId:z.string().min(1)

});

export const getColumnParamsSchema = z.strictObject({
    sourceId: z.string().min(1),
});