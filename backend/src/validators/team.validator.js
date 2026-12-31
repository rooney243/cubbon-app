import { z } from "zod";

// Create Team
export const createTeamBodySchema = z.strictObject({
    name: z.string().trim().min(1).max(100),
    code: z.string().trim().min(1).max(50),
    // tableId: z.string().trim().min(1)
});

// Update Team
export const updateTeamParamsSchema = z.strictObject({
    teamId:z.string().trim().min(1),
    
});

export const updateTeamBodySchema = z.strictObject({
    name: z.string().trim().min(1).max(100).optional(),
    code: z.string().trim().min(1).max(50).optional(),
    tableId: z.string().trim().min(1).optional()
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field is required"
});

// Get Team
export const getTeamParamsSchema = z.strictObject({
    teamId:z.string().trim().min(1)
});

// Delete Team
export const deleteTeamParamsSchema = z.strictObject({
    teamId:z.string().trim().min(1)
});

export const updateUserTeamParamsSchema=z.strictObject({
    userId:z.string().trim().min(1),
    teamId:z.string().trim().min(1)
})

export const deleteUserTeamParamsSchema=z.strictObject({
        userId:z.string().trim().min(1),
})

export const updateTeamTableBodySchema = z.strictObject({
  tableId: z.string().trim().min(1).nullable(),
})