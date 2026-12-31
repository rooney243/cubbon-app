import { z } from "zod";


// Create Table
export const createTableBodySchema = z.strictObject({
    name: z.string().trim().min(1).max(100),
    description: z.string().trim().max(500),
});

// Update Table
export const updateTableParamsSchema = z.strictObject({
    tableId :z.string().trim().min(1)
});

export const updateTableBodySchema = z.strictObject({
    name: z.string().trim().min(1).max(100).optional(),
    description: z.string().trim().max(500).optional(),
    isActive: z.boolean().optional()
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field is required"
});

// Get Table
export const getTableParamsSchema = z.strictObject({
    tableId :z.string().trim().min(1)
});

// Delete Table
export const deleteTableParamsSchema = z.strictObject({
    tableId :z.string().trim().min(1)
});


export const tableIdSchema = z.strictObject({
  tableId: z.string().trim().min(1)
})

export const assignTeamsSchema = z.strictObject({
  teamIds: z.array(
    z.string().trim().min(1)
  ).min(1)
})